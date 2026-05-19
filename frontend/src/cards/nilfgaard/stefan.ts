import type { UnitCard } from "@gwent/shared";
import { Faction, Row, UnitAbility } from "@gwent/shared";
import { generateId } from "@gwent/shared";

export function createStefan(): UnitCard {
  return {
    id:          generateId("card"),
    name:        "Stefan Skellen",
    type:        "UNIT",
    faction:     Faction.Nilfgaard,
    power:       9,
    rows:        [Row.CloseCombat],
    abilities:   [UnitAbility.Spy],
    isUnique:    true,
    image:       "/assets/cards/nilfgaard/stefan.png",
    description: "Spy: va al tablero rival, tú robas 2 cartas.",
  };
}