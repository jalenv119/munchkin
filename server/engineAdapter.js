// Bridges network actions to the rules engine. The ONLY server file that knows engine signatures.
// Engine actions take the acting player explicitly and guard phase/turn themselves.
import * as E from "../src/engine/gameEngine.js";

export const createGame = (seats) => E.createOnlineGame(seats);

// Action table: what a client may ask for. Every handler receives the server-verified player id.
const ACTIONS = {
  rollForOrder: (g, id) => E.playerRollForOrder(g, id),
  rerollTieBreak: (g, id) => (g.tieBreakGroups.flat().includes(id) ? E.resolveTieBreak(g, id) : g),
  kickOpenDoor: (g, id) => E.kickOpenDoor(g, id),
  lootRoom: (g, id) => E.lootRoom(g, id),
  lookForTrouble: (g, id, a) => E.lookForTrouble(g, id, a.cardInstanceId),
  playCard: (g, id, a) => E.playCard(g, id, a.cardInstanceId, a.targetPlayerId ?? null),
  confirmEquipReplace: (g, id, a) => E.confirmEquipReplace(g, id, a.slot),
  cancelEquip: (g, id) => E.cancelEquip(g, id),
  discardCard: (g, id, a) => E.discardCard(g, id, a.cardInstanceId),
  giveToCharity: (g, id, a) => E.giveToCharity(g, id, a.cardInstanceId),
  sellItems: (g, id, a) => E.sellItems(g, id, Array.isArray(a.cardInstanceIds) ? a.cardInstanceIds : []),
  resolveCombat: (g, id) => E.resolveCombat(g, id),
  chooseRunAway: (g, id) => E.chooseRunAway(g, id),
  runAway: (g, id) => E.initiateRunAway(g, id),
  lootBodyTake: (g, id, a) => E.lootBodyTake(g, id, a.cardInstanceId),
  endTurn: (g, id) => E.finishCharity(g, id),
};

export const ACTION_TYPES = Object.keys(ACTIONS);

export function dispatch(game, playerId, action) {
  const handler = ACTIONS[action?.type];
  if (!handler) return { error: `Unknown action: ${action?.type}` };
  if (game.winner) return { error: "The game is over." };
  const next = handler(game, playerId, action);
  // Engine returns the same object when an action isn't allowed right now.
  if (next === game) return { error: "You can't do that right now." };
  return next;
}
