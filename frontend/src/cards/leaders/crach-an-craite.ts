// frontend/src/cards/leaders/crach-an-craite.ts
import type { LeaderCard } from "@gwent/shared";
import { Faction, LeaderAbility } from "@gwent/shared";
import { generateId } from "@gwent/shared";

export function createCrachAnCraite(): LeaderCard {
  return {
    id:          generateId("card"),
    name:        "Crach an Craite",
    type:        "LEADER",
    faction:     Faction.Skellige,
    power:       0,
    ability:     LeaderAbility.SummonWeakestFromDeck,
    passive:     false,
    activated:   true,
    oncePerGame: true,
    description: "Invoca la unidad más débil del mazo al campo de batalla.",
  };
}