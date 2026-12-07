import { ALL_CARDS, makePlayer } from "../engine/gameEngine.js";
import { CardArt, PlayerAvatar } from "../sprites/SpriteViews.jsx";
import { monsterSpriteKey } from "../sprites/registry.js";

// Dev page for reviewing every sprite at once. Open with ?sprites in the URL.
const uniqueCards = ALL_CARDS.filter((c, i, all) => all.findIndex((o) => o.name === c.name) === i);
const races = uniqueCards.filter((c) => c.type === "race");
const classes = uniqueCards.filter((c) => c.type === "class");

const section = { background: "#12100e", border: "1px solid #3a2f25", borderRadius: 14, padding: 14, marginBottom: 14 };
const h = { margin: "0 0 10px", color: "#d4a017", fontSize: 15, letterSpacing: 1, textTransform: "uppercase" };

function Tile({ label, sub, children }) {
  return (
    <div style={{ width: 96, textAlign: "center", fontSize: 11, color: "#c8aa84" }}>
      {children}
      <div style={{ color: "#f5e6c8" }}>{label}</div>
      {sub && <div style={{ color: "#8b7a64" }}>{sub}</div>}
    </div>
  );
}

export default function SpriteGallery() {
  const groups = [
    ["Monsters", uniqueCards.filter((c) => c.type === "monster")],
    ["Items", uniqueCards.filter((c) => c.type === "item")],
    ["One-shots, level ups, curses", uniqueCards.filter((c) => ["oneshot", "levelup", "curse"].includes(c.type))],
    ["Races and classes", [...races, ...classes]],
  ];
  return (
    <div style={{ minHeight: "100vh", background: "#090706", color: "#f5e6c8", padding: 18, fontFamily: "Georgia, serif" }}>
      <h1 style={{ color: "#d4a017", marginTop: 0 }}>Sprite gallery</h1>

      <div style={section}>
        <h3 style={h}>Avatars: seat colours, then each race, then each class</h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          {[0, 1, 2, 3, 4, 5].map((seat) => (
            <Tile key={`seat${seat}`} label={`Seat ${seat + 1}`}>
              <PlayerAvatar player={makePlayer(`s${seat}`, "Seat")} seatIndex={seat} size={64} />
            </Tile>
          ))}
          {races.map((race, i) => (
            <Tile key={race.id} label={race.name}>
              <PlayerAvatar player={{ ...makePlayer("r", race.name), race }} seatIndex={i} size={64} />
            </Tile>
          ))}
          {classes.map((cls, i) => (
            <Tile key={cls.id} label={cls.name}>
              <PlayerAvatar player={{ ...makePlayer("c", cls.name), classCard: cls, race: races[i] }} seatIndex={i} size={64} />
            </Tile>
          ))}
        </div>
      </div>

      <div style={section}>
        <h3 style={h}>Card backs</h3>
        <div style={{ display: "flex", gap: 12 }}>
          <Tile label="Door"><CardArt card={{ deck: "door" }} hidden size={64} /></Tile>
          <Tile label="Treasure"><CardArt card={{ deck: "treasure" }} hidden size={64} /></Tile>
        </div>
      </div>

      {groups.map(([title, cards]) => (
        <div key={title} style={section}>
          <h3 style={h}>{title} ({cards.length})</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            {cards.map((card) => (
              <Tile key={card.id} label={card.name}
                sub={card.type === "monster" ? `Lv ${card.level} · ${monsterSpriteKey(card)}` : null}>
                <CardArt card={card} size={64} />
              </Tile>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
