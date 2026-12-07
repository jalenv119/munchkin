export const PHASES = {
  SETUP: "Setup",
  ROLL_FOR_ORDER: "Roll For Order",
  KICK_OPEN_DOOR: "Kick Open The Door",
  COMBAT: "Combat",
  RUN_AWAY: "Run Away",
  LOOT_BODY: "Loot The Body",
  LOOK_OR_LOOT: "Look For Trouble / Loot The Room",
  CHARITY: "Charity",
};
 
export function rollDie() {
  return Math.floor(Math.random() * 6) + 1;
}
 
const doorCards = [
  { id: "d-m1",  deck: "door", type: "monster", name: "Potted Plant",          level: 1,  treasures: 1, badStuff: "Lose 1 level." },
  { id: "d-m2",  deck: "door", type: "monster", name: "Drooling Slime",        level: 1,  treasures: 1, badStuff: "Lose your footgear." },
  { id: "d-m3",  deck: "door", type: "monster", name: "Maul Rat",              level: 1,  treasures: 1, badStuff: "Lose your headgear." },
  { id: "d-m4",  deck: "door", type: "monster", name: "Rats on a Stick",       level: 1,  treasures: 1, badStuff: "Lose 1 level." },
  { id: "d-m5",  deck: "door", type: "monster", name: "Goblin",                level: 1,  treasures: 1, badStuff: "Lose 1 level." },
  { id: "d-m6",  deck: "door", type: "monster", name: "Flower Child",          level: 1,  treasures: 1, badStuff: "Nothing happens. You still lost." },
  { id: "d-m7",  deck: "door", type: "monster", name: "Baby Dragon",           level: 1,  treasures: 1, badStuff: "Lose 1 level." },
  { id: "d-m8",  deck: "door", type: "monster", name: "Crabs",                 level: 1,  treasures: 1, badStuff: "Lose your footgear." },
  { id: "d-m9",  deck: "door", type: "monster", name: "Large Angry Chicken",   level: 2,  treasures: 1, badStuff: "Lose 1 level." },
  { id: "d-m10", deck: "door", type: "monster", name: "Shrieking Geek",        level: 2,  treasures: 1, badStuff: "Lose your class card." },
  { id: "d-m11", deck: "door", type: "monster", name: "Flying Frogs",          level: 2,  treasures: 2, badStuff: "Lose 1 level." },
  { id: "d-m12", deck: "door", type: "monster", name: "Axe Maniac",            level: 2,  treasures: 1, badStuff: "Lose your hand weapon." },
  { id: "d-m13", deck: "door", type: "monster", name: "Worms",                 level: 2,  treasures: 1, badStuff: "Lose 1 level." },
  { id: "d-m14", deck: "door", type: "monster", name: "Smelly Hippie",         level: 2,  treasures: 1, badStuff: "Lose 1 level." },
  { id: "d-m15", deck: "door", type: "monster", name: "Annoying Dwarf",        level: 2,  treasures: 1, badStuff: "Lose 1 level." },
  { id: "d-m16", deck: "door", type: "monster", name: "Tentacled Whatsis",     level: 3,  treasures: 1, badStuff: "Lose 1 level." },
  { id: "d-m17", deck: "door", type: "monster", name: "Suck-Up Slime",         level: 3,  treasures: 1, badStuff: "Lose your armor." },
  { id: "d-m18", deck: "door", type: "monster", name: "Orc",                   level: 3,  treasures: 1, badStuff: "Lose 1 level." },
  { id: "d-m19", deck: "door", type: "monster", name: "Vile Gelatinous Blob",  level: 3,  treasures: 2, badStuff: "Lose your armor." },
  { id: "d-m20", deck: "door", type: "monster", name: "Skeleton",              level: 3,  treasures: 1, badStuff: "Lose 1 level." },
  { id: "d-m21", deck: "door", type: "monster", name: "Big Foot Jr.",          level: 3,  treasures: 1, badStuff: "Lose 1 level." },
  { id: "d-m22", deck: "door", type: "monster", name: "Leprechaun",            level: 4,  treasures: 2, badStuff: "Lose 2 cards from your hand." },
  { id: "d-m23", deck: "door", type: "monster", name: "Snails of Speed",       level: 4,  treasures: 2, badStuff: "Lose 1 level." },
  { id: "d-m24", deck: "door", type: "monster", name: "Amazon",                level: 4,  treasures: 2, badStuff: "Lose your hand weapons." },
  { id: "d-m25", deck: "door", type: "monster", name: "Tequila Mockingbird",   level: 4,  treasures: 2, badStuff: "Lose 1 level." },
  { id: "d-m26", deck: "door", type: "monster", name: "Trolley Problem",       level: 4,  treasures: 2, badStuff: "Lose 1 level." },
  { id: "d-m27", deck: "door", type: "monster", name: "Swamp Troll",           level: 4,  treasures: 1, badStuff: "Lose 1 level." },
  { id: "d-m28", deck: "door", type: "monster", name: "Ghoul",                 level: 5,  treasures: 2, badStuff: "Lose 1 level." },
  { id: "d-m29", deck: "door", type: "monster", name: "Undead Halfling",       level: 5,  treasures: 2, badStuff: "Lose 1 level." },
  { id: "d-m30", deck: "door", type: "monster", name: "Bureaucrats",           level: 6,  treasures: 2, badStuff: "Lose 1 level." },
  { id: "d-m31", deck: "door", type: "monster", name: "Harpies",               level: 6,  treasures: 2, badStuff: "Lose 2 levels." },
  { id: "d-m32", deck: "door", type: "monster", name: "Ogre",                  level: 6,  treasures: 2, badStuff: "Lose 1 level." },
  { id: "d-m33", deck: "door", type: "monster", name: "Lawyers",               level: 6,  treasures: 2, badStuff: "Lose 2 cards from your hand." },
  { id: "d-m34", deck: "door", type: "monster", name: "Demon Flame",           level: 7,  treasures: 2, badStuff: "Lose your armor." },
  { id: "d-m35", deck: "door", type: "monster", name: "Undead Horse",          level: 7,  treasures: 2, badStuff: "Lose your footgear and 1 level." },
  { id: "d-m36", deck: "door", type: "monster", name: "Gelatinous Octahedron", level: 8,  treasures: 3, badStuff: "Lose your armor." },
  { id: "d-m37", deck: "door", type: "monster", name: "Gazebo",                level: 8,  treasures: 2, badStuff: "Lose 2 levels." },
  { id: "d-m38", deck: "door", type: "monster", name: "Wight Brothers",        level: 8,  treasures: 3, badStuff: "Lose 3 levels." },
  { id: "d-m39", deck: "door", type: "monster", name: "Face Sucker",           level: 8,  treasures: 2, badStuff: "Lose your headgear." },
  { id: "d-m40", deck: "door", type: "monster", name: "Vampire Bat",           level: 8,  treasures: 2, badStuff: "Lose 1 level." },
  { id: "d-m41", deck: "door", type: "monster", name: "Ancient Lich",          level: 9,  treasures: 3, badStuff: "Lose 2 levels." },
  { id: "d-m42", deck: "door", type: "monster", name: "Troll",                 level: 9,  treasures: 2, badStuff: "Lose 2 levels." },
  { id: "d-m43", deck: "door", type: "monster", name: "Floating Nose",         level: 10, treasures: 3, badStuff: "Lose your race card." },
  { id: "d-m44", deck: "door", type: "monster", name: "Net Troll",             level: 10, treasures: 3, badStuff: "Lose 2 levels." },
  { id: "d-m45", deck: "door", type: "monster", name: "Bigfoot",               level: 10, treasures: 3, badStuff: "Lose your footgear." },
  { id: "d-m46", deck: "door", type: "monster", name: "Mind Flayer",           level: 11, treasures: 3, badStuff: "Lose your class card." },
  { id: "d-m47", deck: "door", type: "monster", name: "Wannabe Vampire",       level: 12, treasures: 3, badStuff: "Lose 3 levels." },
  { id: "d-m48", deck: "door", type: "monster", name: "Tongue Demon",          level: 12, treasures: 3, badStuff: "Lose your class card." },
  { id: "d-m49", deck: "door", type: "monster", name: "Enraged Bovine",        level: 12, treasures: 3, badStuff: "Lose 2 levels." },
  { id: "d-m50", deck: "door", type: "monster", name: "Stoned Golem",          level: 13, treasures: 3, badStuff: "Lose 2 levels." },
  { id: "d-m51", deck: "door", type: "monster", name: "Hippogriff",            level: 14, treasures: 3, badStuff: "Lose 2 levels." },
  { id: "d-m52", deck: "door", type: "monster", name: "Chocolate Moose",       level: 14, treasures: 3, badStuff: "Lose 2 levels." },
  { id: "d-m53", deck: "door", type: "monster", name: "Squidzilla",            level: 16, treasures: 4, badStuff: "You die. Lose all equipped items." },
  { id: "d-m54", deck: "door", type: "monster", name: "Dimensional Horror",    level: 16, treasures: 4, badStuff: "Lose 3 levels." },
  { id: "d-m55", deck: "door", type: "monster", name: "Plutonium Dragon",      level: 18, treasures: 4, badStuff: "You die. Lose all equipped items." },
  { id: "d-m56", deck: "door", type: "monster", name: "Ancient Dragon",        level: 20, treasures: 5, badStuff: "You die. Lose all equipped items." },
 
  // CLASSES (8)
  { id: "d-c1", deck: "door", type: "class", name: "Warrior",  effect: "Discard any card to add +1 to your combat. You win all ties." },
  { id: "d-c2", deck: "door", type: "class", name: "Wizard",   effect: "Once per combat, ignore one negative card played against you." },
  { id: "d-c3", deck: "door", type: "class", name: "Cleric",   effect: "+3 combat bonus against Undead monsters. Discard a card to aid an ally." },
  { id: "d-c4", deck: "door", type: "class", name: "Thief",    effect: "Backstab: reduce another player's combat strength by 2, once per combat." },
  { id: "d-c5", deck: "door", type: "class", name: "Ranger",   effect: "+1 bonus against Animals. Once per game, auto-escape any monster." },
  { id: "d-c6", deck: "door", type: "class", name: "Bard",     effect: "Once per turn, discard a card to draw 2 cards." },
  { id: "d-c7", deck: "door", type: "class", name: "Paladin",  effect: "+2 combat bonus. Once per game, automatically escape any monster." },
  { id: "d-c8", deck: "door", type: "class", name: "Druid",    effect: "+2 bonus vs. Animal/Plant monsters. May equip one extra item." },
 
  // RACES (8)
  { id: "d-r1", deck: "door", type: "race", name: "Elf",       effect: "Gain 1 level every time you help another player win combat." },
  { id: "d-r2", deck: "door", type: "race", name: "Dwarf",     effect: "Carry one extra Big item. +1 combat vs. Underground monsters." },
  { id: "d-r3", deck: "door", type: "race", name: "Halfling",  effect: "Once per combat, discard 1 card to re-roll your Run Away die." },
  { id: "d-r4", deck: "door", type: "race", name: "Gnome",     effect: "Hand limit is 6 instead of 5. +1 combat vs. Mechanical monsters." },
  { id: "d-r5", deck: "door", type: "race", name: "Orc",       effect: "+2 combat bonus when fighting alone. May use an extra weapon." },
  { id: "d-r6", deck: "door", type: "race", name: "Half-Breed",effect: "Pick two races — you count as both simultaneously." },
  { id: "d-r7", deck: "door", type: "race", name: "Lizard Man",effect: "+1 combat vs. monsters level 6+. Your tail counts as a weapon (+1)." },
  { id: "d-r8", deck: "door", type: "race", name: "Centaur",   effect: "Free extra equipment slot. +2 bonus when running away." },
 
  // CURSES (20) — playable on any player from hand (you must be outside combat)
  { id: "d-cu1",  deck: "door", type: "curse", name: "Curse! Lose a Level",          effect: "Lose 1 level. Never below Level 1.", targetable: true },
  { id: "d-cu2",  deck: "door", type: "curse", name: "Curse! Lose Your Armor",       effect: "Discard equipped armor (if any).", targetable: true },
  { id: "d-cu3",  deck: "door", type: "curse", name: "Curse! Lose Your Headgear",    effect: "Discard equipped headgear (if any).", targetable: true },
  { id: "d-cu4",  deck: "door", type: "curse", name: "Curse! Lose Your Footgear",    effect: "Discard equipped footgear (if any).", targetable: true },
  { id: "d-cu5",  deck: "door", type: "curse", name: "Curse! Lose a Weapon",         effect: "Discard one equipped hand weapon (if any).", targetable: true },
  { id: "d-cu6",  deck: "door", type: "curse", name: "Curse! Lose Your Race",        effect: "Discard your race card. You become human.", targetable: true },
  { id: "d-cu7",  deck: "door", type: "curse", name: "Curse! Lose Your Class",       effect: "Discard your class card. You become classless.", targetable: true },
  { id: "d-cu8",  deck: "door", type: "curse", name: "Curse! Chicken on Your Head",  effect: "Lose 1 level.", targetable: true },
  { id: "d-cu9",  deck: "door", type: "curse", name: "Curse! Duck of Doom",          effect: "Lose 1 level.", targetable: true },
  { id: "d-cu10", deck: "door", type: "curse", name: "Curse! Lose 2 Levels",         effect: "Lose 2 levels. Never below Level 1.", targetable: true },
  { id: "d-cu11", deck: "door", type: "curse", name: "Curse! Malign Mirror",         effect: "Lose 1 level.", targetable: true },
  { id: "d-cu12", deck: "door", type: "curse", name: "Curse! Truly Obnoxious Curse", effect: "Lose 1 level.", targetable: true },
  { id: "d-cu13", deck: "door", type: "curse", name: "Curse! Tax Collector",         effect: "Lose 1 level.", targetable: true },
  { id: "d-cu14", deck: "door", type: "curse", name: "Curse! Book of Curses",        effect: "Lose 1 level.", targetable: true },
  { id: "d-cu15", deck: "door", type: "curse", name: "Curse! Bad Smell",             effect: "Lose 1 level.", targetable: true },
  { id: "d-cu16", deck: "door", type: "curse", name: "Curse! Face Freeze",           effect: "Lose 1 level.", targetable: true },
  { id: "d-cu17", deck: "door", type: "curse", name: "Curse! Change Class",          effect: "Discard class card (if any).", targetable: true },
  { id: "d-cu18", deck: "door", type: "curse", name: "Curse! Lose a Big Item",       effect: "Discard a big item; otherwise lose 1 level.", targetable: true },
  { id: "d-cu19", deck: "door", type: "curse", name: "Curse! Sword Geek",            effect: "Discard equipped hand weapon (if any).", targetable: true },
  { id: "d-cu20", deck: "door", type: "curse", name: "Curse! Ancient Grudge",        effect: "Lose 1 level.", targetable: true },
];
 
