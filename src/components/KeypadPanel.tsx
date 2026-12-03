import React, { useMemo } from 'react';
import { Delete, Play, Search, X, Sparkles } from 'lucide-react';
import { TappaGuida } from '../types/guide';
import { REGIO_META, TAPPE_PRINCIPALI_NUMERI } from '../data/pompeiGuide';

interface KeypadPanelProps {
  tappe: TappaGuida[];
  inputValue: string;
  onInputChange: (val: string) => void;
  searchQuery: string;
  onSearchQueryChange: (val: string) => void;
  onSelectNumero: (numero: number, triggerPlay?: boolean) => void;
  onSubmitNotFound: (numero: number) => void;
  activeNumero: number | null;
}

export const KeypadPanel: React.FC<KeypadPanelProps> = ({
  tappe,
  inputValue,
  onInputChange,
  searchQuery,
  onSearchQueryChange,
  onSelectNumero,
  onSubmitNotFound,
  activeNumero,
}) => {
  const parsedNumber = inputValue ? parseInt(inputValue, 10) : null;

  const matchedByNumber = useMemo(() => {
    if (parsedNumber === null || Number.isNaN(parsedNumber)) return null;
    return tappe.find((t) => t.numero === parsedNumber) || null;
  }, [tappe, parsedNumber]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return tappe
      .filter((t) => {
        const numMatch = String(t.numero) === q || t.numeroMappa === q;
        const titleMatch = t.titolo.toLowerCase().includes(q);
        const regioMatch = t.regio.toLowerCase().includes(q);
        const textMatch = t.testo_spiegazione.toLowerCase().includes(q);
        const curMatch = t.curiosita?.toLowerCase().includes(q);
        return numMatch || titleMatch || regioMatch || textMatch || curMatch;
      })
      .slice(0, 6);
  }, [tappe, searchQuery]);

  const quickHighlights = useMemo(() => {
    const highlights = TAPPE_PRINCIPALI_NUMERI.map((n) => tappe.find((t) => t.numero === n)).filter(
      (t): t is TappaGuida => Boolean(t)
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
      onSelectNumero(matchedByNumber.numero, true);
    } else {
      onSubmitNotFound(parsedNumber);
    }
  };

  const handleDirectInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = e.target.value.replace(/\D/g, '').slice(0, 4);
    onInputChange(cleaned);
  };

  return (
    <div className="space-y-4">
      {/* Keyword & Number Quick Search */}
      <div className="relative">
        <label htmlFor="pompei-search" className="sr-only">
          Cerca per numero o parola chiave
        </label>
        <div className="flex items-center bg-white border border-stone-border rounded-2xl px-3.5 min-h-[48px] focus-within:border-pompeian focus-within:ring-2 focus-within:ring-pompeian/15 transition-all">
          <Search className="w-5 h-5 text-slate-ink shrink-0 mr-2.5" aria-hidden="true" />
          <input
            id="pompei-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            placeholder="Cerca tappa, es. terme, fauno, 12..."
            className="w-full bg-transparent text-[15px] text-obsidian placeholder:text-slate-ink/70 focus:outline-none py-2.5"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchQueryChange('')}
              aria-label="Cancella ricerca"
              className="min-w-[36px] min-h-[36px] flex items-center justify-center text-slate-ink hover:text-obsidian rounded-lg"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Instant Search Results */}
        {searchQuery.trim().length > 0 && (
          <div className="mt-2 bg-white border border-stone-border rounded-2xl divide-y divide-stone-border/70 overflow-hidden shadow-sm">
            {searchResults.length === 0 ? (
              <p className="px-4 py-3.5 text-sm text-slate-ink">
                Nessun risultato per &ldquo;{searchQuery}&rdquo;.
              </p>
            ) : (
              searchResults.map((t) => (
                <button
                  key={t.numero}
                  type="button"
                  onClick={() => {
                    onSelectNumero(t.numero, true);
                    onSearchQueryChange('');
                  }}
                  className="w-full text-left px-4 py-3 min-h-[56px] flex items-center justify-between gap-3 hover:bg-travertine active:bg-limestone transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-slate-ink">
                      <span className="font-mono font-bold text-pompeian tabular-nums">
                        #{String(t.numero).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{t.regio}</span>
                    </div>
                    <p className="text-[15px] font-semibold text-obsidian truncate mt-0.5">
                      {t.titolo}
                    </p>
                  </div>
                  <Play className="w-4 h-4 text-pompeian shrink-0" aria-hidden="true" />
                </button>
              ))
            )}
          </div>
        )}
      </div>

      {/* Tactile Outdoor Keypad Card */}
      <div className="bg-white border border-stone-border rounded-3xl p-4 sm:p-5">
        {/* Display Window */}
        <div className="bg-travertine border border-stone-border rounded-2xl p-3.5 mb-4">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-slate-ink">
              Numero tappa (1–{tappe.length})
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

          <div className="mt-1 flex items-baseline justify-between gap-3">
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
              className="w-28 bg-transparent font-mono text-4xl font-bold tracking-tight text-obsidian tabular-nums placeholder:text-stone-border focus:outline-none"
            />
            <div className="text-right min-w-0 flex-1">
              {matchedByNumber ? (
                <div>
                  <p className="text-sm font-semibold text-obsidian truncate">
                    {matchedByNumber.titolo}
                  </p>
                  <p className="text-xs text-slate-ink truncate">
                    {matchedByNumber.regio}
                    {matchedByNumber.numeroMappa
                      ? ` · Mappa n. ${matchedByNumber.numeroMappa}`
                      : ''}
                  </p>
                </div>
              ) : parsedNumber !== null ? (
                <p className="text-xs font-medium text-pompeian">
                  Numero non in elenco — premi Ascolta per suggerimenti
                </p>
              ) : (
                <p className="text-xs text-slate-ink">
                  Digita il numero dalla mappa o dal cartello
                </p>
              )}
            </div>
          </div>
        </div>

        {/* 3x4 Numeric Keypad */}
        <div className="grid grid-cols-3 gap-2.5" role="group" aria-label="Tastierino numerico">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
            <button
              key={digit}
              type="button"
              onClick={() => handleDigit(digit)}
              className="h-14 sm:h-[60px] rounded-2xl bg-travertine hover:bg-limestone active:scale-[0.97] border border-stone-border font-mono text-2xl font-bold text-obsidian tabular-nums flex items-center justify-center transition-all select-none focus-visible:outline-2 focus-visible:outline-pompeian"
            >
              {digit}
            </button>
          ))}

          <button
            type="button"
            onClick={handleBackspace}
            disabled={!inputValue}
            aria-label="Cancella ultima cifra"
            className="h-14 sm:h-[60px] rounded-2xl bg-travertine hover:bg-limestone active:scale-[0.97] disabled:opacity-40 border border-stone-border text-obsidian flex items-center justify-center transition-all select-none focus-visible:outline-2 focus-visible:outline-pompeian"
          >
            <Delete className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={() => handleDigit('0')}
            className="h-14 sm:h-[60px] rounded-2xl bg-travertine hover:bg-limestone active:scale-[0.97] border border-stone-border font-mono text-2xl font-bold text-obsidian tabular-nums flex items-center justify-center transition-all select-none focus-visible:outline-2 focus-visible:outline-pompeian"
          >
            0
          </button>

          <button
            type="button"
            onClick={handleGo}
            disabled={!inputValue}
            className="h-14 sm:h-[60px] rounded-2xl bg-pompeian hover:bg-pompeian-hover active:scale-[0.97] disabled:opacity-40 text-white font-semibold text-[15px] flex items-center justify-center gap-2 transition-all select-none whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pompeian"
          >
            <Play className="w-4 h-4 fill-current" aria-hidden="true" />
            <span>Ascolta</span>
          </button>
        </div>
      </div>

      {/* Iconic Quick Stops */}
      <div className="pt-1">
        <div className="flex items-center gap-1.5 text-xs font-medium text-slate-ink mb-2 px-1">
          <Sparkles className="w-3.5 h-3.5 text-pompeian" aria-hidden="true" />
          <span>Tappe principali</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {quickHighlights.map((t) => {
            const isActive = activeNumero === t.numero;
            const regioColor = REGIO_META[t.regioKey || 'ALTRO']?.color || '#575048';
            return (
              <button
                key={t.numero}
                type="button"
                onClick={() => onSelectNumero(t.numero, true)}
                className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-left transition-all flex items-center gap-2 ${
                  isActive
                    ? 'bg-obsidian text-white border-obsidian'
                    : 'bg-white text-obsidian border-stone-border hover:bg-limestone'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: isActive ? '#FFFFFF' : regioColor }}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs font-bold tabular-nums opacity-80">
                  {t.numero}
                </span>
                <span className="text-[13px] font-semibold truncate max-w-[155px]">
                  {t.titolo}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
