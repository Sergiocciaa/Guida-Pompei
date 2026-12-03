import { MapZoneKey, TappaEnriched, TappaGuida, ZonaPompeiKey } from '../types/guide';

export interface ZonaMeta {
  key: ZonaPompeiKey;
  label: string;
  shortLabel: string;
  color: string;
  fillTint: string;
  description: string;
}

export const ZONE_LIST: ZonaMeta[] = [
  {
    key: 'TUTTE',
    label: 'Tutte',
    shortLabel: 'Tutte',
    color: '#171411',
    fillTint: '#EFECE5',
    description: 'Tutte le tappe del parco archeologico',
  },
  {
    key: 'FORO',
    label: 'Foro e Area Civica',
    shortLabel: 'Foro',
    color: '#7A2E3A',
    fillTint: '#F6E7EA',
    description: 'Piazza del Foro, templi, Basilica, Macellum e Porta Marina',
  },
  {
    key: 'ABBONDANZA',
    label: "Via dell'Abbondanza",
    shortLabel: 'Abbondanza',
    color: '#961B23',
    fillTint: '#FBECEF',
    description: 'Botteghe, thermopolia, fulloniche e grandi domus di Regio I, III e IX',
  },
  {
    key: 'TEATRI',
    label: 'Quartiere dei Teatri',
    shortLabel: 'Teatri',
    color: '#A54E1A',
    fillTint: '#FBF0E6',
    description: 'Foro Triangolare, Teatro Grande, Odeion e Tempio di Iside',
  },
  {
    key: 'ANFITEATRO',
    label: 'Anfiteatro e Palestra',
    shortLabel: 'Anfiteatro',
    color: '#8B6B16',
    fillTint: '#F8F3E2',
    description: 'Anfiteatro, Palestra Grande, Praedia di Giulia Felice e Porta Nocera',
  },
  {
    key: 'TERME',
    label: 'Terme',
    shortLabel: 'Terme',
    color: '#1F5C8B',
    fillTint: '#E8F1F8',
    description: 'Terme Stabiane, del Foro, Centrali e Terme Suburbane',
  },
  {
    key: 'NORD_DOMUS',
    label: 'Domus del Nord',
    shortLabel: 'Regio V–VI',
    color: '#3D6333',
    fillTint: '#ECF4E9',
    description: 'Casa del Fauno, Casa dei Vettii, Nozze d’Argento e Castellum Aquae',
  },
  {
    key: 'VILLE_SUBURBANE',
    label: 'Ville Suburbane',
    shortLabel: 'Ville Sub.',
    color: '#1F6F6D',
    fillTint: '#E6F4F3',
    description: 'Villa dei Misteri, Villa di Diomede e necropoli fuori le mura',
  },
];

export const MAP_ZONES_MAP: Record<MapZoneKey, ZonaMeta> = {
  FORO: ZONE_LIST[1],
  ABBONDANZA: ZONE_LIST[2],
  TEATRI: ZONE_LIST[3],
  ANFITEATRO: ZONE_LIST[4],
  NORD_DOMUS: ZONE_LIST[6],
  VILLE_SUBURBANE: ZONE_LIST[7],
};

// Explicit geographic coordinates (1000 x 620 schematic Pompeii city plan) and macro-zones for all 96 official stops
const OFFICIAL_STOP_GEO: Record<
  number,
  { zonaKey: MapZoneKey; x: number; y: number; insula?: string; isTerme?: boolean }
