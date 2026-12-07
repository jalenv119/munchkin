import { AVATAR_OVERLAYS, SPRITES, TINTS } from "./pixelArt.js";

// ─── Drop-in art ─────────────────────────────────────────────────────────────
// Any image placed in src/assets/sprites/ replaces the pixel sprite with the
// same name. The file name (without extension) is matched against, in order:
//   cards:   the card id (e.g. "d-m5.png"), then the sprite key ("slime.png")
//   players: "avatar-<playerId>" (e.g. "avatar-p1.png"), then "avatarBase"
// Vite fingerprints and bundles the files at build time.
const imageModules = import.meta.glob("../assets/sprites/**/*.{png,svg,webp,gif,jpg}", {
  eager: true,
  import: "default",
});

export const IMAGE_OVERRIDES = Object.fromEntries(
  Object.entries(imageModules).map(([path, url]) => [path.split("/").pop().replace(/\.[^.]+$/, ""), url])
);

const findImage = (...keys) => keys.map((k) => IMAGE_OVERRIDES[k]).find(Boolean);

function hash(text = "") {
  let h = 0;
  for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h;
}

const TINT_NAMES = Object.keys(TINTS);
const tintFor = (text) => TINTS[TINT_NAMES[hash(text) % TINT_NAMES.length]];

// ─── Monsters ────────────────────────────────────────────────────────────────
// First matching keyword wins. Anything unmatched falls back to "brute".
const MONSTER_RULES = [
  [/slime|blob|gelatinous|octahedron/i, "slime"],
  [/\brats?\b/i, "rat"],
  [/plant|flower/i, "plant"],
  [/dragon/i, "dragon"],
  [/nose/i, "nose"],
  [/tentacle|squid|horror|face sucker|flayer|tongue/i, "tentacle"],
  [/skeleton|lich|undead halfling/i, "skeleton"],
  [/ghoul|wight|vampire(?! bat)/i, "ghost"],
  [/chicken|mockingbird|harp|hippogriff|bat/i, "bird"],
  [/crab|worm|snail|frog/i, "bug"],
  [/demon/i, "demon"],
  [/golem|gazebo|trolley/i, "golem"],
  [/bigfoot|big foot|moose|bovine|horse/i, "beast"],
];

// A few monsters get a fixed colour because their name begs for one.
const MONSTER_TINTS = [
  [/plutonium|slime|goblin|orc|troll/i, "green"],
  [/flame|demon/i, "ember"],
  [/ancient dragon|gazebo/i, "gold"],
  [/chocolate|bigfoot|big foot/i, "brown"],
  [/golem|skeleton|\brats?\b/i, "grey"],
];

export function monsterSpriteKey(card) {
  return MONSTER_RULES.find(([re]) => re.test(card.name))?.[1] || "brute";
}

function monsterTint(card) {
  const fixed = MONSTER_TINTS.find(([re]) => re.test(card.name));
  return fixed ? TINTS[fixed[1]] : tintFor(card.name);
}

/** Level tiers colour the card's art frame so tough monsters read at a glance. */
export function monsterTier(level = 1) {
  if (level >= 15) return { label: "Legendary", color: "#ff5a3c" };
  if (level >= 10) return { label: "Deadly", color: "#c0392b" };
  if (level >= 5) return { label: "Tough", color: "#d4a017" };
  return { label: "Weak", color: "#46c37b" };
}

// ─── Other card types ────────────────────────────────────────────────────────
const CLASS_TINTS = {
  Warrior: "red", Wizard: "purple", Cleric: "gold", Thief: "grey",
  Ranger: "green", Bard: "pink", Paladin: "blue", Druid: "teal",
};
const RACE_TINTS = {
  Elf: "green", Dwarf: "brown", Halfling: "gold", Gnome: "pink",
  Orc: "green", "Half-Breed": "purple", "Lizard Man": "teal", Centaur: "brown",
};

function itemSpriteKey(card) {
  switch (card.slot) {
    case "headgear": return "helmet";
    case "armor": return "armor";
    case "footgear": return "boots";
    case "hand": return (card.hands || 1) >= 2 ? "bigWeapon" : "sword";
    default: return "shield";
  }
}

/**
 * Pick the art for a card: { key, layers, palette, src }.
 * Pass `hidden` for the face-down back of a card.
 */
export function getCardArt(card, { hidden = false } = {}) {
  if (!card || hidden) {
    const key = card?.deck === "treasure" ? "treasureChest" : "door";
    return { key, layers: [SPRITES[key]], palette: {}, src: findImage(`back-${card?.deck || "door"}`) };
  }
  let key;
  let palette = {};
  switch (card.type) {
    case "monster":
      key = monsterSpriteKey(card);
      palette = monsterTint(card);
      break;
    case "item":
      key = itemSpriteKey(card);
      break;
    case "oneshot":
      key = "potion";
      palette = tintFor(card.name);
      break;
    case "levelup":
      key = "levelUp";
      break;
    case "curse":
      key = "curse";
      break;
    case "class":
      key = "classCrest";
      palette = TINTS[CLASS_TINTS[card.name]] || tintFor(card.name);
      break;
    case "race":
      key = "raceMask";
      palette = TINTS[RACE_TINTS[card.name]] || tintFor(card.name);
      break;
    default:
      key = card.deck === "treasure" ? "treasureChest" : "door";
  }
  return { key, layers: [SPRITES[key]], palette, src: findImage(card.id, key) };
}

// ─── Player avatars ──────────────────────────────────────────────────────────
// Seat colours for the tunic, in turn-order seat sequence.
const SEAT_TINTS = ["blue", "red", "gold", "purple", "teal", "pink"];

const RACE_LOOKS = {
  Elf:          { overlay: "elfEars", palette: { s: "#f6d7b8", S: "#d6a982", h: "#e8d27a" } },
  Dwarf:        { overlay: "beard",   palette: { h: "#9a4a1e" } },
  Halfling:     { overlay: null,      palette: { h: "#c98a3a" } },
  Gnome:        { overlay: "bigNose", palette: { h: "#e8e2d4" } },
  Orc:          { overlay: "tusks",   palette: { s: "#8fb36a", S: "#5f8a45", h: "#2b2b2b" } },
  "Half-Breed": { overlay: "elfEars", palette: { s: "#c7a6d8", S: "#9576a8" } },
  "Lizard Man": { overlay: "crest",   palette: { s: "#6fbf9a", S: "#3f8f6a", h: "#3f8f6a" } },
  Centaur:      { overlay: null,      palette: { s: "#d9a66f", S: "#a8743f", h: "#2b1a0e" } },
};

const CLASS_HEADGEAR = {
  Warrior: "helm", Wizard: "wizardHat", Cleric: "halo", Thief: "mask",
  Ranger: "hood", Bard: "bardCap", Paladin: "goldHelm", Druid: "leafCrown",
};

/** Avatar art for a player. Race and class cards change how they look. */
export function getAvatarArt(player, seatIndex = 0) {
  const race = RACE_LOOKS[player.race?.name];
  const headgear = CLASS_HEADGEAR[player.classCard?.name];
  const tint = TINTS[SEAT_TINTS[seatIndex % SEAT_TINTS.length]];
  return {
    key: "avatarBase",
    layers: [
      SPRITES.avatarBase,
      race?.overlay && AVATAR_OVERLAYS[race.overlay],
      headgear && AVATAR_OVERLAYS[headgear],
    ],
    palette: { ...tint, ...(race?.palette || {}) },
    src: findImage(`avatar-${player.id}`),
    seatColor: tint[2],
  };
}
