// frontend/src/cards/neutral/geralt.ts
import type { HeroCard } from "@gwent/shared";
import { Faction, Row } from "@gwent/shared";
import { generateId } from "@gwent/shared";

export function createGeralt(): HeroCard {
  return {
     id:          generateId("card"),
    name:        "Geralt of Rivia",
    type:        "HERO",
    faction:     Faction.Neutral,
    power:       15,
    rows:        [Row.CloseCombat],
    abilities:   [],
    isUnique:    true,
    description: "Inmune a efectos de clima y habilidades especiales.",
    image:       "/assets/cards/neutral/geralt.png",
  }
};