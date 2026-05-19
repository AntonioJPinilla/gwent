import type { UnitCard } from "@gwent/shared";
import { Faction, Row, UnitAbility } from "@gwent/shared";
import { generateId } from "@gwent/shared";

export function createElvenSkirmisher(): UnitCard {
  return {
    id:          generateId("card"),
    name:        "Elven Skirmisher",
    type:        "UNIT",
    faction:     Faction.Scoiatael,
    power:       2,
    rows:        [Row.CloseCombat, Row.RangedCombat],
    abilities:   [UnitAbility.TightBond],
    image:       "/assets/cards/scoiatael/elven-skirmisher.png",
    description: "Tight Bond: duplica la fuerza por cada copia en la fila.",
  };
}