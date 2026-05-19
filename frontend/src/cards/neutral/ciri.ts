// frontend/src/cards/neutral/ciri.ts
import type { HeroCard } from "@gwent/shared";
import { Faction, Row } from "@gwent/shared";
import { generateId } from "@gwent/shared";

export function createCiri(): HeroCard {
  return {
    id:          generateId("card"),
    name:        "Ciri",
    type:        "HERO",
    faction:     Faction.Neutral,
    power:       15,
    rows:        [Row.CloseCombat],
    abilities:   [],
    isUnique:    true,
    description: "Si el mazo está vacío, vuelve a la mano del jugador.",
  }
  
};