// frontend/src/cards/leaders/emhyr.ts
import type { LeaderCard } from "@gwent/shared";
import { Faction, LeaderAbility } from "@gwent/shared";
import { generateId } from "@gwent/shared";

export function createEmhyr(): LeaderCard {
  return {
    id:          generateId("card"),
    name:        "Emhyr var Emreis",
    type:        "LEADER",
    faction:     Faction.Nilfgaard,
    power:       0,
    ability:     LeaderAbility.DrawFromDeck,
    passive:     false,
    activated:   true,
    oncePerGame: true,
    description: "Roba 1 carta del mazo.",
  }
};