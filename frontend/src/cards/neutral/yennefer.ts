// frontend/src/cards/neutral/yennefer.ts
import type { HeroCard } from "@gwent/shared";
import { Faction, Row } from "@gwent/shared";
import { generateId } from "@gwent/shared";

export function createYennefer(): HeroCard {
  return {
    id:          generateId("card"),
    name:        "Yennefer of Vengerberg",
    type:        "HERO",
    faction:     Faction.Neutral,
    power:       7,
    rows:        [Row.RangedCombat],
    abilities:   [],
    isUnique:    true,
    description: "Invoca a la Unicornio: +2 a todas las unidades de combate de distancia cada turno.",
  }

};