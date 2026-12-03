import React from 'react';
import { Clock, Play, Trash2 } from 'lucide-react';
import { CronologiaVoce, TappaGuida } from '../types/guide';

interface HistoryPanelProps {
  cronologia: CronologiaVoce[];
  tappe: TappaGuida[];
  activeNumero: number | null;
  onSelectNumero: (numero: number, triggerPlay?: boolean) => void;
  onClearHistory: () => void;
}

function formatTimeAgo(ts: number): string {
  const date = new Date(ts);
  const now = new Date();
  const isToday = date.toDateString() === now.toDateString();
  const timeStr = date.toLocaleTimeString('it-IT', {
    hour: '2-digit',
    minute: '2-digit',
  });
  if (isToday) return `Oggi, ${timeStr}`;
  return `${date.toLocaleDateString('it-IT', { day: '2-digit', month: 'short' })}, ${timeStr}`;
}

export const HistoryPanel: React.FC<HistoryPanelProps> = ({
  cronologia,
  tappe,
  activeNumero,
  onSelectNumero,
  onClearHistory,
}) => {
  const resolvedItems = cronologia
    .map((entry) => {
      const stop = tappe.find((t) => t.numero === entry.numero);
      return stop ? { entry, stop } : null;
    })
    .filter((item): item is { entry: CronologiaVoce; stop: TappaGuida } => Boolean(item));

  return (
    <section className="bg-white border border-stone-border rounded-3xl overflow-hidden">
      <div className="p-5 sm:p-6 border-b border-stone-border flex items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-bold text-obsidian">
            Cronologia ascolti
          </h2>
          <p className="text-xs text-slate-ink mt-0.5">
            Riprendi rapidamente le ultime tappe visitate
          </p>
        </div>

        {resolvedItems.length > 0 && (
          <button
            type="button"
            onClick={onClearHistory}
            className="min-h-[40px] px-3 py-1.5 rounded-xl border border-stone-border bg-travertine hover:bg-limestone text-xs font-semibold text-slate-ink hover:text-pompeian flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Svuota</span>
          </button>
        )}
      </div>

      {resolvedItems.length === 0 ? (
        <div className="p-8 text-center space-y-2">
          <div className="w-11 h-11 rounded-2xl bg-travertine border border-stone-border text-slate-ink flex items-center justify-center mx-auto">
            <Clock className="w-5 h-5" aria-hidden="true" />
          </div>
          <p className="text-sm font-semibold text-obsidian pt-1">
            Nessuna tappa ascoltata finora
          </p>
          <p className="text-xs text-slate-ink max-w-xs mx-auto leading-relaxed">
            Inserisci un numero sul tastierino o avvia una scheda dal catalogo: comparirà qui per
            essere ripresa con un tocco.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-stone-border/80">
          {resolvedItems.map(({ entry, stop }) => {
            const isActive = activeNumero === stop.numero;
            return (
              <button
                key={`${stop.numero}-${entry.timestamp}`}
                type="button"
                onClick={() => onSelectNumero(stop.numero, true)}
                className={`w-full text-left px-4 sm:px-6 py-3.5 min-h-[64px] flex items-center justify-between gap-3 transition-colors ${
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
                    {String(stop.numero).padStart(2, '0')}
                  </span>

                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-xs text-slate-ink">
                      <span className="truncate">{stop.regio}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums shrink-0">
                        {formatTimeAgo(entry.timestamp)}
                      </span>
                    </div>
                    <p className="text-[15px] font-semibold text-obsidian truncate mt-0.5">
                      {stop.titolo}
                    </p>
                  </div>
                </div>

                <span className="w-10 h-10 rounded-xl bg-travertine border border-stone-border text-pompeian flex items-center justify-center shrink-0">
                  <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
};
