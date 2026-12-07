import { useCallback, useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";

// Server URL: same origin by default (vite dev proxies /socket.io to the game server).
const SERVER_URL = import.meta.env.VITE_SERVER_URL || undefined;
const SESSION_KEY = "munchkin-online-session";

const loadSession = () => {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY)); } catch { return null; }
};

export function useOnlineRoom() {
  const socketRef = useRef(null);
  const [connected, setConnected] = useState(false);
  const [state, setState] = useState(null); // { room, you, game }
  const [error, setError] = useState(null);

  useEffect(() => {
    const socket = io(SERVER_URL, { transports: ["websocket", "polling"] });
    socketRef.current = socket;
    socket.on("connect", () => {
      setConnected(true);
      const saved = loadSession();
      if (saved) {
        socket.emit("room:resume", saved, (res) => {
          if (res?.error) localStorage.removeItem(SESSION_KEY);
        });
      }
    });
    socket.on("disconnect", () => setConnected(false));
    socket.on("state", setState);
    return () => socket.close();
  }, []);

  const call = useCallback((event, payload) => new Promise((resolve) => {
    socketRef.current?.emit(event, payload, (res) => {
      if (res?.error) setError(res.error);
      else setError(null);
      if (res?.token) localStorage.setItem(SESSION_KEY, JSON.stringify({ code: res.code, token: res.token }));
      resolve(res);
    });
  }), []);

  return {
    connected,
    room: state?.room ?? null,
    you: state?.you ?? null,
    game: state?.game ?? null,
    error,
    setError,
    createRoom: (name) => call("room:create", { name }),
    joinRoom: (code, name) => call("room:join", { code, name }),
    startGame: () => call("room:start", {}),
    send: (action) => call("game:action", action),
    leave: () => {
      socketRef.current?.emit("room:leave");
      localStorage.removeItem(SESSION_KEY);
      setState(null);
    },
  };
}
