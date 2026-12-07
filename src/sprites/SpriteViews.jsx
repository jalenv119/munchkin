import Sprite from "./Sprite.jsx";
import { getAvatarArt, getCardArt, monsterTier } from "./registry.js";

/** The framed art window at the top of a card. */
export function CardArt({ card, hidden = false, size = 64, framed = true }) {
  const art = getCardArt(card, { hidden });
  const frame = !hidden && card?.type === "monster" ? monsterTier(card.level).color : "#3a2f25";
  const sprite = <Sprite layers={art.layers} palette={art.palette} src={art.src} size={size} title={hidden ? "Face-down card" : card?.name} />;
  if (!framed) return sprite;
  return (
    <div style={{
      display: "grid", placeItems: "center",
      background: "radial-gradient(circle at 50% 40%, #3a2a18 0%, #120c07 75%)",
      border: `1px solid ${frame}`,
      borderRadius: 6,
      padding: 4,
      margin: "0 auto 8px",
      width: size + 8,
    }}>
      {sprite}
    </div>
  );
}

/** A player's portrait. Race and class cards they play show up on it. */
export function PlayerAvatar({ player, seatIndex = 0, size = 48, active = false }) {
  const art = getAvatarArt(player, seatIndex);
  return (
    <div style={{
      flex: "none",
      width: size + 6, height: size + 6,
      display: "grid", placeItems: "center",
      borderRadius: 8,
      background: "#0d0a07",
      border: `2px solid ${active ? "#d4a017" : art.seatColor}`,
      boxShadow: active ? "0 0 12px #d4a01788" : "none",
      opacity: player.dead || player.eliminated ? 0.45 : 1,
    }}>
      <Sprite layers={art.layers} palette={art.palette} src={art.src} size={size} title={player.name} />
    </div>
  );
}
