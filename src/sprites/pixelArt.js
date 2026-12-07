// Original 16x16 pixel-art sprites for the board.
//
// Each sprite is a list of 16 strings. Every character is one pixel and maps
// to a colour in BASE_PALETTE (or the sprite's own `palette`). "." is empty.
// `half: true` sprites are authored as the left 8 columns and mirrored, which
// keeps symmetric sprites (faces, helmets, potions) tidy and easy to edit.
//
// The slots "1", "2", "3" (light / mid / dark) are tint slots. The registry
// swaps them per card so one archetype can cover several monsters.

export const BASE_PALETTE = {
  k: "#1b120b", // outline
  w: "#f7ecd2", // highlight / white
  r: "#c0392b", R: "#e8705f",
  o: "#e67e22",
  y: "#f1c40f", Y: "#fff08a",
  g: "#3f8f3a", G: "#7cc26a",
  b: "#2f5f9e", B: "#6fa8dc",
  p: "#7d3c98", P: "#b07cc6",
  n: "#7a4a26", N: "#a8703c",
  s: "#f0c39a", S: "#c98f62", // skin
  h: "#5a3a1e", // hair
  x: "#9aa3ab", X: "#d5dbe0", z: "#5b6168", // steel
  m: "#e8dcc0", M: "#b8a888", // bone
  "1": "#7cc26a", "2": "#3f8f3a", "3": "#24572a",
};

export const TINTS = {
  green:  { 1: "#8fd07a", 2: "#4a9a40", 3: "#285c26" },
  red:    { 1: "#f08a74", 2: "#c0392b", 3: "#73201a" },
  purple: { 1: "#c99ae0", 2: "#7d3c98", 3: "#45204f" },
  blue:   { 1: "#8ec3ef", 2: "#2f6fae", 3: "#1b3d63" },
  gold:   { 1: "#ffe27a", 2: "#d4a017", 3: "#7d5c06" },
  teal:   { 1: "#86e0cf", 2: "#16a085", 3: "#0c5a4b" },
  brown:  { 1: "#c99a66", 2: "#8a5a2e", 3: "#4f3016" },
  grey:   { 1: "#c9ced3", 2: "#7d858c", 3: "#43494f" },
  pink:   { 1: "#f7b6cf", 2: "#d9658f", 3: "#7c2c4a" },
  ember:  { 1: "#ffd27a", 2: "#e8601c", 3: "#7a1f0c" },
};

// ─── MONSTERS ────────────────────────────────────────────────────────────────
const slime = { half: true, rows: [
  "........",
  "........",
  "........",
  "........",
  "......kk",
  "....kk11",
  "...k1w11",
  "..k1ww11",
  "..k11kk1",
  ".k111kk1",
  ".k111111",
  ".k21111k",
  "k2221111",
  "k3222222",
  "k3333333",
  ".kkkkkkk",
] };

const rat = { rows: [
  "................",
  "................",
  "................",
  "................",
  "..kk............",
  ".k22k...........",
  ".k2kkkkk........",
  "k22222221kk.....",
  "k2k2222211kk....",
  "kk222222111k...k",
  ".kkk22222211k.kk",
  "...k222222221kk.",
  "...k3222222222k.",
  "....k33k3kk3kk..",
  "....kk.kk..kk...",
  "................",
] };

const plant = { half: true, rows: [
  "........",
  "....kk..",
  "...krRk.",
  "..krRRrk",
  "..krRyyr",
  "...krryy",
  "....kkk1",
  "..kk..k2",
  ".k11k.k2",
  ".k122kk2",
  "..kk22k2",
  "....kkkk",
  "...knnnn",
  "...kNNNN",
  "....knnn",
  ".....kkk",
] };

const skeleton = { half: true, rows: [
  "........",
  ".....kkk",
  "....kmmm",
  "...kmmmm",
  "...kmkkm",
  "...kmkrk",
  "...kmmmm",
  "....kMmk",
  "....kmkm",
  ".....kkk",
  "...kkkkm",
  "..kmMkmk",
  "..k.kmMm",
  "....kmkm",
  "....kmkk",
  "...kmk..",
] };

const dragon = { rows: [
  "................",
  "..........k.k...",
  ".........k1k1k..",
  "..kk....k11111k.",
  ".k22k...k1kw11yk",
  ".k222k..k111kkkk",
  "..k222kk2111k...",
  "...k22221111k...",
  "..kk2222y111k...",
  ".k3k22yyy11k....",
  "k3.k2yyyy11k....",
  "...k22yy111k..kk",
  "...k322211kk.k2k",
  "....k3332222222k",
  "....k3k.k3k3kkk.",
  "....kk..kk.kk...",
] };