> = {
  // Regio I (Via dell'Abbondanza & south-center; #14 borders Anfiteatro/Orto)
  1: { zonaKey: 'ABBONDANZA', x: 545, y: 388, insula: 'Regio I, Insula 4' },
  2: { zonaKey: 'ABBONDANZA', x: 572, y: 376, insula: 'Regio I, Insula 6' },
  3: { zonaKey: 'ABBONDANZA', x: 590, y: 368, insula: 'Regio I, Insula 6' },
  4: { zonaKey: 'ABBONDANZA', x: 610, y: 382, insula: 'Regio I, Insula 6' },
  5: { zonaKey: 'ABBONDANZA', x: 625, y: 394, insula: 'Regio I, Insula 6' },
  6: { zonaKey: 'ABBONDANZA', x: 598, y: 406, insula: 'Regio I, Insula 6' },
  7: { zonaKey: 'ABBONDANZA', x: 638, y: 416, insula: 'Regio I, Insula 10' },
  8: { zonaKey: 'ABBONDANZA', x: 632, y: 368, insula: 'Regio I, Insula 7' },
  9: { zonaKey: 'ABBONDANZA', x: 656, y: 374, insula: 'Regio I, Insula 7' },
  10: { zonaKey: 'ABBONDANZA', x: 676, y: 366, insula: 'Regio I, Insula 8' },
  11: { zonaKey: 'ABBONDANZA', x: 696, y: 376, insula: 'Regio I, Insula 9' },
  12: { zonaKey: 'ABBONDANZA', x: 695, y: 422, insula: 'Regio I, Insula 15' },
  13: { zonaKey: 'ABBONDANZA', x: 722, y: 368, insula: 'Regio I, Insula 20' },
  14: { zonaKey: 'ANFITEATRO', x: 742, y: 448, insula: 'Regio I, Insula 21' },

  // Regio II (Anfiteatro, Palestra Grande, Porta Nocera)
  15: { zonaKey: 'ANFITEATRO', x: 778, y: 374, insula: 'Regio II, Insula 2' },
  16: { zonaKey: 'ANFITEATRO', x: 794, y: 404, insula: 'Regio II, Insula 3' },
  17: { zonaKey: 'ANFITEATRO', x: 822, y: 368, insula: 'Regio II, Insula 4' },
  18: { zonaKey: 'ANFITEATRO', x: 814, y: 444, insula: 'Regio II, Insula 5' },
  19: { zonaKey: 'ANFITEATRO', x: 896, y: 412, insula: 'Regio II, Insula 6' },
  20: { zonaKey: 'ANFITEATRO', x: 856, y: 432, insula: 'Regio II, Insula 7' },
  21: { zonaKey: 'ANFITEATRO', x: 834, y: 472, insula: 'Regio II, Insula 9' },
  22: { zonaKey: 'ANFITEATRO', x: 792, y: 484, insula: 'Regio II, Insula 8' },
  23: { zonaKey: 'ANFITEATRO', x: 806, y: 525, insula: 'Regio II, Cinta Muraria' },
  24: { zonaKey: 'ANFITEATRO', x: 824, y: 558, insula: 'Regio II, Suburbio' },

  // Regio III (East Via dell'Abbondanza & Porta Nola)
  25: { zonaKey: 'ABBONDANZA', x: 718, y: 332, insula: 'Regio III, Insula 2' },
  26: { zonaKey: 'ABBONDANZA', x: 746, y: 336, insula: 'Regio III, Insula 4' },
  27: { zonaKey: 'ABBONDANZA', x: 842, y: 238, insula: 'Regio III, Cinta Muraria' },
  28: { zonaKey: 'ABBONDANZA', x: 874, y: 224, insula: 'Regio III, Suburbio' },

  // Regio V (North-East Domus & Porta Vesuvio)
  29: { zonaKey: 'NORD_DOMUS', x: 642, y: 214, insula: 'Regio V, Insula 5' },
  30: { zonaKey: 'NORD_DOMUS', x: 618, y: 184, insula: 'Regio V, Insula 4' },
  31: { zonaKey: 'NORD_DOMUS', x: 582, y: 170, insula: 'Regio V, Insula 2' },
  32: { zonaKey: 'NORD_DOMUS', x: 544, y: 176, insula: 'Regio V, Insula 1' },
  33: { zonaKey: 'VILLE_SUBURBANE', x: 520, y: 108, insula: 'Regio V, Suburbio' },

  // Regio VI (North-West Domus & Villa Suburbana)
  34: { zonaKey: 'NORD_DOMUS', x: 422, y: 222, insula: 'Regio VI, Insula 12' },
  35: { zonaKey: 'NORD_DOMUS', x: 400, y: 254, insula: 'Regio VI, Insula 10' },
  36: { zonaKey: 'NORD_DOMUS', x: 378, y: 266, insula: 'Regio VI, Insula 8' },
  37: { zonaKey: 'NORD_DOMUS', x: 368, y: 244, insula: 'Regio VI, Insula 8' },
  38: { zonaKey: 'NORD_DOMUS', x: 344, y: 260, insula: 'Regio VI, Insula 6' },
  39: { zonaKey: 'NORD_DOMUS', x: 356, y: 224, insula: 'Regio VI, Insula 6' },
  40: { zonaKey: 'NORD_DOMUS', x: 326, y: 236, insula: 'Regio VI, Insula 3' },
  41: { zonaKey: 'NORD_DOMUS', x: 312, y: 212, insula: 'Regio VI, Insula 2' },
  42: { zonaKey: 'NORD_DOMUS', x: 348, y: 192, insula: 'Regio VI, Insula 7' },
  43: { zonaKey: 'NORD_DOMUS', x: 382, y: 204, insula: 'Regio VI, Insula 9' },
  44: { zonaKey: 'NORD_DOMUS', x: 468, y: 196, insula: 'Regio VI, Insula 15' },
  45: { zonaKey: 'NORD_DOMUS', x: 494, y: 176, insula: 'Regio VI, Insula 16' },
  46: { zonaKey: 'NORD_DOMUS', x: 492, y: 218, insula: 'Regio VI, Insula 16' },
  47: { zonaKey: 'NORD_DOMUS', x: 498, y: 138, insula: 'Regio VI, Insula 16' },
  48: { zonaKey: 'NORD_DOMUS', x: 452, y: 162, insula: 'Regio VI, Insula 15' },
  49: { zonaKey: 'NORD_DOMUS', x: 394, y: 178, insula: 'Regio VI, Insula 9' },
  50: { zonaKey: 'NORD_DOMUS', x: 368, y: 168, insula: 'Regio VI, Insula 7' },
  51: { zonaKey: 'NORD_DOMUS', x: 300, y: 174, insula: 'Regio VI, Insula 1' },
  52: { zonaKey: 'NORD_DOMUS', x: 266, y: 158, insula: 'Regio VI, Porta Ercolano' },
  53: { zonaKey: 'VILLE_SUBURBANE', x: 224, y: 136, insula: 'Regio VI, Suburbio' },
  54: { zonaKey: 'VILLE_SUBURBANE', x: 172, y: 108, insula: 'Regio VI, Suburbio' },
  55: { zonaKey: 'VILLE_SUBURBANE', x: 108, y: 82, insula: 'Regio VI, Suburbio' },

  // Regio VII (Foro, Porta Marina, Terme, Insula Occidentalis)
  56: { zonaKey: 'VILLE_SUBURBANE', x: 228, y: 318, insula: 'Regio VII, Suburbio', isTerme: true },
  57: { zonaKey: 'FORO', x: 256, y: 356, insula: 'Regio VII, Porta Marina' },
  58: { zonaKey: 'FORO', x: 288, y: 326, insula: 'Regio VII, Insula 15' },
  59: { zonaKey: 'FORO', x: 314, y: 348, insula: 'Regio VII, Insula 7' },
  60: { zonaKey: 'FORO', x: 346, y: 348, insula: 'Regio VII, Area del Foro' },
  61: { zonaKey: 'FORO', x: 332, y: 330, insula: 'Regio VII, Insula 7' },
  62: { zonaKey: 'FORO', x: 330, y: 312, insula: 'Regio VII, Insula 7' },
  63: { zonaKey: 'FORO', x: 346, y: 296, insula: 'Regio VII, Insula 8' },
  64: { zonaKey: 'FORO', x: 368, y: 302, insula: 'Regio VII, Insula 8' },
  65: { zonaKey: 'FORO', x: 364, y: 280, insula: 'Regio VII, Insula 5', isTerme: true },
  66: { zonaKey: 'FORO', x: 398, y: 284, insula: 'Regio VII, Insula 4' },
  67: { zonaKey: 'FORO', x: 386, y: 318, insula: 'Regio VII, Insula 9' },
  68: { zonaKey: 'FORO', x: 388, y: 336, insula: 'Regio VII, Insula 9' },
  69: { zonaKey: 'FORO', x: 386, y: 354, insula: 'Regio VII, Insula 9' },
  70: { zonaKey: 'FORO', x: 386, y: 374, insula: 'Regio VII, Insula 9' },
  71: { zonaKey: 'TEATRI', x: 478, y: 348, insula: 'Regio VII, Insula 1', isTerme: true },
  72: { zonaKey: 'FORO', x: 446, y: 356, insula: 'Regio VII, Insula 1' },
  73: { zonaKey: 'ABBONDANZA', x: 422, y: 326, insula: 'Regio VII, Insula 12' },
  74: { zonaKey: 'ABBONDANZA', x: 432, y: 298, insula: 'Regio VII, Insula 2' },
  75: { zonaKey: 'NORD_DOMUS', x: 412, y: 274, insula: 'Regio VII, Insula 4' },
  76: { zonaKey: 'FORO', x: 274, y: 254, insula: 'Regio VII, Insula Occidentalis' },

  // Regio VIII (South Foro + Quartiere dei Teatri)
  77: { zonaKey: 'FORO', x: 280, y: 404, insula: 'Regio VIII, Insula 1' },
  78: { zonaKey: 'FORO', x: 316, y: 388, insula: 'Regio VIII, Insula 1' },
  79: { zonaKey: 'FORO', x: 364, y: 396, insula: 'Regio VIII, Insula 3' },
  80: { zonaKey: 'FORO', x: 338, y: 424, insula: 'Regio VIII, Insula 2' },
  81: { zonaKey: 'FORO', x: 372, y: 432, insula: 'Regio VIII, Insula 2' },
  82: { zonaKey: 'FORO', x: 406, y: 420, insula: 'Regio VIII, Insula 5' },
  83: { zonaKey: 'TEATRI', x: 448, y: 448, insula: 'Regio VIII, Insula 7' },
  84: { zonaKey: 'TEATRI', x: 454, y: 468, insula: 'Regio VIII, Insula 7' },
  85: { zonaKey: 'TEATRI', x: 472, y: 430, insula: 'Regio VIII, Insula 7' },
  86: { zonaKey: 'TEATRI', x: 498, y: 446, insula: 'Regio VIII, Insula 7' },
  87: { zonaKey: 'TEATRI', x: 498, y: 486, insula: 'Regio VIII, Insula 7' },
  88: { zonaKey: 'TEATRI', x: 534, y: 452, insula: 'Regio VIII, Insula 7' },
  89: { zonaKey: 'TEATRI', x: 528, y: 416, insula: 'Regio VIII, Insula 7' },
  90: { zonaKey: 'TEATRI', x: 504, y: 418, insula: 'Regio VIII, Insula 7' },
  91: { zonaKey: 'TEATRI', x: 486, y: 392, insula: 'Regio VIII, Insula 4' },

  // Regio IX (Via Stabiana / Terme Centrali / Via dell'Abbondanza North)
  92: { zonaKey: 'ABBONDANZA', x: 534, y: 292, insula: 'Regio IX, Insula 3' },
  93: { zonaKey: 'NORD_DOMUS', x: 514, y: 264, insula: 'Regio IX, Insula 4', isTerme: true },
  94: { zonaKey: 'NORD_DOMUS', x: 642, y: 256, insula: 'Regio IX, Insula 14' },
  95: { zonaKey: 'ABBONDANZA', x: 604, y: 294, insula: 'Regio IX, Insula 13' },
  96: { zonaKey: 'ABBONDANZA', x: 670, y: 312, insula: 'Regio IX, Insula 12' },
};

