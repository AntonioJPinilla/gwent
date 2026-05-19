// shared/src/core/board/board-state.ts
import { BoardRow, createBoardRow } from "./board-row";
import { WeatherState, createWeatherState } from "./weather-state";
import { ScoreState,  createScoreState  } from "./score-state";
import { Row } from "../enums/row";

export interface BoardState {
  closeCombat:  BoardRow;
  rangedCombat: BoardRow;
  siegeCombat:  BoardRow;
  weather:      WeatherState;
  score:        ScoreState;
}

export function createBoardState(): BoardState {
  return {
    closeCombat:  createBoardRow(Row.CloseCombat),
    rangedCombat: createBoardRow(Row.RangedCombat),
    siegeCombat:  createBoardRow(Row.SiegeCombat),
    weather:      createWeatherState(),
    score:        createScoreState(),
  };
}