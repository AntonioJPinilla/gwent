// src/core/enums/ability.ts

/** Habilidades propias de cartas de unidad (resolución inmediata al jugar) */
export enum UnitAbility {
  CommandersHorn = "COMMANDERS_HORN",
  MoraleBoost    = "MORALE_BOOST",
  TightBond      = "TIGHT_BOND",
  Scorch         = "SCORCH",
  Spy            = "SPY",
  Muster         = "MUSTER",
  Medic          = "MEDIC",
  Agile          = "AGILE",
  Berserker      = "BERSERKER",
  Mardroeme      = "MARDROEME",
  Summon         = "SUMMON",
}

/** Habilidades de cartas especiales (no tienen fuerza, afectan el tablero) */
export enum SpecialAbility {
  CommandersHorn = "COMMANDERS_HORN", // versión Special Card
  Decoy          = "DECOY",
  Scorch         = "SCORCH",          // versión Special Card (tablero completo)
  Mardroeme      = "MARDROEME",       // versión Special Card (fila completa)
}

/** Efectos de las cartas de clima (ongoing mientras estén en el área de weather) */
export enum WeatherAbility {
  BitingFrost    = "BITING_FROST",
  ImpenetrableFog = "IMPENETRABLE_FOG",
  TorrentialRain = "TORRENTIAL_RAIN",
  SkelligeStorm  = "SKELLIGE_STORM",
  ClearWeather   = "CLEAR_WEATHER",
}

/** Habilidades de los líderes (pasiva o activa, activa solo una vez por partida) */
export enum LeaderAbility {
  Foltest         = "FOLTEST",
  Francesca       = "FRANCESCA",
  Emhyr           = "EMHYR",
  Eredin          = "EREDIN",
  CrachAnCraite   = "CRACH_AN_CRAITE",
}