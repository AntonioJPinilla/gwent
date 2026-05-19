import type { UnitCard } from "@gwent/shared";
import { Faction, Row, UnitAbility } from "@gwent/shared";
import { generateId } from "@gwent/shared";

export function createSiegeEngineer(): UnitCard {
  return {
    id:          generateId("card"),
    name:        "Siege Engineer",
    type:        "UNIT",
    faction:     Faction.Nilfgaard,
    power:       6,
    rows:        [Row.SiegeCombat],
    abilities:   [UnitAbility.MoraleBoost],
    image:       "/assets/cards/nilfgaard/siege-engineer.png",
    description: "Morale Boost: +1 a todas las unidades de su fila.",
  };
}