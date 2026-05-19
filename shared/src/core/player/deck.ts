// shared/src/core/player/deck.ts
import { Card }    from "../cards/card";
import { shuffle } from "../utils/shuffle";

export interface Deck {
  cards: Card[];
}

export function createDeck(cards: Card[]): Deck {
  return { cards: shuffle([...cards]) };
}

export function drawFromDeck(deck: Deck): { card: Card; deck: Deck } | null {
  if (deck.cards.length === 0) return null;
  const [card, ...rest] = deck.cards;
  return { card, deck: { cards: rest } };
}