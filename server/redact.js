// Build what one player is allowed to see. Other players' hands and the decks are hidden.
const hiddenCard = (card) => ({ instanceId: card.instanceId, deck: card.deck, hidden: true });

export function viewFor(game, viewerId) {
  if (!game) return null;
  return {
    ...game,
    viewerId,
    players: game.players.map(p => p.id === viewerId
      ? { ...p, isMe: true }
      : { ...p, isMe: false, hand: p.hand.map(hiddenCard), handCount: p.hand.length }),
    doorDeck: { count: game.doorDeck.length, length: game.doorDeck.length },
    treasureDeck: { count: game.treasureDeck.length, length: game.treasureDeck.length },
    // Discards are face up in the real game, so they stay visible.
  };
}