const brute = { half: true, rows: [
  "........",
  "........",
  ".....kkk",
  "....k111",
  "...k1111",
  "...k1yk1",
  "...k1111",
  "...k1w2w",
  "....k222",
  "..kkkk11",
  ".k11nnnn",
  "k111nNNn",
  "k1k1nnnn",
  "kk.k2222",
  "...k22k.",
  "...kkkk.",
] };

const ghost = { half: true, rows: [
  "........",
  "......kk",
  "....kkww",
  "...kwwww",
  "..kwwwww",
  "..kwwkkw",
  "..kwkrrk",
  "..kwwkkw",
  "..kwwwww",
  ".kwwwkkk",
  ".kwwwwww",
  ".kMwwwww",
  ".kMMwwww",
  ".kMMMwMw",
  ".kk.kMkk",
  ".....k..",
] };

const bird = { rows: [
  "................",
  "......rr........",
  ".....rRrk.......",
  "....k111kk......",
  "...k11wk1k......",
  "..ookk111k......",
  "..oook111k...kk.",
  "....k1111kkkk22k",
  "...k2111111122k.",
  "...k22211122kk..",
  "...k2222222k....",
  "....k22222k.....",
  ".....kkkkk......",
  "......o..o......",
  ".....oo.oo......",
  "................",
] };

const tentacle = { half: true, rows: [
  "........",
  ".....kkk",
  "...kk111",
  "..k11111",
  ".k111111",
  ".k11kkk1",
  ".k1kwwkk",
  ".k1kwkkw",
  ".k11kkkk",
  ".k221111",
  "..k22222",
  "..k2k22k",
  ".k2kk2k2",
  ".k2k.k2k",
  "k22k.k2k",
  "kkk..kk.",
] };

const beast = { rows: [
  "................",
  ".k...........k..",
  ".kk.........kk..",
  "..kk.kkkkk.kk...",
  "...kk11111kk....",
  "...k1kw1wk1k....",
  "...k1111111k....",
  "....k12221k.....",
  "...kk1kkk1kkk...",
  "..k2111111112k..",
  ".k221111111122k.",
  ".k2k11111111k2k.",
  ".kkk22222222kkk.",
  "....k22kk22k....",
  "....k33kk33k....",
  "....kkkkkkkk....",
] };

const bug = { rows: [
  "................",
  "................",
  "................",
  ".....k.....k....",
  "......k...k.....",
  ".....kkkkkkk....",
  "...kk1111111kk..",
  "..k1wk11111kw1k.",
  "..k1kk11111kk1k.",
  ".k1111111111111k",
  ".k2112211122112k",
  ".k2222222222222k",
  "..k22222222222k.",
  ".k.kkkkkkkkkkk.k",
  "k..k..k...k..k.k",
  "................",
] };

const demon = { half: true, rows: [
  ".k......",
  ".kk.....",
  "..k1...k",
  "..k1kkk1",
  "...k1111",
  "...k1yk1",
  "...k1111",
  "...k1kww",
  "....k111",
  "..kk2kkk",
  ".k22o222",
  "k22ooo22",
  "k2k2o222",
  "kk.k2222",
  "...k2k..",
  "...kkk..",
] };

const golem = { half: true, rows: [
  "........",
  "....kkkk",
  "...k1111",
  "...k1221",
  "...k1yk2",
  "...k1222",
  "...k2kkk",
  ".kkkk222",
  "k1112k11",
  "k1221k12",
  "k1221k22",
  "k2kk2k22",
  "kkk.k222",
  "....k22k",
  "....k33k",
  "....kkkk",
] };

const nose = { half: true, rows: [
  "........",
  "........",
  "......kk",
  ".....k11",
  ".....k11",
  "....k111",
  "....k11w",
  "...k111w",
  "...k1111",
  "..k11111",
  ".k211111",
  ".k2kk211",
  ".k2kkk21",
  "..k22222",
  "...kkkkk",
  "..B..B..",
] };

// ─── CARD TYPES / ITEMS ──────────────────────────────────────────────────────
const helmet = { half: true, rows: [
  "........",
  "........",
  "........",
  ".......k",
  "......ky",
  "....kkkk",
  "...kXXxx",
  "..kXxxxx",
  "..kXxxxx",
  "..kxxxxx",
  "..kxxkkk",
  "..kxk...",
  "..kzk...",
  "..kkk...",
  "........",
  "........",
] };

