import type { UnitCard } from "@gwent/shared";
import { Faction, Row, UnitAbility } from "@gwent/shared";
import { generateId } from "@gwent/shared";

export function createClanDimun(): UnitCard {
  return {
    id:          generateId("card"),
    name:        "Clan Dimun Pirate",
    type:        "UNIT",
    faction:     Faction.Skellige,
    power:       6,
    rows:        [Row.CloseCombat],
    abilities:   [UnitAbility.Agile],
    image:       "/assets/cards/skellige/clan-dimun.png",
    description: "Agile: puede colocarse en combate cercano o a distancia.",
  };
}