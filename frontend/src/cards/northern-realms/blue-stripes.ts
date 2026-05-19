import type { UnitCard } from "@gwent/shared";
import { Faction, Row, UnitAbility } from "@gwent/shared";
import { generateId } from "@gwent/shared";

export function createBlueStripes(): UnitCard {
  return {
    id:       generateId("card"),
    name:     "Blue Stripes Commando",
    type:     "UNIT",
    faction:  Faction.NorthernRealms,
    power:    4,
    rows:     [Row.CloseCombat],
    abilities: [UnitAbility.TightBond],
    image:    "/assets/cards/northern-realms/blue-stripes.png",
    description: "Tight Bond: duplica la fuerza por cada copia en la fila.",
  };
}