const DEFAULT_ZONE_ANCHORS: Record<MapZoneKey, { x: number; y: number }> = {
  FORO: { x: 346, y: 356 },
  ABBONDANZA: { x: 625, y: 356 },
  TEATRI: { x: 495, y: 438 },
  ANFITEATRO: { x: 830, y: 422 },
  NORD_DOMUS: { x: 470, y: 205 },
  VILLE_SUBURBANE: { x: 180, y: 120 },
};

export function inferZoneFromText(tappa: TappaGuida, index: number): {
  zonaKey: MapZoneKey;
  isTerme: boolean;
  x: number;
  y: number;
  insula: string;
} {
  const haystack = `${tappa.titolo} ${tappa.zona || ''} ${tappa.regio || ''} ${tappa.regio_insula || ''} ${tappa.testo_spiegazione}`.toLowerCase();
  const isTerme = /\bterme\b|\btermal|\bcalidario|\btepidario|\bfrigidario/.test(haystack);

  let zonaKey: MapZoneKey = 'ABBONDANZA';
  if (
    /\bvilla dei misteri\b|\bvilla di diomede\b|\bsuburbi|\bporta ercolano\b|\bporta vesuvio\b|\bterme suburbane\b/.test(
      haystack
    )
  ) {
    zonaKey = 'VILLE_SUBURBANE';
  } else if (/\banfiteatro\b|\bpalestra grande\b|\bgiulia felice\b|\bvenere in conchiglia\b|\bporta nocera\b|\borto dei fuggiaschi\b|\bregio ii\b/.test(haystack)) {
    zonaKey = 'ANFITEATRO';
  } else if (/\bteatro\b|\bodeion\b|\biside\b|\bforo triangolare\b|\bquadriportico\b|\bterme stabiane\b|\bregio viii\b/.test(haystack)) {
    zonaKey = 'TEATRI';
  } else if (/\bforo\b|\bbasilica\b|\bgiove\b|\bapollo\b|\bmacellum\b|\beumachia\b|\bporta marina\b|\bterme del foro\b|\bcomitium\b/.test(haystack)) {
    zonaKey = 'FORO';
  } else if (/\bfauno\b|\bvettii\b|\bregio v\b|\bregio vi\b|\bcastellum\b|\bterme centrali\b|\bnozze d'argento\b|\bamorini dorati\b/.test(haystack)) {
    zonaKey = 'NORD_DOMUS';
  } else if (/\babbondanza\b|\bmenandro\b|\bfullonica\b|\bthermopol|\bpanificio\b|\blupanare\b|\bregio i\b|\bregio iii\b|\bregio ix\b/.test(haystack)) {
    zonaKey = 'ABBONDANZA';
  }

  const anchor = DEFAULT_ZONE_ANCHORS[zonaKey];
  // Deterministic gentle spiral offset so custom stops don't overlap on the schematic map
  const angle = (index * 137.5 * Math.PI) / 180;
  const radius = 14 + (index % 5) * 9;
  const x = Math.round(anchor.x + Math.cos(angle) * radius);
  const y = Math.round(anchor.y + Math.sin(angle) * radius * 0.7);

  return {
    zonaKey,
    isTerme,
    x,
    y,
    insula: tappa.regio_insula || tappa.regio || MAP_ZONES_MAP[zonaKey].label,
  };
}

