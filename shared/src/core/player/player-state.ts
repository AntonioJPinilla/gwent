// shared/src/core/player/player-state.ts
import { Hand,      createHand      } from "./hand";
import { Deck,      createDeck      } from "./deck";
import { Graveyard, createGraveyard } from "./graveyard";
import { BoardState, createBoardState } from "../board/board-state";
import { LeaderCard } from "../cards/leader-card";
import { Card }       from "../cards/card";
import { Faction }    from "../enums/faction";

export interface PlayerState {
  id:         string;
  name:       string;
  faction:    Faction;
  leader:     LeaderCard;
  hand:       Hand;
  deck:       Deck;
  graveyard:  Graveyard;
  board:      BoardState;
  lives:      number;       // empieza en 2
  passed:     boolean;      // ha pasado en esta ronda
  leaderUsed: boolean;      // habilidad de líder gastada
}

export function createPlayerState(
  id: string,
  name: string,
  faction: Faction,
  leader: LeaderCard,
  deckCards: Card[],
): PlayerState {
  return {
    id,
    name,
    faction,
    leader,
    hand:       createHand(),
    deck:       createDeck(deckCards),
    graveyard:  createGraveyard(),
    board:      createBoardState(),
    lives:      2,
    passed:     false,
    leaderUsed: false,
  };
}