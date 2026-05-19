// frontend/src/data/starter-decks.ts
import type { Card, LeaderCard } from "@gwent/shared";
import { Faction } from "@gwent/shared";
import {
  createFoltest, createFrancesca, createEmhyr, createEredin, createCrachAnCraite,
  createGeralt, createCiri, createYennefer,
  createDandelion, createBlueStripes, createCatapult,
  createArachas, createCrone, createIceGiant,
  createStefan, createCantor, createSiegeEngineer,
  createIsengrim, createDolBlathannaArcher, createElvenSkirmisher,
  createBerserker, createYoungBerserker, createClanDimun,
  createDecoy, createCommandersHorn, createScorch,
  createBitingFrost, createImpenetrableFog, createTorrentialRain,
  createSkelligeStorm, createClearWeather,
} from "../cards";

export interface StarterDeck {
  faction: Faction;
  leader:  LeaderCard;
  cards:   Card[];
}

export const northernRealmsDeck: StarterDeck = {
  faction: Faction.NorthernRealms,
  leader:  createFoltest(),
  cards: [
    createGeralt(),
    createCiri(),
    createDandelion(),
    createBlueStripes(), createBlueStripes(), createBlueStripes(),
    createCatapult(),    createCatapult(),
    createCommandersHorn(),
    createScorch(),
    createDecoy(),
    createClearWeather(),
    createBitingFrost(),
  ],
};

export const monstersDeck: StarterDeck = {
  faction: Faction.Monsters,
  leader:  createEredin(),
  cards: [
    createIceGiant(),
    createArachas(), createArachas(), createArachas(),
    createCrone(),   createCrone(),   createCrone(),
    createYennefer(),
    createCommandersHorn(),
    createScorch(),
    createDecoy(),
    createBitingFrost(),
    createImpenetrableFog(),
  ],
};

export const nilfgaardDeck: StarterDeck = {
  faction: Faction.Nilfgaard,
  leader:  createEmhyr(),
  cards: [
    createStefan(),
    createCantor(),  createCantor(),
    createSiegeEngineer(), createSiegeEngineer(),
    createGeralt(),
    createCommandersHorn(),
    createScorch(),
    createDecoy(),
    createImpenetrableFog(),
    createTorrentialRain(),
    createClearWeather(),
  ],
};

export const scoiataelDeck: StarterDeck = {
  faction: Faction.Scoiatael,
  leader:  createFrancesca(),
  cards: [
    createIsengrim(),
    createDolBlathannaArcher(), createDolBlathannaArcher(), createDolBlathannaArcher(),
    createElvenSkirmisher(),    createElvenSkirmisher(),    createElvenSkirmisher(),
    createCiri(),
    createCommandersHorn(),
    createScorch(),
    createDecoy(),
    createBitingFrost(),
    createClearWeather(),
  ],
};

export const skelligeDeck: StarterDeck = {
  faction: Faction.Skellige,
  leader:  createCrachAnCraite(),
  cards: [
    createBerserker(),      createBerserker(),      createBerserker(),
    createYoungBerserker(), createYoungBerserker(),
    createClanDimun(),      createClanDimun(),
    createGeralt(),
    createCommandersHorn(),
    createScorch(),
    createDecoy(),
    createSkelligeStorm(Faction.Skellige),
    createClearWeather(),
  ],
};

export const ALL_STARTER_DECKS: StarterDeck[] = [
  northernRealmsDeck,
  monstersDeck,
  nilfgaardDeck,
  scoiataelDeck,
  skelligeDeck,
];