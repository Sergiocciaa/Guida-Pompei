import React, { useMemo } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Delete,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { TappaEnriched } from '../types/guide';
import { MAP_ZONES_MAP } from '../data/pompeiZones';
import { TAPPE_PRINCIPALI_NUMERI } from '../data/pompeiGuide';

interface KeypadPanelProps {
  tappe: TappaEnriched[];
  inputValue: string;
  onInputChange: (val: string) => void;
  onSelectNumero: (numero: number, triggerPlay?: boolean) => void;
  onSubmitNotFound: (numero: number) => void;
  notFoundNumero: number | null;
  activeNumero: number | null;
  autoplay: boolean;
  onToggleAutoplay: () => void;
  listenedSet: Set<number>;
  onOpenExplore: () => void;
}

export const KeypadPanel: React.FC<KeypadPanelProps> = ({
  tappe,
  inputValue,
  onInputChange,
  onSelectNumero,
  onSubmitNotFound,
  notFoundNumero,
  activeNumero,
  autoplay,
  onToggleAutoplay,
  listenedSet,
  onOpenExplore,
}) => {
  const parsedNumber = inputValue ? parseInt(inputValue, 10) : null;

  const matchedByNumber = useMemo(() => {
    if (parsedNumber === null || Number.isNaN(parsedNumber)) return null;
    return tappe.find((t) => t.numero === parsedNumber) || null;
  }, [tappe, parsedNumber]);

  const nearestSuggestions = useMemo(() => {
    if (notFoundNumero === null) return [];
    return [...tappe]
      .sort((a, b) => Math.abs(a.numero - notFoundNumero) - Math.abs(b.numero - notFoundNumero))
      .slice(0, 4);
  }, [notFoundNumero, tappe]);

  const quickHighlights = useMemo(() => {
    const highlights = TAPPE_PRINCIPALI_NUMERI.map((n) => tappe.find((t) => t.numero === n)).filter(
      (t): t is TappaEnriched => Boolean(t)
    );
    if (highlights.length > 0) return highlights.slice(0, 5);
    return tappe.slice(0, 5);
  }, [tappe]);

  const handleDigit = (digit: string) => {
    if (inputValue.length >= 4) return;
    const next = inputValue === '0' ? digit : `${inputValue}${digit}`;
    onInputChange(next);
  };

  const handleBackspace = () => {
    onInputChange(inputValue.slice(0, -1));
  };

  const handleClear = () => {
    onInputChange('');
  };

  const handleGo = () => {
    if (parsedNumber === null || Number.isNaN(parsedNumber)) return;
    if (matchedByNumber) {
      onSelectNumero(matchedByNumber.numero, autoplay);
    } else {
      onSubmitNotFound(parsedNumber);
    }
  };

  const handleDirectInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = e.target.value.replace(/\D/g, '').slice(0, 4);
    onInputChange(cleaned);
  };

  const minNum = tappe[0]?.numero ?? 1;
  const maxNum = tappe[tappe.length - 1]?.numero ?? tappe.length;

  return (
    <div className="space-y-4">
      {/* Tactile High-Contrast Outdoor Keypad Card */}
      <div className="bg-white border border-stone-border rounded-3xl p-4 sm:p-5">
        {/* Top Row: Range Hint + Autoplay Switch */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs font-semibold text-slate-ink tabular-nums">
            Tappe {minNum}–{maxNum}
          </span>

          <button
            type="button"
            onClick={onToggleAutoplay}
            aria-pressed={autoplay}
            className="min-h-[36px] px-3 py-1 rounded-xl border border-stone-border bg-travertine hover:bg-limestone text-xs font-semibold text-obsidian flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            {autoplay ? (
              <Volume2 className="w-3.5 h-3.5 text-pompeian" aria-hidden="true" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-slate-ink" aria-hidden="true" />
            )}
            <span>Autoplay: {autoplay ? 'Attivo' : 'Off'}</span>
          </button>
        </div>

        {/* High-Contrast Display Window */}
        <div className="bg-travertine border-2 border-obsidian/15 rounded-2xl p-4 mb-4">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-slate-ink">
              Numero sul cartello degli scavi
            </span>
            {inputValue && (
              <button
                type="button"
                onClick={handleClear}
                className="text-xs font-semibold text-pompeian hover:underline min-h-[28px] px-1 whitespace-nowrap shrink-0"
              >
                Azzera
              </button>
            )}
          </div>

          <div className="mt-1.5 flex items-center justify-between gap-3">
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              aria-label="Inserisci numero della tappa"
              value={inputValue}
              onChange={handleDirectInputChange}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleGo();
              }}
              placeholder="00"
              className="w-28 bg-transparent font-mono text-[42px] leading-none font-bold tracking-tight text-obsidian tabular-nums placeholder:text-stone-border focus:outline-none"
            />
            <div className="text-right min-w-0 flex-1">
              {matchedByNumber ? (
                <div>
                  <p className="text-sm sm:text-[15px] font-bold text-obsidian truncate">
                    {matchedByNumber.titolo}
                  </p>
                  <p className="text-xs text-slate-ink truncate mt-0.5">
                    {matchedByNumber.zona} · ~{matchedByNumber.durataMinuti} min
                    {listenedSet.has(matchedByNumber.numero) ? ' · Già ascoltata' : ''}
                  </p>
                </div>
              ) : parsedNumber !== null ? (
                <p className="text-xs font-semibold text-pompeian">
                  Numero non presente — tocca Conferma per i numeri vicini
                </p>
              ) : (
                <p className="text-xs text-slate-ink">
                  Digita il numero dalla mappa o dal segnavia
                </p>
              )}
            </div>
          </div>
        </div>

        {/* 3x4 Large Outdoor Numeric Keypad */}
        <div className="grid grid-cols-3 gap-2.5" role="group" aria-label="Tastierino numerico">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
            <button
              key={digit}
              type="button"
              onClick={() => handleDigit(digit)}
              className="h-[60px] sm:h-16 rounded-2xl bg-travertine hover:bg-limestone active:scale-[0.97] border border-obsidian/15 font-mono text-2xl font-bold text-obsidian tabular-nums flex items-center justify-center transition-all select-none focus-visible:outline-2 focus-visible:outline-pompeian"
            >
              {digit}
            </button>
          ))}

          <button
            type="button"
            onClick={handleBackspace}
            disabled={!inputValue}
            aria-label="Cancella ultima cifra"
            className="h-[60px] sm:h-16 rounded-2xl bg-travertine hover:bg-limestone active:scale-[0.97] disabled:opacity-40 border border-obsidian/15 text-obsidian flex items-center justify-center transition-all select-none focus-visible:outline-2 focus-visible:outline-pompeian"
          >
            <Delete className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={() => handleDigit('0')}
            className="h-[60px] sm:h-16 rounded-2xl bg-travertine hover:bg-limestone active:scale-[0.97] border border-obsidian/15 font-mono text-2xl font-bold text-obsidian tabular-nums flex items-center justify-center transition-all select-none focus-visible:outline-2 focus-visible:outline-pompeian"
          >
            0
          </button>

          <button
            type="button"
            onClick={handleGo}
            disabled={!inputValue}
            className="h-[60px] sm:h-16 rounded-2xl bg-pompeian hover:bg-pompeian-hover active:scale-[0.97] disabled:opacity-40 text-white font-bold text-[15px] flex items-center justify-center gap-2 transition-all select-none whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pompeian"
          >
            <Play className="w-4 h-4 fill-current" aria-hidden="true" />
            <span>{autoplay ? 'Ascolta' : 'Apri'}</span>
          </button>
        </div>
      </div>

      {/* Clear Not-Found Warning + Nearest Available Numbers */}
      {notFoundNumero !== null && (
        <section
          aria-live="polite"
          className="bg-white border border-pompeian/35 rounded-3xl p-4 sm:p-5 space-y-4"
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-2xl bg-pompeian-soft text-pompeian flex items-center justify-center shrink-0">
              <AlertCircle className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-obsidian">
                Tappa #{notFoundNumero} non trovata
              </h3>
              <p className="text-xs sm:text-sm text-slate-ink mt-0.5 leading-relaxed">
                Le tappe disponibili vanno da {minNum} a {maxNum}. Ecco i numeri più vicini a{' '}
                {notFoundNumero}:
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {nearestSuggestions.map((item) => (
              <button
                key={item.numero}
                type="button"
                onClick={() => onSelectNumero(item.numero, true)}
                className="text-left p-3 min-h-[56px] rounded-2xl border border-stone-border bg-travertine hover:bg-limestone flex items-center justify-between gap-2.5 transition-colors"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-xs text-slate-ink">
                    <span className="font-mono font-bold text-pompeian tabular-nums">
                      #{item.numero}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{item.zona}</span>
                  </div>
                  <p className="text-sm font-semibold text-obsidian truncate mt-0.5">
                    {item.titolo}
                  </p>
                </div>
                <Play className="w-4 h-4 text-pompeian shrink-0" aria-hidden="true" />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Iconic Quick Landmarks */}
      <div className="pt-1">
        <div className="flex items-center justify-between gap-2 mb-2 px-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-ink">
            <Sparkles className="w-3.5 h-3.5 text-pompeian" aria-hidden="true" />
            <span>Tappe principali</span>
          </div>
          <button
            type="button"
            onClick={onOpenExplore}
            className="lg:hidden text-xs font-semibold text-pompeian hover:underline"
          >
            Vedi mappa e tutte →
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {quickHighlights.map((t) => {
            const isActive = activeNumero === t.numero;
            const isListened = listenedSet.has(t.numero);
            const zoneColor = MAP_ZONES_MAP[t.zonaKey]?.color || '#575048';
            return (
              <button
                key={t.numero}
                type="button"
                onClick={() => onSelectNumero(t.numero, autoplay)}
                className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-left transition-all flex items-center gap-2 ${
                  isActive
                    ? 'bg-obsidian text-white border-obsidian'
                    : 'bg-white text-obsidian border-stone-border hover:bg-limestone'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: isActive ? '#FFFFFF' : zoneColor }}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs font-bold tabular-nums opacity-80">
                  {t.numero}
                </span>
                <span className="text-[13px] font-semibold truncate max-w-[155px]">
                  {t.titolo}
                </span>
                {isListened && (
                  <CheckCircle2
                    className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-white/80' : 'text-emerald-700'}`}
                    aria-label="Già ascoltata"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
