import type { UnitCard } from "@gwent/shared";
import { Faction, Row, UnitAbility } from "@gwent/shared";
import { generateId } from "@gwent/shared";

export function createCrone(): UnitCard {
  return {
    id:          generateId("card"),
    name:        "Crone: Weavess",
    type:        "UNIT",
    faction:     Faction.Monsters,
    power:       6,
    rows:        [Row.CloseCombat],
    abilities:   [UnitAbility.Muster],
    image:       "/assets/cards/monsters/crone.png",
    description: "Muster: invoca a sus hermanas del mazo.",
  };
}