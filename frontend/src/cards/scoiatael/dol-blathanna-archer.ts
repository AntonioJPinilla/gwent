import type { UnitCard } from "@gwent/shared";
import { Faction, Row, UnitAbility } from "@gwent/shared";
import { generateId } from "@gwent/shared";

export function createDolBlathannaArcher(): UnitCard {
  return {
    id:          generateId("card"),
    name:        "Dol Blathanna Archer",
    type:        "UNIT",
    faction:     Faction.Scoiatael,
    power:       6,
    rows:        [Row.RangedCombat],
    abilities:   [UnitAbility.Agile],
    image:       "/assets/cards/scoiatael/dol-blathanna-archer.png",
    description: "Agile: puede colocarse en combate cercano o a distancia.",
  };
}