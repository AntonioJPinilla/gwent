import type { HeroCard } from "@gwent/shared";
import { Faction, Row } from "@gwent/shared";
import { generateId } from "@gwent/shared";

export function createIsengrim(): HeroCard {
  return {
    id:          generateId("card"),
    name:        "Isengrim Faoiltiarna",
    type:        "HERO",
    faction:     Faction.Scoiatael,
    power:       10,
    rows:        [Row.CloseCombat],
    abilities:   [],
    isUnique:    true,
    image:       "/assets/cards/scoiatael/isengrim.png",
    description: "Héroe: inmune a efectos de clima y habilidades.",
  };
}