const armor = { half: true, rows: [
  "........",
  "........",
  "..kkk..k",
  ".kxXxkkk",
  ".kxXxxxx",
  ".kxxxXxx",
  "..kkxxxx",
  "...kxxxx",
  "...kxxxy",
  "...kxxxx",
  "...kzzzz",
  "...kxxxx",
  "...kxxxx",
  "...kzxxx",
  "....kkkk",
  "........",
] };

const boots = { rows: [
  "................",
  "................",
  "...kkkk.........",
  "...kNNk.........",
  "...knnk.kkkk....",
  "...knnk.kNNk....",
  "...knnk.knnk....",
  "...knnk.knnk....",
  "...knnk.knnk....",
  "..knnnk.knnk....",
  ".knnnnk.knnnk...",
  ".knnnnk.knnnnk..",
  ".kkkkkk.knnnnnk.",
  "........kkkkkkk.",
  "................",
  "................",
] };

const sword = { rows: [
  "................",
  ".............kk.",
  "............kXk.",
  "...........kXxk.",
  "..........kXxk..",
  ".........kXxk...",
  "........kXxk....",
  ".......kXxk.....",
  "...kk.kXxk......",
  "...kykXxk.......",
  "....kyxk........",
  "....kkyk........",
  "...knkkyk.......",
  "..knk..kk.......",
  ".kkk............",
  "................",
] };

const bigWeapon = { rows: [
  "................",
  "....kkkk........",
  "...kXXxxk.......",
  "..kXxxxxxk......",
  "..kxxxxzkk......",
  "..kxxzzkNk......",
  "...kkkkNk.......",
  ".......kNk......",
  "........kNk.....",
  ".........kNk....",
  "..........kNk...",
  "...........kNk..",
  "............knk.",
  ".............kk.",
  "................",
  "................",
] };

const shield = { half: true, rows: [
  "........",
  "........",
  "..kkkkkk",
  "..knnnnn",
  "..knNNNy",
  "..knNNyy",
  "..knNNNy",
  "..knNNNN",
  "...knNNN",
  "...knNNN",
  "....knNN",
  ".....knN",
  "......kn",
  ".......k",
  "........",
  "........",
] };

const potion = { half: true, rows: [
  "........",
  "......kk",
  "......kn",
  "......kk",
  "......kw",
  ".....kww",
  "....kw11",
  "...kw111",
  "...k1111",
  "...k1222",
  "...k2222",
  "...k2222",
  "...k3222",
  "....k333",
  ".....kkk",
  "........",
] };

const levelUp = { half: true, rows: [
  "........",
  ".......k",
  "......ky",
  ".....kyY",
  "....kyYY",
  "...kyyYY",
  "..kkkkyy",
  ".....kyy",
  ".....kyy",
  ".....kyy",
  ".....kyy",
  "....kkkk",
  "...kyyyy",
  "...kkkkk",
  "........",
  "........",
] };

const curse = { half: true, rows: [
  "........",
  "....kkkk",
  "...kPPPP",
  "..kPpppp",
  "..kPpkkp",
  "..kPkPPk",
  "..kPpkkp",
  "...kpppp",
  "....kkpk",
  "....kpkp",
  ".....kkk",
  "...P....",
  "..P.P..P",
  "...P..P.",
  "......P.",
  "........",
] };

const classCrest = { half: true, rows: [
  "........",
  "..kkkkkk",
  "..k11111",
  "..k1w111",
  "..k1w11y",
  "..k111yy",
  "..k1111y",
  "..k22222",
  "..k22222",
  "...k2222",
  "...k2222",
  "....k222",
  ".....k22",
  "......kk",
  "........",
  "........",
] };

const raceMask = { half: true, rows: [
  "........",
  "........",
  "....kkkk",
  "...k1111",
  "..k11111",
  ".k1k1111",
  ".k1k1kk1",
  "..k11kw1",
  "...k1111",
  "...k1111",
  "....k111",
  "....k122",
  ".....kkk",
  "........",
  "........",
  "........",
] };

const treasureChest = { half: true, rows: [
  "........",
  "........",
  "........",
  "...kkkkk",
  "..kNNNNN",
  ".knnnnnn",
  ".knnnnnn",
  ".kkkkkkk",
  ".kyyyyyk",
  ".knnnnky",
  ".knnnnky",
  ".knnnnnk",
  ".knnnnnn",
  ".kkkkkkk",
  "........",
  "........",
] };

