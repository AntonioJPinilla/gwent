// frontend/src/cards/leaders/eredin.ts
import type { LeaderCard } from "@gwent/shared";
import { Faction, LeaderAbility } from "@gwent/shared";
import { generateId } from "@gwent/shared";

export function createEredin(): LeaderCard {
  return {
    id:          generateId("card"),
    name:        "Eredin, King of the Wild Hunt",
    type:        "LEADER",
    faction:     Faction.Monsters,
    power:       0,
    ability:     LeaderAbility.RestoreFromDiscard,
    passive:     false,
    activated:   true,
    oncePerGame: true,
    description: "Restaura una carta del cementerio a la mano.",
  }
};