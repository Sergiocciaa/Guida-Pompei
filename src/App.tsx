import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Clock,
  Grid3X3,
  Headphones,
  ListOrdered,
  Upload,
} from 'lucide-react';
import { TAPPE_POMPEI_UFFICIALI } from './data/pompeiGuide';
import { CronologiaVoce, TappaGuida } from './types/guide';
import { useSpeechGuide } from './hooks/useSpeechGuide';
import { KeypadPanel } from './components/KeypadPanel';
import { AudioStage } from './components/AudioStage';
import { CatalogBrowser } from './components/CatalogBrowser';
import { HistoryPanel } from './components/HistoryPanel';
import { GlossaryPanel } from './components/GlossaryPanel';
import { GuideImporterModal } from './components/GuideImporterModal';

type TabDestinazione = 'tastierino' | 'ascolta' | 'catalogo' | 'cronologia' | 'glossario';

const STORAGE_KEYS = {
  CUSTOM_TAPPE: 'pompei_guida_custom_tappe_v1',
  CUSTOM_SOURCE: 'pompei_guida_custom_source_v1',
  CRONOLOGIA: 'pompei_guida_cronologia_v1',
  AUTOPLAY: 'pompei_guida_autoplay_v1',
  LAST_NUMERO: 'pompei_guida_last_numero_v1',
};

function loadSavedTappe(): { tappe: TappaGuida[]; source: string | null } {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_TAPPE);
    const source = localStorage.getItem(STORAGE_KEYS.CUSTOM_SOURCE);
    if (raw) {
      const parsed = JSON.parse(raw) as TappaGuida[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return { tappe: parsed, source: source || 'Guida personalizzata' };
      }
    }
  } catch {
    // Fallback to official guide
  }
  return { tappe: TAPPE_POMPEI_UFFICIALI, source: null };
}

function loadSavedHistory(): CronologiaVoce[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CRONOLOGIA);
    if (raw) {
      const parsed = JSON.parse(raw) as CronologiaVoce[];
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Ignore invalid storage
  }
  return [];
}

function loadSavedAutoplay(): boolean {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.AUTOPLAY);
    if (raw !== null) return raw === 'true';
  } catch {
    // Ignore
  }
  return true;
}

function loadLastNumero(tappe: TappaGuida[]): number | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.LAST_NUMERO);
    if (raw) {
      const num = parseInt(raw, 10);
      if (tappe.some((t) => t.numero === num)) return num;
    }
  } catch {
    // Ignore
  }
  return tappe[0]?.numero ?? null;
}

