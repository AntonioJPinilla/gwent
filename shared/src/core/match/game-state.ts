// shared/src/core/match/game-state.ts
import { PlayerState, createPlayerState } from "../player/player-state";
import { RoundState,  createRoundState  } from "./round-state";
import { TurnState,   createTurnState   } from "./turn-state";
import { Phase }      from "../enums/phase";
import { LeaderCard } from "../cards/leader-card";
import { Card }       from "../cards/card";
import { Faction }    from "../enums/faction";

export interface GameState {
  id:          string;
  phase:       Phase;
  players:     [PlayerState, PlayerState];
  rounds:      RoundState[];
  currentRound: RoundState;
  turn:        TurnState;
  createdAt:   number;
}

export function createGameState(
  gameId: string,
  p1: { id: string; name: string; faction: Faction; leader: LeaderCard; deck: Card[] },
  p2: { id: string; name: string; faction: Faction; leader: LeaderCard; deck: Card[] },
  firstPlayerId: string,
): GameState {
  const firstRound = createRoundState(1);
  return {
    id:           gameId,
    phase:        Phase.Mulligan,
    players: [
      createPlayerState(p1.id, p1.name, p1.faction, p1.leader, p1.deck),
      createPlayerState(p2.id, p2.name, p2.faction, p2.leader, p2.deck),
    ],
    rounds:       [],
    currentRound: firstRound,
    turn:         createTurnState(firstPlayerId),
    createdAt:    Date.now(),
  };
}