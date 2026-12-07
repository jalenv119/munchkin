// Bridges network actions to the rules engine. The ONLY file that knows engine signatures.
// INTERIM: the engine still finds "the acting player" via isMe. Until actor-first
// signatures land (turn-order thread), we mark the actor as isMe for the call.
import * as E from "../src/engine/gameEngine.js";

export function createGame(seats) {
  const base = E.createBotGame(seats.length - 1);
  const players = base.players.map((p, i) => ({ ...p, id: seats[i].id, name: seats[i].name, isMe: false }));
  return {
    ...base,
    mode: "online",
    players,
    setupRolls: {},
    log: ["Game started! Each player draws 4 Door + 4 Treasure cards.", "Everyone: roll for turn order!"],
  };
}

const asActor = (game, playerId, fn) => {
  const marked = { ...game, players: game.players.map(p => ({ ...p, isMe: p.id === playerId })) };
  const next = fn(marked);
  return { ...next, players: next.players.map(p => ({ ...p, isMe: false })) };
};

const name = (game, id) => game.players.find(p => p.id === id)?.name ?? id;

// Everyone rolls; once all have rolled, highest goes first, ties re-roll among themselves.
// rollHistory[id] = [firstRoll, tieBreak1, ...]; order is by that list, compared left to right.
function rollForOrder(game, playerId) {
  if (game.phase !== E.PHASES.ROLL_FOR_ORDER) return { error: "Not rolling for order now." };
  const waitingOn = game.tieBreakGroups.length ? game.tieBreakGroups.flat() : game.players.map(p => p.id);
  if (!waitingOn.includes(playerId)) return { error: "You don't need to roll." };
  const round = game.pendingRolls ?? {};
  if (round[playerId] != null) return { error: "You already rolled." };

  const roll = E.rollDie();
  const nextRound = { ...round, [playerId]: roll };
  const history = { ...(game.rollHistory ?? {}), [playerId]: [...(game.rollHistory?.[playerId] ?? []), roll] };
  let next = { ...game, pendingRolls: nextRound, rollHistory: history,
    setupRolls: { ...game.setupRolls, [playerId]: history[playerId][0] },
    log: [`${name(game, playerId)} rolled ${roll}.`, ...game.log] };
  if (!waitingOn.every(id => nextRound[id] != null)) return next;

  next = { ...next, pendingRolls: {} };
  const groups = game.tieBreakGroups.length ? game.tieBreakGroups : [waitingOn];
  const ties = [];
  for (const group of groups) {
    const byRoll = {};
    group.forEach(id => { (byRoll[nextRound[id]] ??= []).push(id); });
    Object.values(byRoll).filter(ids => ids.length > 1).forEach(ids => ties.push(ids));
  }
  if (ties.length) {
    return { ...next, tieBreakGroups: ties,
      log: [`Tie between ${ties.flat().map(id => name(game, id)).join(", ")}. Re-roll!`, ...next.log] };
  }
  const cmp = (a, b) => {
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
      const d = (b[i] ?? 0) - (a[i] ?? 0);
      if (d) return d;
    }
    return 0;
  };
  const order = [...game.players].sort((a, b) => cmp(history[a.id], history[b.id]))
    .map(p => ({ playerId: p.id, name: p.name, roll: history[p.id][0] }));
  return { ...next, tieBreakGroups: [], turnOrder: order, activePlayerId: order[0].playerId,
    phase: E.PHASES.KICK_OPEN_DOOR,
    log: [`Turn order: ${order.map(o => o.name).join(" → ")}. ${order[0].name} goes first!`, ...next.log] };
}

const isActive = (game, id) => game.activePlayerId === id;
const activeOnly = (fn) => (game, id, a) =>
  isActive(game, id) ? asActor(game, id, g => fn(g, a)) : { error: "It's not your turn." };
const anyone = (fn) => (game, id, a) => asActor(game, id, g => fn(g, a));

// Action table: what a client may ask for, and who may ask.
const ACTIONS = {
  rollForOrder: (g, id) => rollForOrder(g, id),
  kickOpenDoor: activeOnly(g => E.kickOpenDoor(g)),
  lootRoom: activeOnly(g => E.lootRoom(g)),
  lookForTrouble: activeOnly((g, a) => E.lookForTrouble(g, a.cardInstanceId)),
  playCard: anyone((g, a) => E.useCard(g, a.cardInstanceId, a.targetPlayerId ?? null)),
  confirmEquipReplace: activeOnly((g, a) => E.confirmEquipReplace(g, a.slot)),
  cancelEquip: activeOnly(g => E.cancelEquip(g)),
  discardCard: anyone((g, a) => E.discardCard(g, a.cardInstanceId)),
  giveToCharity: anyone((g, a) => E.giveToCharity(g, a.cardInstanceId)),
  sellItems: activeOnly((g, a) => E.sellItems(g, a.cardInstanceIds ?? [])),
  resolveCombat: activeOnly(g => E.resolveCombat(g)),
  runAway: activeOnly(g => E.initiateRunAway(g)),
  lootBodyNext: (g, id) => g.lootBody?.lootOrder?.[g.lootBody.lootIndex] === id
    ? E.lootBodyNext(g) : { error: "It's not your pick." },
  endTurn: activeOnly(g => E.finishCharity(g)),
};

export const ACTION_TYPES = Object.keys(ACTIONS);

export function dispatch(game, playerId, action) {
  const handler = ACTIONS[action?.type];
  if (!handler) return { error: `Unknown action: ${action?.type}` };
  if (game.winner) return { error: "The game is over." };
  if (game.phase !== E.PHASES.ROLL_FOR_ORDER && game.players.find(p => p.id === playerId)?.eliminated
      && action.type !== "discardCard") return { error: "You're out of the game." };
  return handler(game, playerId, action);
}