export default function App() {
  const initialData = useMemo(() => loadSavedTappe(), []);

  const [tappe, setTappe] = useState<TappaGuida[]>(initialData.tappe);
  const [customSource, setCustomSource] = useState<string | null>(initialData.source);
  const [activeNumero, setActiveNumero] = useState<number | null>(() =>
    loadLastNumero(initialData.tappe)
  );
  const [notFoundNumero, setNotFoundNumero] = useState<number | null>(null);
  const [keypadInput, setKeypadInput] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [autoplay, setAutoplay] = useState<boolean>(() => loadSavedAutoplay());
  const [cronologia, setCronologia] = useState<CronologiaVoce[]>(() => loadSavedHistory());

  const [mobileTab, setMobileTab] = useState<TabDestinazione>('tastierino');
  const [desktopTab, setDesktopTab] = useState<Exclude<TabDestinazione, 'tastierino'>>('ascolta');
  const [isImporterOpen, setIsImporterOpen] = useState(false);

  const activeTappa = useMemo(
    () => tappe.find((t) => t.numero === activeNumero) || null,
    [tappe, activeNumero]
  );

  const speech = useSpeechGuide(notFoundNumero === null ? activeTappa : null);

  // Persist settings & history
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.AUTOPLAY, String(autoplay));
    } catch {
      // Ignore storage quota errors
    }
  }, [autoplay]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CRONOLOGIA, JSON.stringify(cronologia));
    } catch {
      // Ignore
    }
  }, [cronologia]);

  useEffect(() => {
    if (activeNumero !== null) {
      try {
        localStorage.setItem(STORAGE_KEYS.LAST_NUMERO, String(activeNumero));
      } catch {
        // Ignore
      }
    }
  }, [activeNumero]);

  const recordHistory = useCallback((numero: number) => {
    setCronologia((prev) => {
      const filtered = prev.filter((item) => item.numero !== numero);
      return [{ numero, timestamp: Date.now() }, ...filtered].slice(0, 15);
    });
  }, []);

  const handleSelectNumero = useCallback(
    (numero: number, triggerPlay = autoplay) => {
      const target = tappe.find((t) => t.numero === numero);
      if (!target) {
        speech.stop();
        setNotFoundNumero(numero);
        setMobileTab('ascolta');
        setDesktopTab('ascolta');
        return;
      }

      setNotFoundNumero(null);
      setActiveNumero(target.numero);
      setKeypadInput(String(target.numero));
      recordHistory(target.numero);
      setMobileTab('ascolta');
      setDesktopTab('ascolta');

      if (triggerPlay) {
        speech.playStop(target);
      }
    },
    [autoplay, recordHistory, speech, tappe]
  );

  const handleSubmitNotFound = useCallback(
    (numero: number) => {
      speech.stop();
      setNotFoundNumero(numero);
      setMobileTab('ascolta');
      setDesktopTab('ascolta');
    },
    [speech]
  );

  const handleApplyCustomGuide = useCallback(
    (newTappe: TappaGuida[], sourceLabel: string) => {
      speech.stop();
      setTappe(newTappe);
      setCustomSource(sourceLabel);
      setNotFoundNumero(null);
      const firstNum = newTappe[0]?.numero ?? null;
      setActiveNumero(firstNum);
      setKeypadInput('');
      setCronologia([]);
      setMobileTab('catalogo');
      setDesktopTab('catalogo');

      try {
        localStorage.setItem(STORAGE_KEYS.CUSTOM_TAPPE, JSON.stringify(newTappe));
        localStorage.setItem(STORAGE_KEYS.CUSTOM_SOURCE, sourceLabel);
      } catch {
        // Ignore quota errors
      }
    },
    [speech]
  );

  const handleResetOfficialGuide = useCallback(() => {
    speech.stop();
    setTappe(TAPPE_POMPEI_UFFICIALI);
    setCustomSource(null);
    setNotFoundNumero(null);
    setActiveNumero(TAPPE_POMPEI_UFFICIALI[0].numero);
    setKeypadInput('');
    setCronologia([]);
    setDesktopTab('ascolta');

    try {
      localStorage.removeItem(STORAGE_KEYS.CUSTOM_TAPPE);
      localStorage.removeItem(STORAGE_KEYS.CUSTOM_SOURCE);
    } catch {
      // Ignore
    }
  }, [speech]);

  const handleClearHistory = useCallback(() => {
    setCronologia([]);
  }, []);

  const isPlaying = speech.stato === 'playing';

  return (
    <div className="min-h-dvh flex flex-col bg-travertine text-obsidian">
      {/* Top Bar Contract: 3 zones, compact 52px height on mobile */}
      <header className="sticky top-0 z-30 h-[52px] sm:h-16 bg-white/95 backdrop-blur-md border-b border-stone-border">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setMobileTab('tastierino');
              setDesktopTab('ascolta');
            }}
            className="font-serif text-lg sm:text-xl font-bold tracking-tight text-obsidian whitespace-nowrap shrink-0"
          >
            Pompei AudioGuida
          </a>

          {/* Zone 2: Concise single-line desktop nav links */}
          <nav
            className="hidden lg:flex items-center gap-6 text-sm font-medium"
            aria-label="Sezioni principali"
          >
            {(
              [
                { id: 'ascolta', label: 'Ascolta' },
                { id: 'catalogo', label: `Catalogo (${tappe.length})` },
                { id: 'cronologia', label: 'Cronologia' },
                { id: 'glossario', label: 'Glossario' },
              ] as const
            ).map((nav) => {
              const active = desktopTab === nav.id;
              return (
                <button
                  key={nav.id}
                  type="button"
                  onClick={() => setDesktopTab(nav.id)}
                  className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'border-pompeian text-pompeian font-semibold'
                      : 'border-transparent text-slate-ink hover:text-obsidian'
                  }`}
                >
                  {nav.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setIsImporterOpen(true)}
              className="min-h-[38px] sm:min-h-[42px] px-3.5 sm:px-4 py-1.5 rounded-xl bg-pompeian hover:bg-pompeian-hover text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
            >
              <Upload className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{customSource ? 'Aggiorna guida' : 'Carica guida'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Workspace */}
      <main id="top" className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-24 lg:py-8">
        {/* Quiet context line when custom guide is active or showing guide scope */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-ink">
          <p>
            {customSource ? (
              <>
                Guida attiva: <span className="font-semibold text-obsidian">{customSource}</span>{' '}
                · <span className="tabular-nums">{tappe.length} tappe</span>
              </>
            ) : (
              <>
                Parco Archeologico di Pompei ·{' '}
                <span className="tabular-nums">{tappe.length} tappe ufficiali</span> (Regiones I–IX)
              </>
            )}
          </p>
          {activeTappa && mobileTab !== 'ascolta' && (
            <button
              type="button"
              onClick={() => setMobileTab('ascolta')}
              className="lg:hidden font-semibold text-pompeian hover:underline flex items-center gap-1 whitespace-nowrap"
            >
              <Headphones className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {isPlaying ? 'In ascolto: ' : 'Scheda attiva: '}#{activeTappa.numero}
              </span>
            </button>
          )}
        </div>

        {/* Desktop 2-Column Layout / Mobile Tabbed Single-Column Layout */}
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-start">
          {/* Left Column: Keypad & Quick Search (Always visible on lg:, shown on 'tastierino' on mobile) */}
          <div
            className={`lg:col-span-5 lg:sticky lg:top-24 space-y-5 ${
              mobileTab === 'tastierino' ? 'block' : 'hidden lg:block'
            }`}
          >
            <KeypadPanel
              tappe={tappe}
              inputValue={keypadInput}
              onInputChange={setKeypadInput}
              searchQuery={searchQuery}
              onSearchQueryChange={setSearchQuery}
              onSelectNumero={handleSelectNumero}
              onSubmitNotFound={handleSubmitNotFound}
              activeNumero={activeNumero}
            />

            {/* Compact Recent Shortcut on Desktop */}
            {cronologia.length > 0 && (
              <div className="hidden lg:block bg-white border border-stone-border rounded-3xl p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-ink">
                    Ultime tappe ascoltate
                  </span>
                  <button
                    type="button"
                    onClick={() => setDesktopTab('cronologia')}
                    className="text-xs font-semibold text-pompeian hover:underline"
                  >
                    Vedi tutte
                  </button>
                </div>
                <div className="space-y-1">
                  {cronologia.slice(0, 3).map((entry) => {
                    const stop = tappe.find((t) => t.numero === entry.numero);
                    if (!stop) return null;
                    return (
                      <button
                        key={stop.numero}
                        type="button"
                        onClick={() => handleSelectNumero(stop.numero, true)}
                        className="w-full text-left px-3 py-2 rounded-xl hover:bg-travertine flex items-center gap-2.5 transition-colors"
                      >
                        <span className="font-mono text-xs font-bold text-pompeian tabular-nums">
                          #{String(stop.numero).padStart(2, '0')}
                        </span>
                        <span className="text-xs font-semibold text-obsidian truncate">
                          {stop.titolo}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Active Stage / Catalog / History / Glossary */}
          <div className="lg:col-span-7">
            {/* Mobile View Switcher */}
            <div className="lg:hidden">
              {mobileTab === 'ascolta' && (
                <AudioStage
                  tappa={activeTappa}
                  notFoundNumero={notFoundNumero}
                  tappe={tappe}
                  autoplay={autoplay}
                  onToggleAutoplay={() => setAutoplay((v) => !v)}
                  onSelectNumero={handleSelectNumero}
                  speech={speech}
                />
              )}
              {mobileTab === 'catalogo' && (
                <CatalogBrowser
                  tappe={tappe}
                  activeNumero={activeNumero}
                  isPlaying={isPlaying}
                  onSelectNumero={handleSelectNumero}
                />
              )}
              {mobileTab === 'cronologia' && (
                <HistoryPanel
                  cronologia={cronologia}
                  tappe={tappe}
                  activeNumero={activeNumero}
                  onSelectNumero={handleSelectNumero}
                  onClearHistory={handleClearHistory}
                />
              )}
              {mobileTab === 'glossario' && <GlossaryPanel />}
            </div>

            {/* Desktop View Switcher */}
            <div className="hidden lg:block">
              {desktopTab === 'ascolta' && (
                <AudioStage
                  tappa={activeTappa}
                  notFoundNumero={notFoundNumero}
                  tappe={tappe}
                  autoplay={autoplay}
                  onToggleAutoplay={() => setAutoplay((v) => !v)}
                  onSelectNumero={handleSelectNumero}
                  speech={speech}
                />
              )}
              {desktopTab === 'catalogo' && (
                <CatalogBrowser
                  tappe={tappe}
                  activeNumero={activeNumero}
                  isPlaying={isPlaying}
                  onSelectNumero={handleSelectNumero}
                />
              )}
              {desktopTab === 'cronologia' && (
                <HistoryPanel
                  cronologia={cronologia}
                  tappe={tappe}
                  activeNumero={activeNumero}
                  onSelectNumero={handleSelectNumero}
                  onClearHistory={handleClearHistory}
                />
              )}
              {desktopTab === 'glossario' && <GlossaryPanel />}
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Fixed Bottom Navigation Bar (Natural Thumb Zone, 56px height) */}
      <nav
        aria-label="Navigazione rapida"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-border pb-safe"
      >
        <div className="grid grid-cols-5 items-center h-14">
          {(
            [
              { id: 'tastierino', label: 'Tastierino', Icon: Grid3X3 },
              { id: 'ascolta', label: 'Ascolta', Icon: Headphones },
              { id: 'catalogo', label: 'Catalogo', Icon: ListOrdered },
              { id: 'cronologia', label: 'Recenti', Icon: Clock },
              { id: 'glossario', label: 'Glossario', Icon: BookOpen },
            ] as const
          ).map(({ id, label, Icon }) => {
            const active = mobileTab === id;
            const showPlayingTint = id === 'ascolta' && isPlaying;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setMobileTab(id)}
                className={`min-h-[44px] h-full flex flex-col items-center justify-center gap-0.5 transition-colors ${
                  active || showPlayingTint
                    ? 'text-pompeian'
                    : 'text-slate-ink hover:text-obsidian'
                }`}
              >
                <Icon
                  className={`w-5 h-5 ${active ? 'stroke-[2.4]' : 'stroke-[1.9]'}`}
                  aria-hidden="true"
                />
                <span className="text-[10px] font-semibold tracking-tight whitespace-nowrap">
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Guide Importer Modal / Bottom Sheet */}
      <GuideImporterModal
        isOpen={isImporterOpen}
        isCustomGuide={Boolean(customSource)}
        onClose={() => setIsImporterOpen(false)}
        onApplyGuide={handleApplyCustomGuide}
        onResetOfficial={handleResetOfficialGuide}
      />
    </div>
  );
}
