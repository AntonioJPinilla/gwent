// frontend/src/cards/leaders/francesca.ts
import type { LeaderCard } from "@gwent/shared";
import { Faction, LeaderAbility } from "@gwent/shared";
import { generateId } from "@gwent/shared";

export function createFrancesca(): LeaderCard {
  return {
    id:          generateId("card"),
    name:        "Francesca Findabair",
    type:        "LEADER",
    faction:     Faction.Scoiatael,
    power:       0,
    ability:     LeaderAbility.DrawAndPickCard,
    passive:     false,
    activated:   true,
    oncePerGame: true,
    description: "Roba 2 cartas adicionales al inicio de la partida.",
  }
};