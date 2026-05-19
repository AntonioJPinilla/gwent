import type { UnitCard } from "@gwent/shared";
import { Faction, Row, UnitAbility } from "@gwent/shared";
import { generateId } from "@gwent/shared";

export function createCantor(): UnitCard {
  return {
    id:          generateId("card"),
    name:        "Albrich",
    type:        "UNIT",
    faction:     Faction.Nilfgaard,
    power:       2,
    rows:        [Row.RangedCombat],
    abilities:   [UnitAbility.Spy],
    image:       "/assets/cards/nilfgaard/cantor.png",
    description: "Spy: va al tablero rival, tú robas 2 cartas.",
  };
}