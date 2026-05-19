// shared/src/core/player/hand.ts
import { Card } from "../cards/card";

export interface Hand {
  cards: Card[];
}

export function createHand(cards: Card[] = []): Hand {
  return { cards: [...cards] };
}