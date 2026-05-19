// shared/src/core/player/graveyard.ts
import { Card } from "../cards/card";

export interface Graveyard {
  cards: Card[];
}

export function createGraveyard(): Graveyard {
  return { cards: [] };
}

export function addToGraveyard(graveyard: Graveyard, card: Card): Graveyard {
  return { cards: [...graveyard.cards, card] };
}