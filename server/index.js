// Authoritative game server: Socket.IO rooms + the shared rules engine.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { Server } from "socket.io";
import { createRoomManager } from "./rooms.js";
import { viewFor } from "./redact.js";
import * as engine from "./engineAdapter.js";

const PORT = Number(process.env.PORT) || 3001;
const DIST = fileURLToPath(new URL("../dist/", import.meta.url));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json" };

// Serve the built client too, so one URL hosts everything.
const http = createServer(async (req, res) => {
  if (req.url === "/health") { res.end("ok"); return; }
  const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
  const file = normalize(join(DIST, urlPath === "/" ? "index.html" : urlPath));
  try {
    if (!file.startsWith(DIST)) throw new Error("outside dist");
    const body = await readFile(file);
    res.writeHead(200, { "Content-Type": TYPES[extname(file)] || "application/octet-stream" });
    res.end(body);
  } catch {
    try {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(await readFile(join(DIST, "index.html")));
    } catch { res.writeHead(404); res.end("Client not built. Run npm run build."); }
  }
});

const io = new Server(http, { cors: { origin: process.env.CLIENT_ORIGIN?.split(",") || true } });
export const rooms = createRoomManager(engine);

function broadcast(room) {
  for (const seat of room.seats) {
    io.to(`${room.code}:${seat.playerId}`).emit("state", {
      room: rooms.publicRoom(room),
      you: seat.playerId,
      game: viewFor(room.game, seat.playerId),
    });
  }
}

io.on("connection", (socket) => {
  let me = null; // { code, playerId }

  const enter = (result, ack) => {
    if (result.error) return ack?.(result);
    const { room, seat } = result;
    if (me) socket.leave(`${me.code}:${me.playerId}`);
    me = { code: room.code, playerId: seat.playerId };
    socket.join(`${room.code}:${seat.playerId}`);
    ack?.({ code: room.code, playerId: seat.playerId, token: seat.token });
    broadcast(room);
  };

  socket.on("room:create", ({ name } = {}, ack) => enter(rooms.createRoom(name), ack));
  socket.on("room:join", ({ code, name } = {}, ack) => enter(rooms.joinRoom(code, name), ack));
  socket.on("room:resume", ({ code, token } = {}, ack) => enter(rooms.resume(code, token), ack));

  socket.on("room:start", (_payload, ack) => {
    if (!me) return ack?.({ error: "Not in a room." });
    const result = rooms.start(me.code, me.playerId);
    ack?.(result.error ? result : { ok: true });
    if (!result.error) broadcast(result.room);
  });

  socket.on("game:action", (action, ack) => {
    if (!me) return ack?.({ error: "Not in a room." });
    const result = rooms.act(me.code, me.playerId, action);
    ack?.(result.error ? result : { ok: true });
    if (!result.error) broadcast(result.room);
  });

  socket.on("room:leave", () => {
    if (!me) return;
    socket.leave(`${me.code}:${me.playerId}`);
    const room = rooms.leave(me.code, me.playerId);
    me = null;
    if (room && rooms.rooms.has(room.code)) broadcast(room);
  });

  socket.on("disconnect", () => {
    if (!me) return;
    const room = rooms.disconnect(me.code, me.playerId);
    if (room) broadcast(room);
  });
});

setInterval(() => rooms.sweep(), 10 * 60 * 1000).unref();

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  http.listen(PORT, () => console.log(`Munchkin server on http://localhost:${PORT}`));
}
export { http, io };
