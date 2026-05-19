// frontend/src/cards/leaders/foltest.ts
import type { LeaderCard } from "@gwent/shared";
import { Faction, LeaderAbility } from "@gwent/shared";
import { generateId } from "@gwent/shared";

export function createFoltest(): LeaderCard {
  return {
    id:          generateId("card"),
    name:        "Foltest, King of Temeria",
    type:        "LEADER",
    faction:     Faction.NorthernRealms,
    power:       0,
    ability:     LeaderAbility.ClearWeatherAndDraw,
    passive:     false,
    activated:   true,
    oncePerGame: true,
    description: "Elimina todos los efectos de clima y roba 1 carta.",
  }
};