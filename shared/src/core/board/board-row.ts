// shared/src/core/board/board-row.ts
import { UnitCard } from "../cards/unit-card";
import { HeroCard }  from "../cards/hero-card";
import { Row }       from "../enums/row";

export type RowCard = UnitCard | HeroCard;

export interface BoardRow {
  row:          Row;
  cards:        RowCard[];
  horn:         boolean;  // Commander's Horn activo en esta fila
  weathered:    boolean;  // clima activo que penaliza esta fila
}

export function createBoardRow(row: Row): BoardRow {
  return { row, cards: [], horn: false, weathered: false };
}