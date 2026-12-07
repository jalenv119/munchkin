import { useState } from "react";
import MunchkinBoard from "./munchkinboard.jsx";
import { useOnlineRoom } from "../online/useOnlineRoom.js";

export default function OnlineLobby({ onBackToMenu }) {
  const online = useOnlineRoom();
  const [name, setName] = useState(() => localStorage.getItem("munchkin-name") || "");
  const [code, setCode] = useState("");
  const { room, you, game, error } = online;

  const remember = () => localStorage.setItem("munchkin-name", name);
  const exit = () => { online.leave(); onBackToMenu(); };

  if (game) {
    return (
      <>
        {error && <Toast text={error} onClose={() => online.setError(null)} />}
        {!online.connected && <Toast text="Reconnecting…" />}
        <MunchkinBoard
          key={room.code}
          onBackToMenu={exit}
          online={{ game, send: online.send, notify: online.setError }}
        />
      </>
    );
  }

  return (
    <div style={page}>
      <div style={panel}>
        <div style={{ fontSize: 12, color: "#a08060", letterSpacing: 3, textTransform: "uppercase" }}>Play Online</div>
        {!room ? (
          <>
            <h1 style={{ color: "#d4a017", margin: "0.5rem 0 1rem" }}>Join a table</h1>
            <label style={label}>Your name</label>
            <input value={name} maxLength={20} onChange={e => setName(e.target.value)} placeholder="Munchkin" style={input} />
            <button style={{ ...button, marginTop: 14, width: "100%" }} disabled={!online.connected}
              onClick={() => { remember(); online.createRoom(name); }}>
              Create a room
            </button>
            <div style={{ textAlign: "center", color: "#7a6a55", margin: "14px 0" }}>or join with a code</div>
            <div style={{ display: "flex", gap: 8 }}>
              <input value={code} maxLength={4} onChange={e => setCode(e.target.value.toUpperCase())} placeholder="ABCD"
                style={{ ...input, letterSpacing: 6, textAlign: "center", fontSize: 20 }} />
              <button style={button} disabled={!online.connected || code.length !== 4}
                onClick={() => { remember(); online.joinRoom(code, name); }}>
                Join
              </button>
            </div>
          </>
        ) : (
          <>
            <h1 style={{ color: "#d4a017", margin: "0.5rem 0" }}>Room <span style={{ letterSpacing: 6 }}>{room.code}</span></h1>
            <p style={{ color: "#b99b78", marginTop: 0 }}>Share this code with friends. 2 to 6 players.</p>
            <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 6 }}>
              {room.seats.map(s => (
                <li key={s.playerId} style={{ ...input, display: "flex", justifyContent: "space-between" }}>
                  <span>{s.name}{s.playerId === you && " (you)"}{s.playerId === room.hostId && " 👑"}</span>
                  <span style={{ color: s.connected ? "#30985a" : "#7a6a55" }}>{s.connected ? "here" : "away"}</span>
                </li>
              ))}
            </ul>
            {room.hostId === you ? (
              <button style={{ ...button, width: "100%" }} disabled={room.seats.length < 2} onClick={online.startGame}>
                {room.seats.length < 2 ? "Waiting for players…" : "Start game"}
              </button>
            ) : (
              <div style={{ color: "#b99b78" }}>Waiting for the host to start…</div>
            )}
          </>
        )}
        {error && <div style={{ color: "#e74c3c", marginTop: 12 }}>{error}</div>}
        {!online.connected && <div style={{ color: "#7a6a55", marginTop: 12 }}>Connecting to server…</div>}
        <button style={{ ...button, marginTop: 18, borderColor: "#3a2f25", color: "#a08060" }} onClick={exit}>Back</button>
      </div>
    </div>
  );
}

function Toast({ text, onClose }) {
  return (
    <div onClick={onClose} style={{
      position: "fixed", bottom: 20, left: "50%", transform: "translateX(-50%)", zIndex: 50,
      background: "#2a1607", border: "1px solid #d4a017", color: "#f5e6c8", padding: "10px 16px",
      borderRadius: 10, cursor: onClose ? "pointer" : "default", fontFamily: "Georgia, serif",
    }}>{text}</div>
  );
}

const page = {
  minHeight: "100vh", background: "radial-gradient(circle at top, #2a1607 0%, #090706 65%)", color: "#f5e6c8",
  display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem", fontFamily: "Georgia, serif",
};
const panel = { width: "min(440px, 100%)", background: "#12100e", border: "1px solid #3a2f25", borderRadius: 18, padding: "2rem" };
const label = { display: "block", color: "#a08060", fontSize: 13, marginBottom: 6 };
const input = { width: "100%", boxSizing: "border-box", padding: 10, borderRadius: 8, background: "#1e1812", color: "#f5e6c8", border: "1px solid #3a2f25", fontFamily: "Georgia, serif" };
const button = { background: "#1e1812", border: "1px solid #d4a017", borderRadius: 10, color: "#d4a017", padding: "12px 16px", cursor: "pointer", fontFamily: "Georgia, serif", fontSize: 15 };
