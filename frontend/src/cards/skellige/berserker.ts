import type { UnitCard } from "@gwent/shared";
import { Faction, Row, UnitAbility } from "@gwent/shared";
import { generateId } from "@gwent/shared";

export function createBerserker(): UnitCard {
  return {
    id:          generateId("card"),
    name:        "Berserker",
    type:        "UNIT",
    faction:     Faction.Skellige,
    power:       4,
    rows:        [Row.CloseCombat],
    abilities:   [UnitAbility.Berserker],
    image:       "/assets/cards/skellige/berserker.png",
    description: "Berserker: se transforma con Mardroeme, duplicando su fuerza.",
  };
}