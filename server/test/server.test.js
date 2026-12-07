import { test, after } from "node:test";
import assert from "node:assert/strict";
import { io as connect } from "socket.io-client";
import { http, io } from "../index.js";
import { createRoomManager } from "../rooms.js";

await new Promise(r => http.listen(0, r));
const url = `http://localhost:${http.address().port}`;
const clients = [];
after(() => { clients.forEach(c => c.close()); io.close(); http.close(); });

function client() {
  const c = connect(url, { transports: ["websocket"], forceNew: true });
  c.states = [];
  c.on("state", s => c.states.push(s));
  clients.push(c);
  return c;
}
const call = (c, ev, payload) => new Promise(r => c.emit(ev, payload, r));
const latest = (c) => c.states.at(-1);
const settle = () => new Promise(r => setTimeout(r, 50));

test("create, join, start, roll order, hidden hands, resume", async () => {
  const a = client(), b = client();
  const created = await call(a, "room:create", { name: "Ann" });
  assert.match(created.code, /^[A-Z]{4}$/);
  const joined = await call(b, "room:join", { code: created.code.toLowerCase(), name: "Bo" });
  assert.equal(joined.playerId, "p2");

  assert.equal((await call(b, "room:start")).error, "Only the host can start the game.");
  assert.ok((await call(a, "room:start")).ok);
  await settle();

  const g = latest(b).game;
  const ann = g.players.find(p => p.id === "p1"), bo = g.players.find(p => p.id === "p2");
  assert.ok(bo.isMe && !ann.isMe);
  assert.ok(bo.hand.every(c => !c.hidden && c.name));
  assert.ok(ann.hand.every(c => c.hidden && !c.name), "opponent hand must be hidden");
  assert.equal(typeof g.doorDeck.count, "number");

  await call(a, "game:action", { type: "rollForOrder" });
  await call(b, "game:action", { type: "rollForOrder" });
  for (let i = 0; i < 30 && latest(a).game.tieBreakGroups.length; i++) {
    await call(a, "game:action", { type: "rerollTieBreak" });
    await settle();
  }
  await settle();
  const ordered = latest(a).game;
  assert.equal(ordered.phase, "Kick Open The Door");
  const first = ordered.activePlayerId;
  const [active, idle] = first === "p1" ? [a, b] : [b, a];
  const before = latest(a).game.doorDeck.count;
  await call(idle, "game:action", { type: "kickOpenDoor" });
  await settle();
  assert.equal(latest(a).game.doorDeck.count, before, "out-of-turn kick must do nothing");
  await call(active, "game:action", { type: "kickOpenDoor" });
  await settle();
  assert.notEqual(latest(a).game.phase, "Kick Open The Door");

  // Bo drops and comes back with the token.
  b.close();
  await settle();
  assert.equal(latest(a).room.seats.find(s => s.playerId === "p2").connected, false);
  const b2 = client();
  const resumed = await call(b2, "room:resume", { code: created.code, token: joined.token });
  assert.equal(resumed.playerId, "p2");
  await settle();
  assert.equal(latest(b2).game.players.find(p => p.isMe).id, "p2");
  assert.equal((await call(b2, "room:resume", { code: created.code, token: "nope" })).error, "Could not rejoin that room.");
});

test("rooms: full room, late join, lobby leave passes host", () => {
  const m = createRoomManager({ createGame: () => ({ players: [] }), dispatch: g => g });
  const { room } = m.createRoom("A");
  for (let i = 0; i < 5; i++) assert.ok(!m.joinRoom(room.code, `P${i}`).error);
  assert.equal(m.joinRoom(room.code, "X").error, "Room is full.");
  m.leave(room.code, "p1");
  assert.equal(room.hostId, "p2");
  m.start(room.code, "p2");
  assert.equal(m.joinRoom(room.code, "Late").error, "That game has already started.");
});
