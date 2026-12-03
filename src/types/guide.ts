export type ZonaPompeiKey =
  | 'TUTTE'
  | 'FORO'
  | 'ABBONDANZA'
  | 'TEATRI'
  | 'ANFITEATRO'
  | 'TERME'
  | 'NORD_DOMUS'
  | 'VILLE_SUBURBANE';

export type MapZoneKey = Exclude<ZonaPompeiKey, 'TUTTE' | 'TERME'>;

export interface TappaGuida {
  numero: number;
  numeroMappa?: string;
  titolo: string;
  sottotitoloLat?: string;
  regio: string;
  regio_insula?: string;
  regioKey?: 'I' | 'II' | 'III' | 'V' | 'VI' | 'VII' | 'VIII' | 'IX' | 'ALTRO';
  zona?: string;
  zonaKey?: MapZoneKey;
  isTerme?: boolean;
  mapX?: number;
  mapY?: number;
  testo_spiegazione: string;
  curiosita?: string;
  dataScavo?: string;
  paginaGuida?: number;
}

export interface TappaEnriched extends TappaGuida {
  zona: string;
  zonaKey: MapZoneKey;
  regio_insula: string;
  isTerme: boolean;
  mapX: number;
  mapY: number;
  durataMinuti: number;
}

export interface VoceGlossario {
  termine: string;
  definizione: string;
}

export type VelocitaLettura = 0.8 | 1.0 | 1.25;

export interface CronologiaVoce {
  numero: number;
  timestamp: number;
}