const treasureCards = [
  { id: "t-h1", deck: "treasure", type: "item", name: "Horned Helmet",           slot: "headgear", bonus: 1, value: 600 },
  { id: "t-h2", deck: "treasure", type: "item", name: "Pointy Hat of Power",     slot: "headgear", bonus: 2, value: 600 },
  { id: "t-h3", deck: "treasure", type: "item", name: "Helm of Courage",         slot: "headgear", bonus: 1, value: 300 },
  { id: "t-h4", deck: "treasure", type: "item", name: "Bad-Ass Bandana",         slot: "headgear", bonus: 1, value: 100 },
  { id: "t-h5", deck: "treasure", type: "item", name: "Spiked Helmet",           slot: "headgear", bonus: 2, value: 400 },
  { id: "t-h6", deck: "treasure", type: "item", name: "Coonskin Cap",            slot: "headgear", bonus: 1, value: 400 },
  { id: "t-h7", deck: "treasure", type: "item", name: "Broad Hat",               slot: "headgear", bonus: 1, value: 300 },
  { id: "t-h8", deck: "treasure", type: "item", name: "Viking Helmet",           slot: "headgear", bonus: 2, value: 400 },
  { id: "t-a1", deck: "treasure", type: "item", name: "Leather Armor",           slot: "armor", bonus: 1, value: 200 },
  { id: "t-a2", deck: "treasure", type: "item", name: "Chain Mail Bikini",       slot: "armor", bonus: 2, value: 400 },
  { id: "t-a3", deck: "treasure", type: "item", name: "Plate Armor",             slot: "armor", bonus: 3, value: 600 },
  { id: "t-a4", deck: "treasure", type: "item", name: "Mithril Armor",           slot: "armor", bonus: 3, value: 600, big: true },
  { id: "t-a5", deck: "treasure", type: "item", name: "Flaming Armor",           slot: "armor", bonus: 2, value: 400 },
  { id: "t-a6", deck: "treasure", type: "item", name: "Hauberk of Hovering",     slot: "armor", bonus: 2, value: 300 },
  { id: "t-a7", deck: "treasure", type: "item", name: "Chainmail of Confusion",  slot: "armor", bonus: 1, value: 200 },
  { id: "t-a8", deck: "treasure", type: "item", name: "Crystal Armor",           slot: "armor", bonus: 3, value: 600 },
  { id: "t-f1", deck: "treasure", type: "item", name: "Boots of Butt-Kicking",       slot: "footgear", bonus: 2, value: 400 },
  { id: "t-f2", deck: "treasure", type: "item", name: "Boots of Running Really Fast", slot: "footgear", bonus: 3, value: 400 },
  { id: "t-f3", deck: "treasure", type: "item", name: "Sandals of Sneaking",          slot: "footgear", bonus: 1, value: 200 },
  { id: "t-f4", deck: "treasure", type: "item", name: "Wishing Boots",                slot: "footgear", bonus: 1, value: 500 },
  { id: "t-f5", deck: "treasure", type: "item", name: "Hiking Boots",                 slot: "footgear", bonus: 1, value: 200 },
  { id: "t-f6", deck: "treasure", type: "item", name: "Kneepads of Allure",           slot: "footgear", bonus: 1, value: 400 },
  { id: "t-f7", deck: "treasure", type: "item", name: "Pointy Shoes",                 slot: "footgear", bonus: 1, value: 200 },
  { id: "t-f8", deck: "treasure", type: "item", name: "Slippery Boots",               slot: "footgear", bonus: 1, value: 300 },
  { id: "t-w1",  deck: "treasure", type: "item", name: "Short Sword",                    slot: "hand", hands: 1, bonus: 2, value: 400 },
  { id: "t-w2",  deck: "treasure", type: "item", name: "Dagger",                          slot: "hand", hands: 1, bonus: 1, value: 200 },
  { id: "t-w3",  deck: "treasure", type: "item", name: "Longsword",                       slot: "hand", hands: 1, bonus: 3, value: 500 },
  { id: "t-w4",  deck: "treasure", type: "item", name: "Hammer of Kneecapping",           slot: "hand", hands: 1, bonus: 3, value: 400 },
  { id: "t-w5",  deck: "treasure", type: "item", name: "Spiky Knees",                     slot: "hand", hands: 1, bonus: 1, value: 200 },
  { id: "t-w6",  deck: "treasure", type: "item", name: "Rat on a Stick",                  slot: "hand", hands: 1, bonus: 1, value: 200 },
  { id: "t-w7",  deck: "treasure", type: "item", name: "Flaming Sword",                   slot: "hand", hands: 1, bonus: 4, value: 600 },
  { id: "t-w8",  deck: "treasure", type: "item", name: "Rapier of Unfairness",             slot: "hand", hands: 1, bonus: 3, value: 500 },
  { id: "t-w9",  deck: "treasure", type: "item", name: "Wand of Dowsing",                  slot: "hand", hands: 1, bonus: 1, value: 300 },
  { id: "t-w10", deck: "treasure", type: "item", name: "Gentlemen's Club",                 slot: "hand", hands: 1, bonus: 2, value: 300 },
  { id: "t-w11", deck: "treasure", type: "item", name: "Singing and Dancing Sword",        slot: "hand", hands: 1, bonus: 3, value: 500 },
  { id: "t-w12", deck: "treasure", type: "item", name: "Flail of Speed",                   slot: "hand", hands: 1, bonus: 2, value: 400 },
  { id: "t-w13", deck: "treasure", type: "item", name: "Mace of Cruelty",                  slot: "hand", hands: 1, bonus: 3, value: 400 },
  { id: "t-w14", deck: "treasure", type: "item", name: "Blade of Carnage",                 slot: "hand", hands: 1, bonus: 4, value: 600 },
  { id: "t-w15", deck: "treasure", type: "item", name: "Big Rock",                        slot: "hand", hands: 2, bonus: 3, value: 0,   big: true },
  { id: "t-w16", deck: "treasure", type: "item", name: "Huge Rock",                       slot: "hand", hands: 2, bonus: 4, value: 0,   big: true },
  { id: "t-w17", deck: "treasure", type: "item", name: "Bastard Sword",                   slot: "hand", hands: 2, bonus: 4, value: 600, big: true },
  { id: "t-w18", deck: "treasure", type: "item", name: "Chainsaw of Bloody Dismemberment", slot: "hand", hands: 2, bonus: 3, value: 600, big: true },
  { id: "t-w19", deck: "treasure", type: "item", name: "Bow of Unfair Advantage",          slot: "hand", hands: 2, bonus: 5, value: 600 },
  { id: "t-w20", deck: "treasure", type: "item", name: "Staff of Napalm",                  slot: "hand", hands: 2, bonus: 4, value: 600 },
  { id: "t-o1", deck: "treasure", type: "item", name: "Tuba of Charm",            slot: "other", bonus: 2, value: 200 },
  { id: "t-o2", deck: "treasure", type: "item", name: "Cheese Grater of Peace",   slot: "other", bonus: 2, value: 100 },
  { id: "t-o3", deck: "treasure", type: "item", name: "Shield of Ubiquity",        slot: "other", bonus: 1, value: 300 },
  { id: "t-o4", deck: "treasure", type: "item", name: "Cloak of Obscurity",        slot: "other", bonus: 1, value: 400 },
  { id: "t-o5", deck: "treasure", type: "item", name: "Buckler of Swashbuckling",  slot: "other", bonus: 1, value: 200 },
  { id: "t-o6", deck: "treasure", type: "item", name: "Whacky Wand",               slot: "other", bonus: 2, value: 300 },
  { id: "t-s1",  deck: "treasure", type: "oneshot", name: "Magic Missile",                        bonus: 5, value: 300, effect: "Use in combat for +5." },
  { id: "t-s2",  deck: "treasure", type: "oneshot", name: "Potion of Studliness",                 bonus: 2, value: 200, effect: "Use in combat for +2." },
  { id: "t-s3",  deck: "treasure", type: "oneshot", name: "Potion of Halitosis",                  bonus: 2, value: 100, effect: "Use in combat for +2." },
  { id: "t-s4",  deck: "treasure", type: "oneshot", name: "Freeze Potion",                        bonus: 2, value: 200, effect: "Use in combat for +2." },
  { id: "t-s5",  deck: "treasure", type: "oneshot", name: "Loaded Die",                           bonus: 1, value: 300, effect: "Use in combat for +1." },
  { id: "t-s6",  deck: "treasure", type: "oneshot", name: "Holy Ammo",                            bonus: 3, value: 300, effect: "Use in combat for +3." },
  { id: "t-s7",  deck: "treasure", type: "oneshot", name: "Elixir of Stupidity",                  bonus: 3, value: 200, effect: "Use in combat for +3." },
  { id: "t-s8",  deck: "treasure", type: "oneshot", name: "Boiling Water",                        bonus: 3, value: 100, effect: "Use in combat for +3." },
  { id: "t-s9",  deck: "treasure", type: "oneshot", name: "Flask of Glue",                        bonus: 2, value: 200, effect: "Use in combat for +2." },
  { id: "t-s10", deck: "treasure", type: "oneshot", name: "Deus Ex Machina",                      bonus: 5, value: 500, effect: "Use in combat for +5." },
  { id: "t-s11", deck: "treasure", type: "oneshot", name: "Pretty Balloons",                      bonus: 1, value: 100, effect: "Use in combat for +1." },
  { id: "t-s12", deck: "treasure", type: "oneshot", name: "Instant Illness",                      bonus: 2, value: 100, effect: "Use in combat for +2." },
  { id: "t-s13", deck: "treasure", type: "oneshot", name: "Wand of Inappropriate Transformation", bonus: 3, value: 200, effect: "Use in combat for +3." },
  { id: "t-s14", deck: "treasure", type: "oneshot", name: "Nasty Tasting Sports Drink",           bonus: 2, value: 200, effect: "Use in combat for +2." },
  { id: "t-s15", deck: "treasure", type: "oneshot", name: "Portable Hole",                        bonus: 4, value: 300, effect: "Use in combat for +4." },
  { id: "t-s16", deck: "treasure", type: "oneshot", name: "Acid Potion",                          bonus: 3, value: 200, effect: "Use in combat for +3." },
  { id: "t-s17", deck: "treasure", type: "oneshot", name: "Throwing Boulders Potion",             bonus: 4, value: 300, effect: "Use in combat for +4." },
  { id: "t-s18", deck: "treasure", type: "oneshot", name: "Potion of Comeliness",                 bonus: 2, value: 200, effect: "Use in combat for +2." },
  { id: "t-s19", deck: "treasure", type: "oneshot", name: "Flaming Poison Potion",                bonus: 3, value: 300, effect: "Use in combat for +3." },
  { id: "t-s20", deck: "treasure", type: "oneshot", name: "Yuppie Water",                         bonus: 1, value: 100, effect: "Use in combat for +1." },
  { id: "t-lv1",  deck: "treasure", type: "levelup", name: "Go Up a Level", effect: "Gain 1 level. Cannot reach Level 10 this way." },
  { id: "t-lv2",  deck: "treasure", type: "levelup", name: "Go Up a Level", effect: "Gain 1 level. Cannot reach Level 10 this way." },
  { id: "t-lv3",  deck: "treasure", type: "levelup", name: "Go Up a Level", effect: "Gain 1 level. Cannot reach Level 10 this way." },
  { id: "t-lv4",  deck: "treasure", type: "levelup", name: "Go Up a Level", effect: "Gain 1 level. Cannot reach Level 10 this way." },
  { id: "t-lv5",  deck: "treasure", type: "levelup", name: "Go Up a Level", effect: "Gain 1 level. Cannot reach Level 10 this way." },
  { id: "t-lv6",  deck: "treasure", type: "levelup", name: "Go Up a Level", effect: "Gain 1 level. Cannot reach Level 10 this way." },
  { id: "t-lv7",  deck: "treasure", type: "levelup", name: "Go Up a Level", effect: "Gain 1 level. Cannot reach Level 10 this way." },
  { id: "t-lv8",  deck: "treasure", type: "levelup", name: "Go Up a Level", effect: "Gain 1 level. Cannot reach Level 10 this way." },
  { id: "t-lv9",  deck: "treasure", type: "levelup", name: "Go Up a Level", effect: "Gain 1 level. Cannot reach Level 10 this way." },
  { id: "t-lv10", deck: "treasure", type: "levelup", name: "Go Up a Level", effect: "Gain 1 level. Cannot reach Level 10 this way." },
  { id: "t-lv11", deck: "treasure", type: "levelup", name: "Go Up a Level", effect: "Gain 1 level. Cannot reach Level 10 this way." },
  { id: "t-lv12", deck: "treasure", type: "levelup", name: "Go Up a Level", effect: "Gain 1 level. Cannot reach Level 10 this way." },
  { id: "t-lv13", deck: "treasure", type: "levelup", name: "Go Up a Level", effect: "Gain 1 level. Cannot reach Level 10 this way." },
  { id: "t-lv14", deck: "treasure", type: "levelup", name: "Go Up a Level", effect: "Gain 1 level. Cannot reach Level 10 this way." },
];
 
