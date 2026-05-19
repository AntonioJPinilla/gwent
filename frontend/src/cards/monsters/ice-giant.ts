import type { UnitCard } from "@gwent/shared";
import { Faction, Row } from "@gwent/shared";
import { generateId } from "@gwent/shared";

export function createIceGiant(): UnitCard {
  return {
    id:          generateId("card"),
    name:        "Ice Giant",
    type:        "UNIT",
    faction:     Faction.Monsters,
    power:       14,
    rows:        [Row.CloseCombat],
    abilities:   [],
    image:       "/assets/cards/monsters/ice-giant.png",
    description: "Unidad de alta fuerza sin habilidades especiales.",
  };
}