const door = { half: true, rows: [
  "...kkkkk",
  "..knnnnn",
  ".knNNNNn",
  ".knNnnnn",
  ".knNnnnn",
  ".knNnnnn",
  ".knNnnnn",
  ".kxxxxxx",
  ".knNnnnn",
  ".knNnnny",
  ".knNnnnn",
  ".knNnnnn",
  ".kxxxxxx",
  ".knNnnnn",
  ".knNnnnn",
  ".kkkkkkk",
] };

// ─── PLAYER AVATAR (base + overlays) ─────────────────────────────────────────
const avatarBase = { half: true, rows: [
  "........",
  "........",
  ".....kkk",
  "....khhh",
  "...khhhh",
  "...khsss",
  "...kssss",
  "...kskss",
  "...kssss",
  "....kssS",
  ".....kss",
  "...kk111",
  "..k11121",
  ".k111121",
  ".k111121",
  ".k333323",
] };

export const AVATAR_OVERLAYS = {
  elfEars: { half: true, rows: [
    "........", "........", "........", "........", "........", "........",
    ".kk.....", "..ks....", "........", "........",
    "........", "........", "........", "........", "........", "........",
  ] },
  beard: { half: true, rows: [
    "........", "........", "........", "........", "........", "........",
    "........", "........", "...khhhs", "...khhhk", "...khhhh", "....khhh",
    ".....khh", "......kk", "........", "........",
  ] },
  tusks: { half: true, rows: [
    "........", "........", "........", "........", "........", "........",
    "........", "........", "........", "......w.", "......w.", "........",
    "........", "........", "........", "........",
  ] },
  bigNose: { half: true, rows: [
    "........", "........", "........", "........", "........", "........",
    "........", "........", ".......S", "......kS", "........", "........",
    "........", "........", "........", "........",
  ] },
  crest: { half: true, rows: [
    "........", ".......k", "......kg", ".....kgk", "........", "........",
    "........", "........", "........", "........", "........", "........",
    "........", "........", "........", "........",
  ] },
  wizardHat: { half: true, rows: [
    ".......k", "......kp", ".....kpp", ".....kpp", "....kppp", "..kkpyyy",
    ".kpppppp", "..kkkkkk", "........", "........", "........", "........",
    "........", "........", "........", "........",
  ] },
  helm: { half: true, rows: [
    "........", "k.......", "kk...kkk", ".kk.kXxx", "..kkXxxx", "...kxxxx",
    "...kxkkk", "........", "........", "........", "........", "........",
    "........", "........", "........", "........",
  ] },
  goldHelm: { half: true, rows: [
    "........", ".......k", ".....kky", "....kyYy", "...kyYyy", "...kyyyy",
    "...kykkk", "........", "........", "........", "........", "........",
    "........", "........", "........", "........",
  ] },
  halo: { half: true, rows: [
    "....kkkk", "...kYyyy", "....kkkk", "........", "........", "........",
    "........", "........", "........", "........", "........", "........",
    "........", "........", "........", "........",
  ] },
  mask: { half: true, rows: [
    "........", "........", "........", "........", "........", "........",
    "...kkkkk", "...kkwkk", "........", "........", "........", "........",
    "........", "........", "........", "........",
  ] },
  hood: { half: true, rows: [
    "........", "........", ".....kkk", "....kggg", "...kgggg", "..kgghhh",
    "..kgkhss", "..kgk...", "..kgk...", "..kgk...", "...kk...", "........",
    "........", "........", "........", "........",
  ] },
  bardCap: { half: true, rows: [
    "........", "..r.....", "...r....", "...rkkkk", "..krrrrr", ".kkkkkkk",
    "........", "........", "........", "........", "........", "........",
    "........", "........", "........", "........",
  ] },
  leafCrown: { half: true, rows: [
    "........", "........", "...G.G.G", "...gGgGg", "...kgggg", "........",
    "........", "........", "........", "........", "........", "........",
    "........", "........", "........", "........",
  ] },
};

export const SPRITES = {
  // monsters
  slime, rat, plant, skeleton, dragon, brute, ghost, bird, tentacle, beast, bug, demon, golem, nose,
  // cards
  helmet, armor, boots, sword, bigWeapon, shield, potion, levelUp, curse, classCrest, raceMask,
  treasureChest, door,
  // players
  avatarBase,
};

/** Expand a sprite definition into 16 full-width rows. */
export function expandRows(def) {
  if (!def.half) return def.rows;
  return def.rows.map((row) => row + [...row].reverse().join(""));
}