export function estimateAudioMinutes(tappa: TappaGuida): number {
  const totalChars =
    tappa.titolo.length +
    tappa.testo_spiegazione.length +
    (tappa.curiosita?.length || 0);
  const secs = Math.max(25, Math.round(totalChars / 13));
  return Math.max(1, Math.round(secs / 60));
}

export function enrichTappe(tappe: TappaGuida[], isOfficialCatalog: boolean): TappaEnriched[] {
  return tappe.map((t, idx) => {
    const official = isOfficialCatalog ? OFFICIAL_STOP_GEO[t.numero] : undefined;
    const fallback = official ? null : inferZoneFromText(t, idx);
    const zonaKey: MapZoneKey = t.zonaKey || official?.zonaKey || fallback!.zonaKey;
    const zonaLabel = t.zona || MAP_ZONES_MAP[zonaKey].label;
    const isTerme =
      typeof t.isTerme === 'boolean'
        ? t.isTerme
        : Boolean(official?.isTerme || fallback?.isTerme);
    const regioInsula =
      t.regio_insula ||
      official?.insula ||
      fallback?.insula ||
      t.regio ||
      'Pompei';

    return {
      ...t,
      zona: zonaLabel,
      zonaKey,
      regio_insula: regioInsula,
      isTerme,
      mapX: t.mapX ?? official?.x ?? fallback!.x,
      mapY: t.mapY ?? official?.y ?? fallback!.y,
      durataMinuti: estimateAudioMinutes(t),
    };
  });
}

export function matchesZonaFilter(tappa: TappaEnriched, zona: ZonaPompeiKey): boolean {
  if (zona === 'TUTTE') return true;
  if (zona === 'TERME') return tappa.isTerme;
  return tappa.zonaKey === zona;
}
