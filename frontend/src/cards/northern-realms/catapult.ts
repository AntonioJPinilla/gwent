import type { UnitCard } from "@gwent/shared";
import { Faction, Row, UnitAbility } from "@gwent/shared";
import { generateId } from "@gwent/shared";

export function createCatapult(): UnitCard {
  return {
    id:          generateId("card"),
    name:        "Catapult",
    type:        "UNIT",
    faction:     Faction.NorthernRealms,
    power:       8,
    rows:        [Row.SiegeCombat],
    abilities:   [UnitAbility.TightBond],
    image:       "/assets/cards/northern-realms/catapult.png",
    description: "Tight Bond: duplica la fuerza por cada copia en la fila.",
  };
}