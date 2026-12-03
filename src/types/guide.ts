export interface TappaGuida {
  numero: number;
  numeroMappa?: string;
  titolo: string;
  sottotitoloLat?: string;
  regio: string;
  regioKey?: 'I' | 'II' | 'III' | 'V' | 'VI' | 'VII' | 'VIII' | 'IX' | 'ALTRO';
  testo_spiegazione: string;
  curiosita?: string;
  dataScavo?: string;
  paginaGuida?: number;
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