/** Every card definition, used by the sprite gallery. */
export const ALL_CARDS = [...doorCards, ...treasureCards];

function shuffle(cards) {
  const copy = cards.map((card, index) => ({
    ...card,
    instanceId: `${card.id}-${Date.now()}-${index}-${Math.random()}`,
  }));
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
 
// ─── PLAYERS & DECKS ──────────────────────────────────────────────────────────
export function makePlayer(id, name, isMe = false, isBot = false) {
  return {
    id, name, isMe, isBot,
    level: 1,
    race: null,
    classCard: null,
    hand: [],
    inPlay: [],
    equipped: emptyEquipment(),
    dead: false,
    eliminated: false,
  };
}

function emptyEquipment() {
  return { headgear: null, armor: null, footgear: null, hand1: null, hand2: null, other: [] };
}

function draw(deck, discard = []) {
  if (deck.length > 0) return { card: deck[0], deck: deck.slice(1), discard };
  if (discard.length > 0) {
    const reshuffled = shuffle(discard);
    return { card: reshuffled[0], deck: reshuffled.slice(1), discard: [] };
  }
  return { card: null, deck: [], discard: [] };
}

// Draws `count` cards from each deck (reshuffling discards when needed).
function drawStartingCards(game, count = 4) {
  let { doorDeck, doorDiscard, treasureDeck, treasureDiscard } = game;
  const cards = [];
  for (let i = 0; i < count; i++) {
    const d = draw(doorDeck, doorDiscard); doorDeck = d.deck; doorDiscard = d.discard; if (d.card) cards.push(d.card);
    const t = draw(treasureDeck, treasureDiscard); treasureDeck = t.deck; treasureDiscard = t.discard; if (t.card) cards.push(t.card);
  }
  return { game: { ...game, doorDeck, doorDiscard, treasureDeck, treasureDiscard }, cards };
}

function dealStartingHands(game) {
  let next = game;
  for (const player of game.players) {
    const dealt = drawStartingCards(next);
    next = updatePlayer(dealt.game, player.id, p => ({ ...p, hand: dealt.cards }));
  }
  return next;
}

function baseGame(mode, players) {
  return {
    mode,
    players,
    setupRolls: {},     // first roll per player (for display)
    orderRolls: {},     // playerId -> [first roll, tie-break roll, ...]
    tieBreakGroups: [],
    turnOrder: [],
    activePlayerId: null,
    phase: PHASES.ROLL_FOR_ORDER,
    doorDeck: shuffle(doorCards), treasureDeck: shuffle(treasureCards),
    doorDiscard: [], treasureDiscard: [],
    tableCards: [], combat: null, winner: null, lootBody: null,
    log: [],
    lastDoorWasMonster: false,
    pendingEquip: null,
  };
}

export function createBotGame(botCount = 3) {
  const names = ["Bot 1", "Bot 2", "Bot 3", "Bot 4", "Bot 5"];
  const players = [makePlayer("p1", "You", true)];
  for (let i = 0; i < botCount; i++) players.push(makePlayer(`bot${i + 1}`, names[i], false, true));

  let game = dealStartingHands(baseGame("bots", players));
  // Bots roll right away; humans roll with playerRollForOrder.
  for (const p of game.players.filter(pl => pl.isBot)) {
    const roll = rollDie();
    game = { ...game, setupRolls: { ...game.setupRolls, [p.id]: roll }, orderRolls: { ...game.orderRolls, [p.id]: [roll] } };
  }
  return {
    ...game,
    log: [
      "Click 'Roll For Turn Order' to roll the die!",
      "Game started! Each player draws 4 Door + 4 Treasure cards.",
    ],
  };
}

// Online game: seats = [{ id, name }], all human. Everyone rolls for order.
export function createOnlineGame(seats) {
  const players = seats.map(s => makePlayer(s.id, s.name));
  const game = dealStartingHands(baseGame("online", players));
  return {
    ...game,
    log: [
      "Everyone: click 'Roll For Turn Order'!",
      "Game started! Each player draws 4 Door + 4 Treasure cards.",
    ],
  };
}

export function createLocalGame() {
  const game = dealStartingHands(baseGame("local", [makePlayer("p1", "You", true)]));
  return {
    ...game,
    setupRolls: { p1: 1 }, orderRolls: { p1: [1] },
    turnOrder: [{ playerId: "p1", name: "You", roll: 1, tieBreaks: [] }],
    activePlayerId: "p1", phase: PHASES.KICK_OPEN_DOOR,
    log: ["Solo game started! Equip items before kicking the door."],
  };
}

// ─── SMALL HELPERS ────────────────────────────────────────────────────────────
function getPlayer(game, playerId) {
  return game.players.find(p => p.id === playerId);
}

function updatePlayer(game, playerId, updater) {
  return { ...game, players: game.players.map(p => p.id === playerId ? updater(p) : p) };
}

function addLog(game, ...lines) {
  return { ...game, log: [...lines, ...game.log] };
}

export function isInCombat(game) {
  return game.phase === PHASES.COMBAT || game.phase === PHASES.RUN_AWAY;
}

// Returns an error message if `playerId` may not take a turn action right now.
function turnError(game, playerId) {
  if (game.winner) return "The game is over.";
  if (!getPlayer(game, playerId)) return "Unknown player.";
  if (game.phase === PHASES.ROLL_FOR_ORDER) return "Roll for turn order first.";
  if (game.phase === PHASES.LOOT_BODY) return "Wait until the body has been looted.";
  if (game.activePlayerId !== playerId) return "It's not your turn.";
  return null;
}

function removeFromHand(game, playerId, instanceId) {
  return updatePlayer(game, playerId, p => ({ ...p, hand: p.hand.filter(c => c.instanceId !== instanceId) }));
}

function discardPile(game, cards) {
  const list = cards.filter(Boolean);
  return {
    ...game,
    doorDiscard: [...list.filter(c => c.deck === "door"), ...game.doorDiscard],
    treasureDiscard: [...list.filter(c => c.deck === "treasure"), ...game.treasureDiscard],
  };
}

// ─── ROLL FOR ORDER ───────────────────────────────────────────────────────────
// Each player's order key is [first roll, tie-break roll, ...]. Ties are only
// broken among the tied players; the first roll always keeps its priority.
function compareKeys(a = [], b = []) {
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const diff = (b[i] ?? 0) - (a[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

function nameOf(game, playerId) {
  return getPlayer(game, playerId)?.name ?? playerId;
}

export function playerRollForOrder(game, playerId) {
  if (game.phase !== PHASES.ROLL_FOR_ORDER) return game;
  if (!getPlayer(game, playerId)) return game;
  if (game.tieBreakGroups.length) return addLog(game, "Tied players must re-roll the tie-break first.");
  if (game.orderRolls[playerId]) return addLog(game, `${nameOf(game, playerId)} already rolled.`);

  const roll = rollDie();
  const next = addLog({
    ...game,
    setupRolls: { ...game.setupRolls, [playerId]: roll },
    orderRolls: { ...game.orderRolls, [playerId]: [roll] },
  }, `${nameOf(game, playerId)} rolled ${roll}!`);

  const waiting = next.players.filter(p => !next.orderRolls[p.id]);
  if (waiting.length) return addLog(next, `Waiting for ${waiting.map(p => p.name).join(", ")} to roll.`);
  return resolveOrderRolls(next);
}

function findTieGroups(game) {
  const groups = {};
  for (const p of game.players) {
    const key = JSON.stringify(game.orderRolls[p.id] || []);
    (groups[key] ||= []).push(p.id);
  }
  return Object.values(groups).filter(g => g.length > 1);
}

function resolveOrderRolls(game) {
  const tieGroups = findTieGroups(game);
  if (tieGroups.length) {
    const desc = tieGroups.map(g => g.map(pid => nameOf(game, pid)).join(" & ")).join("; ");
    return addLog({ ...game, tieBreakGroups: tieGroups }, `Tie between ${desc}! Tied players re-roll.`);
  }
  return finalizeOrder(game);
}

// Any participant can trigger the re-roll; only the tied players roll again.
export function resolveTieBreak(game, playerId) {
  if (game.phase !== PHASES.ROLL_FOR_ORDER || !game.tieBreakGroups.length) return game;
  if (!getPlayer(game, playerId)) return game;
  const orderRolls = { ...game.orderRolls };
  const messages = [];
  for (const group of game.tieBreakGroups) {
    const rolls = group.map(pid => {
      const r = rollDie();
      orderRolls[pid] = [...(orderRolls[pid] || []), r];
      return `${nameOf(game, pid)} rolled ${r}`;
    });
    messages.push(`Tie-break: ${rolls.join(", ")}`);
  }
  return resolveOrderRolls(addLog({ ...game, orderRolls, tieBreakGroups: [] }, messages.join(" | ")));
}

function finalizeOrder(game) {
  const sorted = [...game.players]
    .sort((a, b) => compareKeys(game.orderRolls[a.id], game.orderRolls[b.id]))
    .map(p => {
      const [roll, ...tieBreaks] = game.orderRolls[p.id] || [0];
      return { playerId: p.id, name: p.name, roll, tieBreaks };
    });
  const orderStr = sorted.map((e, i) => `${i + 1}. ${e.name}`).join(", ");
  return addLog({
    ...game,
    tieBreakGroups: [],
    turnOrder: sorted,
    activePlayerId: sorted[0].playerId,
    phase: PHASES.KICK_OPEN_DOOR,
  }, `Turn order: ${orderStr}. ${sorted[0].name} goes first!`);
}

// ─── COMBAT STRENGTH ──────────────────────────────────────────────────────────
export function getCombatBonus(player) {
  const cards = [
    player.equipped.headgear, player.equipped.armor, player.equipped.footgear,
    player.equipped.hand1, player.equipped.hand2, ...(player.equipped.other || []),
  ];
  return cards.reduce((sum, card) => sum + (card?.bonus || 0), 0);
}

export function getCombatStrength(player) {
  return player.level + getCombatBonus(player);
}

export function getCombatTotals(game) {
  if (!game.combat) return null;
  const player = getPlayer(game, game.activePlayerId);
  const oneShotBonus = game.combat.oneShots.reduce((sum, c) => sum + (c.bonus || 0), 0);
  return {
    player: getCombatStrength(player) + oneShotBonus + (game.combat.extraBonus || 0),
    monster: game.combat.monster.level,
    oneShotBonus,
  };
}

// ─── TURN ADVANCE (the only place the active player changes) ─────────────────
function advanceTurn(game, message = null) {
  const order = game.turnOrder;
  const idx = order.findIndex(t => t.playerId === game.activePlayerId);
  let nextEntry = null;
  for (let step = 1; step <= order.length; step++) {
    const entry = order[(idx + step) % order.length];
    const p = getPlayer(game, entry.playerId);
    if (p && !p.eliminated) { nextEntry = entry; break; }
  }
  if (!nextEntry) return game;

  let next = {
    ...game,
    activePlayerId: nextEntry.playerId,
    phase: PHASES.KICK_OPEN_DOOR,
    combat: null,
    lootBody: null,
    pendingEquip: null,
    lastDoorWasMonster: false,
  };
  if (message) next = addLog(next, message);
  if (getPlayer(next, nextEntry.playerId)?.dead) next = respawn(next, nextEntry.playerId);
  const whose = getPlayer(next, nextEntry.playerId)?.isMe ? "Your" : `${nextEntry.name}'s`;
  return addLog(next, `${whose} turn — equip items before kicking the door!`);
}

// A dead player comes back at Level 1 at the start of their next turn with a
// fresh 4 Door + 4 Treasure hand, like starting the game over.
function respawn(game, playerId) {
  const dealt = drawStartingCards(game);
  const next = updatePlayer(dealt.game, playerId, p => ({
    ...p, dead: false, level: 1, hand: dealt.cards,
  }));
  return addLog(next, `✨ ${nameOf(game, playerId)} returns at Level 1 and draws 4 Door + 4 Treasure cards.`);
}

// ─── EQUIPMENT LOSS ───────────────────────────────────────────────────────────
const SLOT_KEYS = ["headgear", "armor", "footgear", "hand1", "hand2"];

// Removes one carried item (slot or "other") and puts it in the treasure discard.
function discardCarriedItem(game, playerId, instanceId) {
  const player = getPlayer(game, playerId);
  if (!player || !instanceId) return { game, card: null };
  const eq = { ...player.equipped, other: [...(player.equipped.other || [])] };
  let card = null;
  for (const slot of SLOT_KEYS) {
    if (eq[slot]?.instanceId === instanceId) { card = eq[slot]; eq[slot] = null; }
  }
  const otherHit = eq.other.find(c => c.instanceId === instanceId);
  if (otherHit) { card = otherHit; eq.other = eq.other.filter(c => c.instanceId !== instanceId); }
  card ||= player.inPlay.find(c => c.instanceId === instanceId) || null;
  if (!card) return { game, card: null };

  const next = updatePlayer(game, playerId, p => ({
    ...p, equipped: eq, inPlay: p.inPlay.filter(c => c.instanceId !== instanceId),
  }));
  return { game: discardPile(next, [card]), card };
}

function loseSlots(game, playerId, slots) {
  let next = game;
  const lost = [];
  for (const slot of slots) {
    const card = getPlayer(next, playerId)?.equipped[slot];
    if (!card) continue;
    const res = discardCarriedItem(next, playerId, card.instanceId);
    next = res.game;
    if (res.card) lost.push(res.card);
  }
  return { game: next, lost };
}

// Loses the best equipped hand weapon, whichever hand it is in.
function loseOneWeapon(game, playerId) {
  const p = getPlayer(game, playerId);
  const weapons = [p.equipped.hand1, p.equipped.hand2].filter(Boolean);
  if (!weapons.length) return { game, lost: [] };
  const best = weapons.reduce((a, b) => ((b.bonus || 0) > (a.bonus || 0) ? b : a));
  const res = discardCarriedItem(game, playerId, best.instanceId);
  return { game: res.game, lost: res.card ? [res.card] : [] };
}

function loseBigItem(game, playerId) {
  const p = getPlayer(game, playerId);
  const carried = [...SLOT_KEYS.map(s => p.equipped[s]), ...(p.equipped.other || [])].filter(Boolean);
  const big = carried.find(c => c.big);
  if (!big) return { game, lost: [] };
  const res = discardCarriedItem(game, playerId, big.instanceId);
  return { game: res.game, lost: res.card ? [res.card] : [] };
}

function loseDoorCard(game, playerId, field) {
  const card = getPlayer(game, playerId)?.[field];
  if (!card) return { game, lost: [] };
  const next = updatePlayer(game, playerId, p => ({
    ...p, [field]: null, inPlay: p.inPlay.filter(c => c.instanceId !== card.instanceId),
  }));
  return { game: discardPile(next, [card]), lost: [card] };
}

function loseLevels(game, playerId, n) {
  return updatePlayer(game, playerId, p => ({ ...p, level: Math.max(1, p.level - n) }));
}

function loseRandomHandCards(game, playerId, n) {
  const hand = [...(getPlayer(game, playerId)?.hand || [])];
  const lost = [];
  for (let i = 0; i < n && hand.length; i++) {
    lost.push(hand.splice(Math.floor(Math.random() * hand.length), 1)[0]);
  }
  const next = updatePlayer(game, playerId, p => ({ ...p, hand }));
  return { game: discardPile(next, lost), lost };
}

function lostSuffix(lost) {
  return lost.length ? ` (lost ${lost.map(c => c.name).join(", ")})` : " (nothing to lose)";
}

// ─── CURSES ───────────────────────────────────────────────────────────────────
function applyCurse(game, card, targetPlayerId) {
  const name = card.name;
  let next = game;
  let detail = "";

  if (name.includes("Lose 2 Level")) next = loseLevels(next, targetPlayerId, 2);
  else if (name.includes("Headgear")) { const r = loseSlots(next, targetPlayerId, ["headgear"]); next = r.game; detail = lostSuffix(r.lost); }
  else if (name.includes("Footgear")) { const r = loseSlots(next, targetPlayerId, ["footgear"]); next = r.game; detail = lostSuffix(r.lost); }
  else if (name.includes("Lose Your Armor")) { const r = loseSlots(next, targetPlayerId, ["armor"]); next = r.game; detail = lostSuffix(r.lost); }
  else if (name.includes("Lose a Weapon") || name.includes("Sword Geek")) { const r = loseOneWeapon(next, targetPlayerId); next = r.game; detail = lostSuffix(r.lost); }
  else if (name.includes("Lose Your Race")) { const r = loseDoorCard(next, targetPlayerId, "race"); next = r.game; detail = lostSuffix(r.lost); }
  else if (name.includes("Lose Your Class") || name.includes("Change Class")) { const r = loseDoorCard(next, targetPlayerId, "classCard"); next = r.game; detail = lostSuffix(r.lost); }
  else if (name.includes("Big Item")) {
    const r = loseBigItem(next, targetPlayerId);
    next = r.lost.length ? r.game : loseLevels(next, targetPlayerId, 1);
    detail = r.lost.length ? lostSuffix(r.lost) : " (no Big item, lost a level instead)";
  } else next = loseLevels(next, targetPlayerId, 1);

  next = discardPile(next, [card]);
  return { game: { ...next, tableCards: next.tableCards.filter(c => c.instanceId !== card.instanceId) }, detail };
}

// ─── BAD STUFF ────────────────────────────────────────────────────────────────
function applyBadStuff(game, playerId, monster) {
  const bs = (monster.badStuff || "").toLowerCase();
  let next = game;
  const lost = [];
  const take = (res) => { next = res.game; lost.push(...res.lost); };

  const levelMatch = bs.match(/lose (\d+) level/);
  if (levelMatch) next = loseLevels(next, playerId, Number(levelMatch[1]));
  if (bs.includes("footgear")) take(loseSlots(next, playerId, ["footgear"]));
  if (bs.includes("headgear")) take(loseSlots(next, playerId, ["headgear"]));
  if (bs.includes("armor")) take(loseSlots(next, playerId, ["armor"]));
  if (bs.includes("hand weapons")) take(loseSlots(next, playerId, ["hand1", "hand2"]));
  else if (bs.includes("hand weapon")) take(loseOneWeapon(next, playerId));
  if (bs.includes("class card")) take(loseDoorCard(next, playerId, "classCard"));
  if (bs.includes("race card")) take(loseDoorCard(next, playerId, "race"));
  const handMatch = bs.match(/lose (\d+) cards from your hand/);
  if (handMatch) take(loseRandomHandCards(next, playerId, Number(handMatch[1])));
  return { game: next, lost };
}

// ─── DEATH & LOOT THE BODY ────────────────────────────────────────────────────
// Dying: everything you carry (hand, equipment, class, race) is laid out for the
// others to loot, highest level first, one card each. You drop to Level 1 and
// return at the start of your next turn.
function killPlayer(game, playerId) {
  const p = getPlayer(game, playerId);
  const seen = new Set();
  const cards = [
    ...p.hand, ...p.inPlay,
    ...SLOT_KEYS.map(s => p.equipped[s]), ...(p.equipped.other || []),
    p.classCard, p.race,
  ].filter(c => c && !seen.has(c.instanceId) && seen.add(c.instanceId));

  let next = updatePlayer(game, playerId, pl => ({
    ...pl, dead: true, level: 1, hand: [], inPlay: [],
    equipped: emptyEquipment(), classCard: null, race: null,
  }));

  const tieRoll = Object.fromEntries(next.players.map(pl => [pl.id, Math.random()]));
  const lootOrder = next.players
    .filter(pl => pl.id !== playerId && !pl.dead && !pl.eliminated)
    .sort((a, b) => (b.level - a.level) || (tieRoll[b.id] - tieRoll[a.id]))
    .map(pl => pl.id);

  next = {
    ...next,
    phase: PHASES.LOOT_BODY,
    combat: null,
    lastDoorWasMonster: false,
    lootBody: { deadPlayerId: playerId, cards, lootOrder, lootIndex: 0 },
  };
  if (!cards.length || !lootOrder.length) return finishLooting(next);
  return autoLootBots(next);
}

export function currentLooterId(game) {
  if (game.phase !== PHASES.LOOT_BODY || !game.lootBody) return null;
  return game.lootBody.lootOrder[game.lootBody.lootIndex] ?? null;
}

export function lootBodyTake(game, playerId, cardInstanceId) {
  if (currentLooterId(game) !== playerId) return game;
  const { cards, lootIndex, lootOrder } = game.lootBody;
  const card = cards.find(c => c.instanceId === cardInstanceId);
  if (!card) return game;

  let next = updatePlayer(game, playerId, p => ({ ...p, hand: [card, ...p.hand] }));
  const remaining = cards.filter(c => c.instanceId !== cardInstanceId);
  next = addLog(
    { ...next, lootBody: { ...game.lootBody, cards: remaining, lootIndex: lootIndex + 1 } },
    `${nameOf(game, playerId)} looted ${card.name} from ${nameOf(game, game.lootBody.deadPlayerId)}'s body.`,
  );
  if (!remaining.length || lootIndex + 1 >= lootOrder.length) return finishLooting(next);
  return autoLootBots(next);
}

// Bots take the strongest card available when it's their pick.
export function autoLootBots(game) {
  let next = game;
  while (next.phase === PHASES.LOOT_BODY) {
    const looter = getPlayer(next, currentLooterId(next));
    if (!looter?.isBot) break;
    const best = [...next.lootBody.cards].sort((a, b) =>
      ((b.bonus || 0) - (a.bonus || 0)) || ((b.value || 0) - (a.value || 0)))[0];
    next = lootBodyTake(next, looter.id, best.instanceId);
  }
  return next;
}

function finishLooting(game) {
  const leftovers = game.lootBody?.cards || [];
  const next = discardPile({ ...game, lootBody: null }, leftovers);
  return advanceTurn(next, `Body looted${leftovers.length ? `; ${leftovers.length} leftover card(s) discarded` : ""}.`);
}

// ─── KICK OPEN THE DOOR ──────────────────────────────────────────────────────
export function kickOpenDoor(game, playerId) {
  const err = turnError(game, playerId);
  if (err) return addLog(game, err);
  if (game.phase !== PHASES.KICK_OPEN_DOOR) return game;
  const pulled = draw(game.doorDeck, game.doorDiscard);
  const card = pulled.card;
  if (!card) return addLog(game, "The door deck is empty!");

  let next = { ...game, doorDeck: pulled.deck, doorDiscard: pulled.discard, tableCards: [card, ...game.tableCards] };

  if (card.type === "monster") {
    return addLog({
      ...next,
      phase: PHASES.COMBAT,
      lastDoorWasMonster: true,
      combat: { monster: card, oneShots: [], extraBonus: 0 },
    }, `FACE UP — ${card.name} (Lv ${card.level}) attacks! Win for ${card.treasures} Treasure${card.treasures !== 1 ? "s" : ""}.`);
  }
  if (card.type === "curse") {
    const res = applyCurse(next, card, playerId);
    return addLog({ ...res.game, phase: PHASES.LOOK_OR_LOOT, lastDoorWasMonster: false },
      `FACE UP — ${card.name}! ${card.effect}${res.detail}`);
  }
  next = updatePlayer(next, playerId, p => ({ ...p, hand: [card, ...p.hand] }));
  return addLog({
    ...next, phase: PHASES.LOOK_OR_LOOT, lastDoorWasMonster: false,
    tableCards: next.tableCards.filter(c => c.instanceId !== card.instanceId),
  }, `FACE UP — ${card.name} drawn and added to ${nameOf(game, playerId)}'s hand.`);
}

export function lootRoom(game, playerId) {
  if (turnError(game, playerId)) return game;
  if (game.phase !== PHASES.LOOK_OR_LOOT || game.lastDoorWasMonster) return game;
  const pulled = draw(game.doorDeck, game.doorDiscard);
  if (!pulled.card) return game;
  let next = { ...game, doorDeck: pulled.deck, doorDiscard: pulled.discard };
  next = updatePlayer(next, playerId, p => ({ ...p, hand: [pulled.card, ...p.hand] }));
  return addLog({ ...next, phase: PHASES.CHARITY }, "Looted the room — 1 face-down Door card to hand.");
}

export function lookForTrouble(game, playerId, cardInstanceId) {
  if (turnError(game, playerId)) return game;
  if (game.phase !== PHASES.LOOK_OR_LOOT || game.lastDoorWasMonster) return game;
  const monster = getPlayer(game, playerId)?.hand.find(c => c.instanceId === cardInstanceId && c.type === "monster");
  if (!monster) return addLog(game, "Select a monster from your hand first.");
  const next = removeFromHand(game, playerId, monster.instanceId);
  return addLog({
    ...next, phase: PHASES.COMBAT, lastDoorWasMonster: true,
    combat: { monster, oneShots: [], extraBonus: 0 },
    tableCards: [monster, ...next.tableCards],
  }, `${nameOf(game, playerId)} went looking for trouble: ${monster.name}! Lv ${monster.level} — ${monster.treasures} Treasure${monster.treasures !== 1 ? "s" : ""}.`);
}

// ─── PLAY A CARD ──────────────────────────────────────────────────────────────
// Curses can be played by anyone on anyone, except by the player who is
// currently fighting. Everything else needs it to be the player's turn.
export function playCard(game, playerId, cardInstanceId, targetPlayerId = null) {
  const me = getPlayer(game, playerId);
  if (!me) return game;
  const card = me.hand.find(c => c.instanceId === cardInstanceId);
  if (!card) return game;

  if (card.type === "curse") {
    if (game.winner) return addLog(game, "The game is over.");
    if (game.phase === PHASES.ROLL_FOR_ORDER || game.phase === PHASES.LOOT_BODY) return addLog(game, "Curses can't be played right now.");
    if (isInCombat(game) && game.activePlayerId === playerId) return addLog(game, "You can't play curses while you're in active combat!");
    const target = targetPlayerId || game.activePlayerId;
    const targetPlayer = getPlayer(game, target);
    if (!targetPlayer || targetPlayer.dead) return addLog(game, "That player can't be cursed right now.");
    const res = applyCurse(removeFromHand(game, playerId, card.instanceId), card, target);
    return addLog(res.game, `${me.name} played ${card.name} on ${targetPlayer.name}! ${card.effect}${res.detail}`);
  }

  const err = turnError(game, playerId);
  if (err) return addLog(game, err);
  const combat = isInCombat(game);

  if (card.type === "class" || card.type === "race") {
    if (combat) return addLog(game, `Can't change ${card.type} during combat.`);
    const field = card.type === "class" ? "classCard" : "race";
    const old = me[field];
    const next = updatePlayer(discardPile(game, [old]), playerId, p => ({
      ...p, [field]: card,
      hand: p.hand.filter(c => c.instanceId !== card.instanceId),
      inPlay: [card, ...p.inPlay.filter(c => c.instanceId !== old?.instanceId)],
    }));
    return addLog(next, `${me.name} is now ${card.type === "class" ? "a " : ""}${card.name}!${old ? ` (${old.name} discarded)` : ""}`);
  }
  if (card.type === "levelup") {
    if (combat) return addLog(game, "Can't use Go Up a Level during combat.");
    if (me.level >= 9) return addLog(game, "Level 10 can only be reached by defeating a monster.");
    const next = updatePlayer(discardPile(game, [card]), playerId, p => ({
      ...p, level: Math.min(9, p.level + 1), hand: p.hand.filter(c => c.instanceId !== card.instanceId),
    }));
    return addLog(next, `${me.name} used Go Up a Level — +1 level (max 9 this way).`);
  }
  if (card.type === "item") {
    if (combat) return addLog(game, "Can't equip items during combat!");
    return equipItem(game, playerId, card);
  }
  if (card.type === "oneshot") {
    if (game.phase !== PHASES.COMBAT) return addLog(game, `${card.name} can only be used during your combat.`);
    const next = discardPile(removeFromHand(game, playerId, card.instanceId), [card]);
    return addLog({ ...next, combat: { ...next.combat, oneShots: [...next.combat.oneShots, card] } },
      `Used ${card.name} in combat for +${card.bonus || 0}!`);
  }
  return addLog(game, `${card.name} cannot be played right now.`);
}

// ─── EQUIP ────────────────────────────────────────────────────────────────────
function copyEquipment(eq) {
  return { ...eq, other: [...(eq.other || [])] };
}

function isTwoHanded(card) {
  return (card?.hands || 1) === 2;
}

function equipItem(game, playerId, card) {
  const me = getPlayer(game, playerId);
  const eq = copyEquipment(me.equipped);
  let conflictSlots = [];

  if (card.slot === "hand") {
    const holdsTwoHander = isTwoHanded(eq.hand1) || isTwoHanded(eq.hand2);
    if (isTwoHanded(card)) {
      if (!eq.hand1 && !eq.hand2) eq.hand1 = card;
      else conflictSlots = ["hand1", "hand2"].filter(s => eq[s]);
    } else if (holdsTwoHander) {
      conflictSlots = ["hand1", "hand2"].filter(s => eq[s]);
    } else if (!eq.hand1) eq.hand1 = card;
    else if (!eq.hand2) eq.hand2 = card;
    else conflictSlots = ["hand1", "hand2"];
  } else if (["armor", "headgear", "footgear"].includes(card.slot)) {
    if (eq[card.slot]) conflictSlots = [card.slot];
    else eq[card.slot] = card;
  } else if (card.slot === "other") {
    eq.other.push(card);
  }

  if (conflictSlots.length) {
    return addLog({ ...game, pendingEquip: { playerId, card, conflictSlots } },
      `Slot${conflictSlots.length > 1 ? "s" : ""} full! Choose which item to replace, or cancel.`);
  }

  return addLog(updatePlayer(game, playerId, p => ({
    ...p, equipped: eq,
    hand: p.hand.filter(c => c.instanceId !== card.instanceId),
    inPlay: [card, ...p.inPlay],
  })), `${me.name} equipped ${card.name} (+${card.bonus || 0}).`);
}

export function confirmEquipReplace(game, playerId, slotToReplace) {
  if (!game.pendingEquip || game.pendingEquip.playerId !== playerId) return game;
  const { card } = game.pendingEquip;

  return addLog(updatePlayer({ ...game, pendingEquip: null }, playerId, p => {
    const eq = copyEquipment(p.equipped);
    const returnToHand = [eq[slotToReplace]];
    if (card.slot === "hand") {
      // A two-hander always sits in hand1 and empties hand2, and a one-hander
      // replacing a two-hander also frees the other hand.
      const otherSlot = slotToReplace === "hand1" ? "hand2" : "hand1";
      if (isTwoHanded(card) || isTwoHanded(eq[otherSlot])) {
        returnToHand.push(eq[otherSlot]);
        eq[otherSlot] = null;
      }
      eq[slotToReplace] = null;
      if (isTwoHanded(card)) { eq.hand1 = card; eq.hand2 = null; }
      else eq[slotToReplace] = card;
    } else {
      eq[slotToReplace] = card;
    }
    const returned = returnToHand.filter(Boolean);
    const returnIds = new Set(returned.map(c => c.instanceId));
    return {
      ...p, equipped: eq,
      hand: [...returned, ...p.hand.filter(c => c.instanceId !== card.instanceId)],
      inPlay: [card, ...p.inPlay.filter(c => !returnIds.has(c.instanceId) && c.instanceId !== card.instanceId)],
    };
  }), `Replaced ${slotToReplace} with ${card.name}.`);
}

export function cancelEquip(game, playerId) {
  if (!game.pendingEquip || game.pendingEquip.playerId !== playerId) return game;
  return addLog({ ...game, pendingEquip: null }, "Equip cancelled.");
}

// ─── DISCARD / CHARITY / SELL ─────────────────────────────────────────────────
export function discardCard(game, playerId, cardInstanceId) {
  const card = getPlayer(game, playerId)?.hand.find(c => c.instanceId === cardInstanceId);
  if (!card) return game;
  return addLog(discardPile(removeFromHand(game, playerId, cardInstanceId), [card]), `Discarded ${card.name}.`);
}

// Excess cards go to the lowest-level other player. If you are the lowest
// level (or tied), you just discard.
export function giveToCharity(game, playerId, cardInstanceId) {
  const me = getPlayer(game, playerId);
  const card = me?.hand.find(c => c.instanceId === cardInstanceId);
  if (!card) return game;

  const others = game.players.filter(p => p.id !== playerId && !p.eliminated && !p.dead);
  if (!others.length) return discardCard(game, playerId, cardInstanceId);
  const lowestLevel = Math.min(...others.map(p => p.level));
  if (me.level <= lowestLevel) {
    return addLog(discardCard(game, playerId, cardInstanceId), "You're the lowest level, so charity cards are discarded.");
  }
  const target = others.find(p => p.level === lowestLevel);
  const next = updatePlayer(removeFromHand(game, playerId, cardInstanceId), target.id, p => ({ ...p, hand: [card, ...p.hand] }));
  return addLog(next, `Gave ${card.name} to ${target.name} (lowest level).`);
}

export function canGiveCharity(game, playerId) {
  const me = getPlayer(game, playerId);
  const others = game.players.filter(p => p.id !== playerId && !p.eliminated && !p.dead);
  return Boolean(me && others.length && me.level > Math.min(...others.map(p => p.level)));
}

// 1,000 gold = 1 level. Cannot reach Level 10 by selling.
export function sellItems(game, playerId, cardInstanceIds) {
  const err = turnError(game, playerId);
  if (err) return addLog(game, err);
  if (isInCombat(game)) return addLog(game, "Can't sell items during combat.");
  const me = getPlayer(game, playerId);

  const soldCards = cardInstanceIds
    .map(id => me.hand.find(c => c.instanceId === id))
    .filter(c => c && c.type === "item");
  if (!soldCards.length) return addLog(game, "No valid items selected to sell.");

  const totalValue = soldCards.reduce((sum, c) => sum + (c.value || 0), 0);
  const levelsGained = Math.min(Math.floor(totalValue / 1000), 9 - me.level);
  if (levelsGained < 1) {
    return addLog(game, me.level >= 9
      ? "Level 10 can only be reached by defeating a monster."
      : `Only ${totalValue} gold — need at least 1,000 gold to sell for a level.`);
  }

  const soldIds = new Set(soldCards.map(c => c.instanceId));
  const next = updatePlayer(discardPile(game, soldCards), playerId, p => ({
    ...p, level: p.level + levelsGained, hand: p.hand.filter(c => !soldIds.has(c.instanceId)),
  }));
  return addLog(next, `Sold ${soldCards.map(c => c.name).join(", ")} for ${totalValue} gold → +${levelsGained} level${levelsGained !== 1 ? "s" : ""}! (Max 9 by selling)`);
}

// ─── COMBAT ───────────────────────────────────────────────────────────────────
function endCombat(game) {
  const monster = game.combat.monster;
  return discardPile({
    ...game, combat: null, lastDoorWasMonster: false,
    tableCards: game.tableCards.filter(c => c.instanceId !== monster.instanceId),
  }, [monster]);
}

export function resolveCombat(game, playerId) {
  if (turnError(game, playerId) || game.phase !== PHASES.COMBAT || !game.combat) return game;
  const totals = getCombatTotals(game);
  const monster = game.combat.monster;
  if (totals.player <= totals.monster) {
    return addLog(game, `Still losing: ${totals.player} vs ${totals.monster}. Must EXCEED monster strength. Use a one-shot or Run Away.`);
  }

  // Killing a monster is the only way to reach Level 10.
  let next = updatePlayer(game, playerId, p => ({ ...p, level: Math.min(10, p.level + 1) }));
  let { treasureDeck, treasureDiscard } = next;
  const rewards = [];
  for (let i = 0; i < (monster.treasures || 1); i++) {
    const pulled = draw(treasureDeck, treasureDiscard);
    treasureDeck = pulled.deck; treasureDiscard = pulled.discard;
    if (pulled.card) rewards.push(pulled.card);
  }
  next = updatePlayer({ ...next, treasureDeck, treasureDiscard }, playerId, p => ({ ...p, hand: [...rewards, ...p.hand] }));
  next = endCombat(next);

  const player = getPlayer(next, playerId);
  if (player.level >= 10) {
    return addLog({ ...next, phase: PHASES.CHARITY, winner: playerId },
      `🏆 ${player.name} defeated ${monster.name} and reached Level 10! ${player.name} wins!`);
  }
  return addLog({ ...next, phase: PHASES.CHARITY },
    `Defeated ${monster.name}! (${totals.player} vs ${totals.monster}) +1 level, +${rewards.length} Treasure${rewards.length !== 1 ? "s" : ""}!`);
}

export function chooseRunAway(game, playerId) {
  if (turnError(game, playerId) || game.phase !== PHASES.COMBAT) return game;
  return addLog({ ...game, phase: PHASES.RUN_AWAY }, `${nameOf(game, playerId)} tries to run away!`);
}

// Roll 5+ to escape.
export function initiateRunAway(game, playerId) {
  if (turnError(game, playerId) || game.phase !== PHASES.RUN_AWAY || !game.combat) return game;
  const monster = game.combat.monster;
  const roll = rollDie();
  const modifier = game.combat.runAwayBonus || 0;
  const effective = roll + modifier;
  const rollText = `🎲 Rolled ${roll}${modifier ? ` (+${modifier}) = ${effective}` : ""}`;

  if (effective >= 5) {
    return addLog({ ...endCombat(game), phase: PHASES.CHARITY }, `${rollText} — ESCAPED from ${monster.name}!`);
  }

  if ((monster.badStuff || "").toLowerCase().includes("you die")) {
    const next = addLog(endCombat(game),
      `💀 ${rollText} — ${nameOf(game, playerId)} was killed by ${monster.name}! Others loot the body (highest level first).`);
    return killPlayer(next, playerId);
  }

  const res = applyBadStuff(game, playerId, monster);
  return addLog({ ...endCombat(res.game), phase: PHASES.CHARITY },
    `${rollText} — FAILED to escape! Bad Stuff: ${monster.badStuff}${res.lost.length ? lostSuffix(res.lost) : ""}`);
}

// ─── END OF TURN ──────────────────────────────────────────────────────────────
export function handLimitFor(player) {
  return player?.race?.name === "Gnome" ? 6 : 5;
}

export function finishCharity(game, playerId) {
  if (turnError(game, playerId) || game.phase !== PHASES.CHARITY) return game;
  const active = getPlayer(game, playerId);
  const limit = handLimitFor(active);
  if (active.hand.length > limit) {
    return addLog(game, `Hand limit is ${limit}! You have ${active.hand.length} cards — discard or give away ${active.hand.length - limit} card(s) before ending your turn.`);
  }
  return advanceTurn(game);
}

// Bots have no AI yet: their turn can be skipped, but never mid-combat or
// while a body is being looted.
export function skipBotTurn(game) {
  const active = getPlayer(game, game.activePlayerId);
  if (!active?.isBot || game.winner) return game;
  if (isInCombat(game) || game.phase === PHASES.LOOT_BODY || game.phase === PHASES.ROLL_FOR_ORDER) {
    return addLog(game, "Can't skip a turn in the middle of combat or looting.");
  }
  return advanceTurn(game, `${active.name}'s bot turn was skipped.`);
}
