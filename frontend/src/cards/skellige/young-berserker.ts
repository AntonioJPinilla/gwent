import type { UnitCard } from "@gwent/shared";
import { Faction, Row, UnitAbility } from "@gwent/shared";
import { generateId } from "@gwent/shared";

export function createYoungBerserker(): UnitCard {
  return {
    id:          generateId("card"),
    name:        "Young Berserker",
    type:        "UNIT",
    faction:     Faction.Skellige,
    power:       2,
    rows:        [Row.CloseCombat],
    abilities:   [UnitAbility.Berserker],
    image:       "/assets/cards/skellige/young-berserker.png",
    description: "Berserker: se transforma con Mardroeme.",
  };
}