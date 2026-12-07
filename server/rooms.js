// Room + seat management. Pure in-memory; no networking here so it is easy to test.
import { randomBytes } from "node:crypto";

const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ"; // no I/O to avoid confusion
export const MIN_PLAYERS = 2;
export const MAX_PLAYERS = 6;

function makeCode(existing) {
  for (;;) {
    let code = "";
    for (let i = 0; i < 4; i++) code += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
    if (!existing.has(code)) return code;
  }
}

const cleanName = (name) => String(name ?? "").trim().slice(0, 20) || "Munchkin";

/**
 * engine: { createGame(seats) -> game, dispatch(game, playerId, action) -> game }
 */
export function createRoomManager(engine) {
  const rooms = new Map();

  const err = (message) => ({ error: message });

  function publicRoom(room) {
    return {
      code: room.code,
      hostId: room.hostId,
      started: !!room.game,
      seats: room.seats.map(s => ({ playerId: s.playerId, name: s.name, connected: s.connected })),
    };
  }

  function addSeat(room, name) {
    const seat = {
      playerId: `p${room.nextSeat++}`,
      name: cleanName(name),
      token: randomBytes(16).toString("hex"),
      connected: true,
    };
    room.seats.push(seat);
    return seat;
  }

  return {
    rooms,
    publicRoom,

    createRoom(name) {
      const room = { code: makeCode(rooms), seats: [], nextSeat: 1, hostId: null, game: null, lastActive: Date.now() };
      const seat = addSeat(room, name);
      room.hostId = seat.playerId;
      rooms.set(room.code, room);
      return { room, seat };
    },

    joinRoom(code, name) {
      const room = rooms.get(String(code ?? "").toUpperCase());
      if (!room) return err("Room not found.");
      if (room.game) return err("That game has already started.");
      if (room.seats.length >= MAX_PLAYERS) return err("Room is full.");
      return { room, seat: addSeat(room, name) };
    },

    // Rejoin a seat after refresh / dropped connection.
    resume(code, token) {
      const room = rooms.get(String(code ?? "").toUpperCase());
      const seat = room?.seats.find(s => s.token === token);
      if (!seat) return err("Could not rejoin that room.");
      seat.connected = true;
      room.lastActive = Date.now();
      return { room, seat };
    },

    leave(code, playerId) {
      const room = rooms.get(code);
      if (!room) return;
      if (room.game) {
        // Mid-game: keep the seat so they can come back.
        const seat = room.seats.find(s => s.playerId === playerId);
        if (seat) seat.connected = false;
      } else {
        room.seats = room.seats.filter(s => s.playerId !== playerId);
        if (room.hostId === playerId) room.hostId = room.seats[0]?.playerId ?? null;
      }
      room.lastActive = Date.now();
      if (room.seats.length === 0) rooms.delete(code);
      return room;
    },

    disconnect(code, playerId) {
      const room = rooms.get(code);
      const seat = room?.seats.find(s => s.playerId === playerId);
      if (seat) seat.connected = false;
      if (room) room.lastActive = Date.now();
      return room;
    },

    start(code, playerId) {
      const room = rooms.get(code);
      if (!room) return err("Room not found.");
      if (room.hostId !== playerId) return err("Only the host can start the game.");
      if (room.game) return err("Game already started.");
      if (room.seats.length < MIN_PLAYERS) return err(`Need at least ${MIN_PLAYERS} players.`);
      room.game = engine.createGame(room.seats.map(s => ({ id: s.playerId, name: s.name })));
      return { room };
    },

    act(code, playerId, action) {
      const room = rooms.get(code);
      if (!room?.game) return err("No game in progress.");
      if (!room.seats.some(s => s.playerId === playerId)) return err("You are not in this game.");
      const next = engine.dispatch(room.game, playerId, action);
      if (next?.error) return next;
      room.game = next;
      room.lastActive = Date.now();
      return { room };
    },

    // Drop rooms that everyone left 30+ minutes ago, or that sat idle for 6 hours.
    sweep(now = Date.now()) {
      for (const [code, room] of rooms) {
        const idle = now - room.lastActive;
        const empty = room.seats.every(s => !s.connected);
        if ((empty && idle > 30 * 60 * 1000) || idle > 6 * 60 * 60 * 1000) rooms.delete(code);
      }
    },
  };
}
