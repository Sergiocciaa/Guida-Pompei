import React, { useMemo, useState } from 'react';
import { CheckCircle2, Map as MapIcon, Play, Search, Volume2, X } from 'lucide-react';
import { TappaEnriched, ZonaPompeiKey } from '../types/guide';
import { MAP_ZONES_MAP, matchesZonaFilter, ZONE_LIST } from '../data/pompeiZones';
import { PompeiSchematicMap } from './PompeiSchematicMap';

export type VisitFilter = 'tutte' | 'da_visitare' | 'ascoltate';

interface ExplorePanelProps {
  tappe: TappaEnriched[];
  activeNumero: number | null;
  isPlaying: boolean;
  listenedSet: Set<number>;
  onSelectNumero: (numero: number, triggerPlay?: boolean) => void;
  onExpandPlayer: (numero: number) => void;
}

export const ExplorePanel: React.FC<ExplorePanelProps> = ({
  tappe,
  activeNumero,
  isPlaying,
  listenedSet,
  onSelectNumero,
  onExpandPlayer,
}) => {
  const [selectedZona, setSelectedZona] = useState<ZonaPompeiKey>('TUTTE');
  const [visitFilter, setVisitFilter] = useState<VisitFilter>('tutte');
  const [searchText, setSearchText] = useState('');
  const [showMap, setShowMap] = useState(true);

  const zoneCounts = useMemo(() => {
    const counts: Record<ZonaPompeiKey, number> = {
      TUTTE: tappe.length,
      FORO: 0,
      ABBONDANZA: 0,
      TEATRI: 0,
      ANFITEATRO: 0,
      TERME: 0,
      NORD_DOMUS: 0,
      VILLE_SUBURBANE: 0,
    };
    for (const t of tappe) {
      counts[t.zonaKey] = (counts[t.zonaKey] || 0) + 1;
      if (t.isTerme) counts.TERME += 1;
    }
    return counts;
  }, [tappe]);

  const filteredStops = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return tappe.filter((t) => {
      if (!matchesZonaFilter(t, selectedZona)) return false;

      const isListened = listenedSet.has(t.numero);
      if (visitFilter === 'ascoltate' && !isListened) return false;
      if (visitFilter === 'da_visitare' && isListened) return false;

      if (!q) return true;
      return (
        String(t.numero) === q ||
        t.numeroMappa === q ||
        t.titolo.toLowerCase().includes(q) ||
        t.zona.toLowerCase().includes(q) ||
        t.regio_insula.toLowerCase().includes(q) ||
        t.testo_spiegazione.toLowerCase().includes(q) ||
        (t.curiosita?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [tappe, selectedZona, visitFilter, searchText, listenedSet]);

  const listenedCount = useMemo(
    () => tappe.filter((t) => listenedSet.has(t.numero)).length,
    [tappe, listenedSet]
  );

  return (
    <div className="space-y-4">
      {/* Search + Zone Chips + Visit Filter Card */}
      <section className="bg-white border border-stone-border rounded-3xl p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-obsidian">
              Esplora per zone e mappa
            </h2>
            <p className="text-xs text-slate-ink mt-0.5 tabular-nums">
              {filteredStops.length} tappe visibili · {listenedCount}/{tappe.length} già ascoltate
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowMap((v) => !v)}
            className="min-h-[38px] px-3 py-1.5 rounded-xl border border-stone-border bg-travertine hover:bg-limestone text-xs font-semibold text-obsidian flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
          >
            <MapIcon className="w-3.5 h-3.5 text-pompeian" aria-hidden="true" />
            <span>{showMap ? 'Nascondi mappa' : 'Mostra mappa'}</span>
          </button>
        </div>

        {/* Instant Text Search Bar */}
        <div className="flex items-center bg-travertine border border-stone-border rounded-2xl px-3.5 min-h-[46px] focus-within:border-pompeian focus-within:ring-2 focus-within:ring-pompeian/15 transition-all">
          <Search className="w-4 h-4 text-slate-ink shrink-0 mr-2.5" aria-hidden="true" />
          <input
            type="search"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Cerca numero, monumento o parola (es. mosaico, panificio, terme)..."
            aria-label="Cerca tra le tappe"
            className="w-full bg-transparent text-sm text-obsidian placeholder:text-slate-ink/70 focus:outline-none py-2"
          />
          {searchText && (
            <button
              type="button"
              onClick={() => setSearchText('')}
              aria-label="Cancella ricerca"
              className="min-w-[36px] min-h-[36px] flex items-center justify-center text-slate-ink hover:text-obsidian"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Scrollable Horizontal Zone Filter Chips */}
        <div
          className="flex items-center gap-1.5 overflow-x-auto pb-1 -mx-1 px-1"
          role="tablist"
          aria-label="Filtra per zona archeologica"
        >
          {ZONE_LIST.map((zone) => {
            const count = zoneCounts[zone.key] || 0;
            if (zone.key !== 'TUTTE' && count === 0) return null;
            const active = selectedZona === zone.key;
            return (
              <button
                key={zone.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedZona(zone.key)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-obsidian text-white border-obsidian'
                    : 'bg-travertine text-obsidian border-stone-border hover:bg-limestone'
                }`}
              >
                {zone.key !== 'TUTTE' && (
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: active ? '#FFFFFF' : zone.color }}
                    aria-hidden="true"
                  />
                )}
                <span>{zone.label}</span>
                <span className={`tabular-nums ${active ? 'text-white/75' : 'text-slate-ink'}`}>
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Visited Status Filter */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
          <div
            className="inline-flex items-center gap-1 p-1 bg-travertine border border-stone-border rounded-xl"
            role="group"
            aria-label="Filtra per stato di visita"
          >
            {(
              [
                { id: 'tutte', label: 'Tutte' },
                { id: 'da_visitare', label: 'Da visitare' },
                { id: 'ascoltate', label: 'Già ascoltate' },
              ] as const
            ).map((opt) => {
              const active = visitFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setVisitFilter(opt.id)}
                  className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-obsidian border border-stone-border shadow-2xs'
                      : 'text-slate-ink hover:text-obsidian'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {(selectedZona !== 'TUTTE' || visitFilter !== 'tutte' || searchText.trim() !== '') && (
            <button
              type="button"
              onClick={() => {
                setSelectedZona('TUTTE');
                setVisitFilter('tutte');
                setSearchText('');
              }}
              className="text-xs font-semibold text-pompeian hover:underline whitespace-nowrap"
            >
              Reimposta filtri
            </button>
          )}
        </div>
      </section>

      {/* Interactive Schematic Pompeii Map */}
      {showMap && (
        <PompeiSchematicMap
          tappe={tappe}
          filteredTappe={filteredStops}
          selectedZona={selectedZona}
          activeNumero={activeNumero}
          listenedSet={listenedSet}
          onSelectZona={setSelectedZona}
          onSelectStop={(num) => onSelectNumero(num, true)}
        />
      )}

      {/* Filtered Stop Cards List */}
      <section className="bg-white border border-stone-border rounded-3xl overflow-hidden">
        {filteredStops.length === 0 ? (
          <div className="p-8 text-center space-y-3">
            <p className="text-sm font-semibold text-obsidian">
              Nessuna tappa corrisponde ai filtri attuali.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedZona('TUTTE');
                setVisitFilter('tutte');
                setSearchText('');
              }}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-travertine border border-stone-border text-xs font-semibold text-pompeian hover:bg-limestone"
            >
              Mostra tutte le tappe
            </button>
          </div>
        ) : (
          <div className="divide-y divide-stone-border/80">
            {filteredStops.map((item) => {
              const isActive = activeNumero === item.numero;
              const isListened = listenedSet.has(item.numero);
              const zoneColor = MAP_ZONES_MAP[item.zonaKey]?.color || '#961B23';

              return (
                <div
                  key={item.numero}
                  className={`px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 transition-colors ${
                    isActive ? 'bg-pompeian-soft/65' : 'hover:bg-travertine'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onExpandPlayer(item.numero)}
                    className="flex-1 min-w-0 text-left flex items-center gap-3.5 min-h-[52px]"
                  >
                    <span
                      className={`w-11 h-11 rounded-xl font-mono text-base font-bold tabular-nums flex items-center justify-center shrink-0 border ${
                        isActive
                          ? 'bg-pompeian text-white border-pompeian'
                          : 'bg-travertine text-obsidian border-stone-border'
                      }`}
                    >
                      {String(item.numero).padStart(2, '0')}
                    </span>

                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-[15px] font-semibold truncate ${
                          isActive ? 'text-pompeian' : 'text-obsidian'
                        }`}
                      >
                        {item.titolo}
                      </p>

                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-ink mt-0.5">
                        <span className="font-medium" style={{ color: zoneColor }}>
                          {item.zona}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{item.regio_insula}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums shrink-0">{item.durataMinuti} min</span>
                        {isListened && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 text-emerald-800 font-medium">
                              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Già ascoltata</span>
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectNumero(item.numero, true)}
                    aria-label={`Riproduci tappa ${item.numero}: ${item.titolo}`}
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-all active:scale-95 ${
                      isActive
                        ? 'bg-pompeian text-white'
                        : 'bg-travertine hover:bg-limestone text-pompeian border border-stone-border'
                    }`}
                  >
                    {isActive && isPlaying ? (
                      <Volume2 className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
