import React, { useMemo, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { MapZoneKey, TappaEnriched, ZonaPompeiKey } from '../types/guide';
import { MAP_ZONES_MAP, ZONE_LIST } from '../data/pompeiZones';
import { TAPPE_PRINCIPALI_NUMERI } from '../data/pompeiGuide';

interface PompeiSchematicMapProps {
  tappe: TappaEnriched[];
  filteredTappe: TappaEnriched[];
  selectedZona: ZonaPompeiKey;
  activeNumero: number | null;
  listenedSet: Set<number>;
  onSelectZona: (zona: ZonaPompeiKey) => void;
  onSelectStop: (numero: number) => void;
}

interface ZonePolygonDef {
  key: MapZoneKey;
  points: string;
  labelX: number;
  labelY: number;
  titleLine1: string;
  titleLine2?: string;
}

const ZONE_POLYGONS: ZonePolygonDef[] = [
  {
    key: 'VILLE_SUBURBANE',
    points: '45,35 280,35 280,145 245,355 170,355 45,190',
    labelX: 148,
    labelY: 165,
    titleLine1: 'Ville',
    titleLine2: 'Suburbane',
  },
  {
    key: 'NORD_DOMUS',
    points: '285,110 685,110 685,272 285,272',
    labelX: 485,
    labelY: 138,
    titleLine1: 'Domus del Nord (Regiones V–VI)',
  },
  {
    key: 'FORO',
    points: '250,275 458,275 458,452 250,452',
    labelX: 334,
    labelY: 432,
    titleLine1: 'Foro e Area Civica',
  },
  {
    key: 'TEATRI',
    points: '460,342 560,342 560,520 422,520 422,454 460,454',
    labelX: 492,
    labelY: 506,
    titleLine1: 'Quartiere dei Teatri',
  },
  {
    key: 'ABBONDANZA',
    points: '460,275 752,275 885,205 900,348 730,432 562,432 562,340 460,340',
    labelX: 654,
    labelY: 334,
    titleLine1: "Via dell'Abbondanza",
  },
  {
    key: 'ANFITEATRO',
    points: '734,352 945,352 945,575 734,575',
    labelX: 842,
    labelY: 556,
    titleLine1: 'Anfiteatro e Palestra',
  },
];

export const PompeiSchematicMap: React.FC<PompeiSchematicMapProps> = ({
  tappe,
  filteredTappe,
  selectedZona,
  activeNumero,
  listenedSet,
  onSelectZona,
  onSelectStop,
}) => {
  const [showAllPins, setShowAllPins] = useState(false);

  const zoneCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const z of ZONE_LIST) {
      counts[z.key] = 0;
    }
    for (const t of tappe) {
      counts[t.zonaKey] = (counts[t.zonaKey] || 0) + 1;
    }
    return counts;
  }, [tappe]);

  // Show all filtered pins when a specific zone/search is selected or toggle is enabled;
  // otherwise show iconic landmarks + active stop to keep the city overview legible.
  const visiblePins = useMemo(() => {
    if (showAllPins || selectedZona !== 'TUTTE' || filteredTappe.length <= 28) {
      return filteredTappe;
    }
    const keySet = new Set(TAPPE_PRINCIPALI_NUMERI);
    // Add a few extra landmarks for balanced coverage across all 6 zones
    [1, 7, 17, 25, 31, 51, 54, 59, 65, 78, 83, 90, 93, 96].forEach((n) => keySet.add(n));
    if (activeNumero !== null) keySet.add(activeNumero);
    return filteredTappe.filter((t) => keySet.has(t.numero));
  }, [activeNumero, filteredTappe, selectedZona, showAllPins]);

  const activeZoneMeta = ZONE_LIST.find((z) => z.key === selectedZona) || ZONE_LIST[0];

  return (
    <div className="bg-white border border-stone-border rounded-3xl overflow-hidden">
      {/* Map Header */}
      <div className="px-4 sm:px-5 py-3 border-b border-stone-border flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-obsidian truncate">
            Pianta schematica: {activeZoneMeta.label}
          </h3>
          <p className="text-xs text-slate-ink truncate">
            Tocca una zona per filtrare o un numero per avviare l&apos;audio
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAllPins((v) => !v)}
          className="min-h-[36px] px-3 py-1 rounded-xl border border-stone-border bg-travertine hover:bg-limestone text-xs font-semibold text-obsidian flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
        >
          {showAllPins ? (
            <>
              <EyeOff className="w-3.5 h-3.5 text-slate-ink" aria-hidden="true" />
              <span>Solo principali</span>
            </>
          ) : (
            <>
              <Eye className="w-3.5 h-3.5 text-pompeian" aria-hidden="true" />
              <span className="tabular-nums">Tutti i pin ({filteredTappe.length})</span>
            </>
          )}
        </button>
      </div>

      {/* Interactive Architectural SVG Plan */}
      <div className="p-2.5 sm:p-4 bg-travertine/70">
        <svg
          viewBox="0 0 1000 600"
          role="img"
          aria-label="Mappa schematica interattiva degli Scavi di Pompei divisa per zone archeologiche"
          className="w-full h-auto rounded-2xl border border-stone-border bg-[#F4F0E6] select-none touch-manipulation"
        >
          {/* Subtle Archaeological Grid */}
          <defs>
            <pattern id="pompei-grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path
                d="M 50 0 L 0 0 0 50"
                fill="none"
                stroke="#E4DEC9"
                strokeWidth="0.7"
              />
            </pattern>
          </defs>
          <rect width="1000" height="600" fill="url(#pompei-grid)" />

          {/* Ancient City Wall Outline (Pompeii Perimeter) */}
          <path
            d="M 255,148 L 375,105 L 520,102 L 680,108 L 875,210 L 945,355 L 935,485 L 810,525 L 555,515 L 415,500 L 252,438 L 245,305 Z"
            fill="#FAF8F2"
            stroke="#C4B9A5"
            strokeWidth="3"
            strokeDasharray="8 5"
          />

          {/* Clickable Macro-Zones */}
          {ZONE_POLYGONS.map((poly) => {
            const meta = MAP_ZONES_MAP[poly.key];
            const isSelected = selectedZona === poly.key;
            const isMuted =
              selectedZona !== 'TUTTE' && selectedZona !== 'TERME' && !isSelected;

            return (
              <g
                key={poly.key}
                onClick={() => onSelectZona(isSelected ? 'TUTTE' : poly.key)}
                role="button"
                tabIndex={0}
                aria-label={`Filtra zona ${meta.label} (${zoneCounts[poly.key] || 0} tappe)`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectZona(isSelected ? 'TUTTE' : poly.key);
                  }
                }}
                className="cursor-pointer transition-opacity focus:outline-none"
                style={{ opacity: isMuted ? 0.42 : 1 }}
              >
                <polygon
                  points={poly.points}
                  fill={meta.fillTint}
                  fillOpacity={isSelected ? 0.92 : 0.72}
                  stroke={isSelected ? meta.color : '#CFC5B4'}
                  strokeWidth={isSelected ? 3 : 1.5}
                />
                <text
                  x={poly.labelX}
                  y={poly.labelY}
                  textAnchor="middle"
                  fill={isSelected ? meta.color : '#3E3832'}
                  fontSize="14"
                  fontWeight="700"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  {poly.titleLine1}
                </text>
                {poly.titleLine2 && (
                  <text
                    x={poly.labelX}
                    y={poly.labelY + 17}
                    textAnchor="middle"
                    fill={isSelected ? meta.color : '#3E3832'}
                    fontSize="14"
                    fontWeight="700"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {poly.titleLine2}
                  </text>
                )}
              </g>
            );
          })}

          {/* Ancient Roman Roads (Decumani & Cardini) */}
          <g stroke="#D9CEBC" strokeWidth="5" strokeLinecap="round" fill="none" pointerEvents="none">
            {/* Via dell'Abbondanza (East-West axis) */}
            <path d="M 255,356 L 455,356 L 760,342 L 895,380" />
            {/* Via di Nola / Via delle Terme */}
            <path d="M 285,274 L 685,262 L 850,235" />
            {/* Via Stabiana (North-South axis) */}
            <path d="M 520,108 L 516,356 L 542,505" />
            {/* Via dei Sepolcri (NW toward Villa dei Misteri) */}
            <path d="M 255,152 L 105,78" />
          </g>

          {/* Road & Gate Labels */}
          <g
            fill="#7B7166"
            fontSize="10"
            fontWeight="600"
            fontFamily="Plus Jakarta Sans, sans-serif"
            pointerEvents="none"
          >
            <text x="588" y="348">VIA DELL&apos;ABBONDANZA</text>
            <text x="524" y="205" transform="rotate(90 524,205)">VIA STABIANA</text>
            <text x="208" y="370">Porta Marina</text>
            <text x="90" y="64">Villa dei Misteri</text>
            <text x="892" y="394">Anfiteatro</text>
          </g>

          {/* Numbered Stop Pins */}
          {visiblePins.map((stop) => {
            const isActive = activeNumero === stop.numero;
            const isListened = listenedSet.has(stop.numero);
            const zoneColor = MAP_ZONES_MAP[stop.zonaKey]?.color || '#961B23';
            const radius = isActive ? 15 : 12;

            return (
              <g
                key={stop.numero}
                transform={`translate(${stop.mapX}, ${stop.mapY})`}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectStop(stop.numero);
                }}
                role="button"
                tabIndex={0}
                aria-label={`Tappa ${stop.numero}: ${stop.titolo} (${stop.zona})`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    e.stopPropagation();
                    onSelectStop(stop.numero);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <title>
                  #{stop.numero} · {stop.titolo} ({stop.zona})
                </title>
                {isActive && (
                  <circle
                    r={20}
                    fill="none"
                    stroke="#961B23"
                    strokeWidth="2.5"
                    strokeOpacity="0.45"
                  />
                )}
                <circle
                  r={radius}
                  fill={isActive ? '#961B23' : isListened ? '#3E3832' : '#FFFFFF'}
                  stroke={isActive ? '#FFFFFF' : zoneColor}
                  strokeWidth={isActive ? 2.5 : 2}
                />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={isActive || isListened ? '#FFFFFF' : '#171411'}
                  fontSize={isActive ? '11' : '10'}
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {stop.numero}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Compact Legend Strip */}
      <div className="px-4 sm:px-5 py-2.5 border-t border-stone-border bg-white flex flex-wrap items-center justify-between gap-3 text-xs text-slate-ink">
        <div className="flex flex-wrap items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-white border-2 border-pompeian inline-block" />
            <span>Da visitare</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#3E3832] inline-block" />
            <span>Già ascoltata</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-pompeian inline-block" />
            <span>Tappa attiva</span>
          </span>
        </div>
        {selectedZona !== 'TUTTE' && (
          <button
            type="button"
            onClick={() => onSelectZona('TUTTE')}
            className="font-semibold text-pompeian hover:underline"
          >
            Mostra tutta Pompei
          </button>
        )}
      </div>
    </div>
  );
};
