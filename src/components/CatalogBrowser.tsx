import React, { useMemo, useState } from 'react';
import { Play, Search, Volume2, X } from 'lucide-react';
import { TappaGuida } from '../types/guide';
import { REGIO_META } from '../data/pompeiGuide';

interface CatalogBrowserProps {
  tappe: TappaGuida[];
  activeNumero: number | null;
  isPlaying: boolean;
  onSelectNumero: (numero: number, triggerPlay?: boolean) => void;
}

export const CatalogBrowser: React.FC<CatalogBrowserProps> = ({
  tappe,
  activeNumero,
  isPlaying,
  onSelectNumero,
}) => {
  const [selectedRegio, setSelectedRegio] = useState<string>('TUTTE');
  const [filterText, setFilterText] = useState<string>('');

  const availableRegiones = useMemo(() => {
    const keys = new Set<string>();
    tappe.forEach((t) => {
      if (t.regioKey && t.regioKey !== 'ALTRO') {
        keys.add(t.regioKey);
      }
    });
    return Array.from(keys);
  }, [tappe]);

  const filteredStops = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    return tappe.filter((t) => {
      if (selectedRegio !== 'TUTTE' && t.regioKey !== selectedRegio) {
        return false;
      }
      if (!q) return true;
      return (
        String(t.numero) === q ||
        t.numeroMappa === q ||
        t.titolo.toLowerCase().includes(q) ||
        t.regio.toLowerCase().includes(q) ||
        t.testo_spiegazione.toLowerCase().includes(q) ||
        (t.curiosita?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [tappe, selectedRegio, filterText]);

  return (
    <section className="bg-white border border-stone-border rounded-3xl overflow-hidden">
      <div className="p-5 sm:p-6 border-b border-stone-border space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="font-serif text-2xl font-bold text-obsidian">
              Catalogo delle tappe
            </h2>
            <p className="text-xs text-slate-ink mt-0.5 tabular-nums">
              {filteredStops.length} di {tappe.length} punti d&apos;interesse disponibili
            </p>
          </div>
        </div>

        {/* Search input inside Catalog */}
        <div className="flex items-center bg-travertine border border-stone-border rounded-2xl px-3.5 min-h-[46px] focus-within:border-pompeian">
          <Search className="w-4 h-4 text-slate-ink shrink-0 mr-2.5" aria-hidden="true" />
          <input
            type="search"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="Filtra per titolo, numero o parola (es. affresco, terme)..."
            aria-label="Filtra catalogo delle tappe"
            className="w-full bg-transparent text-sm text-obsidian placeholder:text-slate-ink/70 focus:outline-none py-2"
          />
          {filterText && (
            <button
              type="button"
              onClick={() => setFilterText('')}
              aria-label="Pulisci filtro"
              className="min-w-[36px] min-h-[36px] flex items-center justify-center text-slate-ink hover:text-obsidian"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Regio Segmented Filter Bar */}
        {availableRegiones.length > 0 && (
          <div
            className="flex items-center gap-1.5 overflow-x-auto pb-1"
            role="tablist"
            aria-label="Filtra per Regio"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedRegio === 'TUTTE'}
              onClick={() => setSelectedRegio('TUTTE')}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                selectedRegio === 'TUTTE'
                  ? 'bg-obsidian text-white border-obsidian'
                  : 'bg-travertine text-slate-ink border-stone-border hover:text-obsidian'
              }`}
            >
              Tutte ({tappe.length})
            </button>
            {availableRegiones.map((key) => {
              const meta = REGIO_META[key];
              const count = tappe.filter((t) => t.regioKey === key).length;
              const isSelected = selectedRegio === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedRegio(key)}
                  className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-obsidian text-white border-obsidian'
                      : 'bg-travertine text-slate-ink border-stone-border hover:text-obsidian'
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: isSelected ? '#FFFFFF' : meta?.color || '#575048' }}
                    aria-hidden="true"
                  />
                  <span>
                    {meta?.label || `Regio ${key}`} ({count})
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Tap List Rows */}
      <div className="divide-y divide-stone-border/80">
        {filteredStops.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-sm font-medium text-obsidian">
              Nessuna tappa corrisponde ai filtri selezionati.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilterText('');
                setSelectedRegio('TUTTE');
              }}
              className="mt-3 min-h-[44px] px-4 py-2 rounded-xl bg-travertine border border-stone-border text-xs font-semibold text-pompeian hover:bg-limestone"
            >
              Mostra tutte le tappe
            </button>
          </div>
        ) : (
          filteredStops.map((item) => {
            const isActive = activeNumero === item.numero;
            const regioColor = REGIO_META[item.regioKey || 'ALTRO']?.color || '#575048';

            return (
              <button
                key={item.numero}
                type="button"
                onClick={() => onSelectNumero(item.numero, true)}
                className={`w-full text-left px-4 sm:px-6 py-3.5 min-h-[64px] flex items-center justify-between gap-3.5 transition-colors ${
                  isActive
                    ? 'bg-pompeian-soft/70'
                    : 'hover:bg-travertine active:bg-limestone'
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className={`w-11 h-11 rounded-xl font-mono text-base font-bold tabular-nums flex items-center justify-center shrink-0 border ${
                      isActive
                        ? 'bg-pompeian text-white border-pompeian'
                        : 'bg-travertine text-obsidian border-stone-border'
                    }`}
                  >
                    {String(item.numero).padStart(2, '0')}
                  </span>

                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-xs text-slate-ink">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: regioColor }}
                        aria-hidden="true"
                      />
                      <span className="font-medium truncate">{item.regio}</span>
                      {item.numeroMappa && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums shrink-0">
                            Mappa {item.numeroMappa}
                          </span>
                        </>
                      )}
                    </div>
                    <p
                      className={`text-[15px] font-semibold truncate mt-0.5 ${
                        isActive ? 'text-pompeian' : 'text-obsidian'
                      }`}
                    >
                      {item.titolo}
                    </p>
                  </div>
                </div>

                <span
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    isActive
                      ? 'bg-pompeian text-white'
                      : 'bg-travertine text-slate-ink border border-stone-border'
                  }`}
                  aria-hidden="true"
                >
                  {isActive && isPlaying ? (
                    <Volume2 className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4 fill-current" />
                  )}
                </span>
              </button>
            );
          })
        )}
      </div>
    </section>
  );
};
