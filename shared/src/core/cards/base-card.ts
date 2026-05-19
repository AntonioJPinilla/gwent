// shared/src/core/cards/base-card.ts
import { Faction } from "../enums/faction";

// BaseCard solo contiene lo que es común a TODOS los tipos de carta.
// No incluye ability ni isHero porque cada subtipo los define
// con su propio tipo concreto.
export interface BaseCard {
  id:           string;
  name:         string;
  faction:      Faction;
  image?:       string;
  description?: string;
  isUnique?:    boolean;
}