import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Clock,
  Grid3X3,
  Headphones,
  Map as MapIcon,
  Settings,
} from 'lucide-react';
import { TAPPE_POMPEI_UFFICIALI } from './data/pompeiGuide';
import { enrichTappe } from './data/pompeiZones';
import { CronologiaVoce, TappaEnriched, TappaGuida } from './types/guide';
import { useSpeechGuide } from './hooks/useSpeechGuide';
import { KeypadPanel } from './components/KeypadPanel';
import { ExplorePanel } from './components/ExplorePanel';
import { AudioPlayerOverlay } from './components/AudioPlayerOverlay';
import { SettingsModal } from './components/SettingsModal';

type MobileMode = 'tastierino' | 'esplora';

const STORAGE_KEYS = {
  CUSTOM_TAPPE: 'pompei_guida_custom_tappe_v1',
  CUSTOM_SOURCE: 'pompei_guida_custom_source_v1',
  LISTENED: 'pompei_guida_ascoltate_v1',
  CRONOLOGIA: 'pompei_guida_cronologia_v1',
  AUTOPLAY: 'pompei_guida_autoplay_v1',
  LAST_NUMERO: 'pompei_guida_last_numero_v1',
};

function loadSavedTappe(): {
  tappe: TappaEnriched[];
  source: string | null;
} {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_TAPPE);
    const source = localStorage.getItem(STORAGE_KEYS.CUSTOM_SOURCE);
    if (raw) {
      const parsed = JSON.parse(raw) as TappaGuida[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return {
          tappe: enrichTappe(parsed, false),
          source: source || 'Guida personalizzata',
        };
      }
    }
  } catch {
    // Fallback to official guide
  }
  return {
    tappe: enrichTappe(TAPPE_POMPEI_UFFICIALI, true),
    source: null,
  };
}

function loadSavedListened(): number[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.LISTENED);
    if (raw) {
      const parsed = JSON.parse(raw) as number[];
      if (Array.isArray(parsed)) {
        return parsed.filter((n) => typeof n === 'number' && Number.isFinite(n));
      }
    }
  } catch {
    // Ignore invalid storage
  }
  return [];
}

function loadSavedHistory(): CronologiaVoce[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CRONOLOGIA);
    if (raw) {
      const parsed = JSON.parse(raw) as CronologiaVoce[];
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Ignore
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

function loadLastNumero(tappe: TappaEnriched[]): number | null {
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

  const [tappe, setTappe] = useState<TappaEnriched[]>(initialData.tappe);
  const [customSource, setCustomSource] = useState<string | null>(initialData.source);
  const [activeNumero, setActiveNumero] = useState<number | null>(() =>
    loadLastNumero(initialData.tappe)
  );
  const [notFoundNumero, setNotFoundNumero] = useState<number | null>(null);
  const [keypadInput, setKeypadInput] = useState<string>('');
  const [autoplay, setAutoplay] = useState<boolean>(() => loadSavedAutoplay());

  const [listenedNums, setListenedNums] = useState<number[]>(() => loadSavedListened());
  const [cronologia, setCronologia] = useState<CronologiaVoce[]>(() => loadSavedHistory());

  const [mobileMode, setMobileMode] = useState<MobileMode>('tastierino');
  const [hasMiniPlayer, setHasMiniPlayer] = useState<boolean>(() => Boolean(initialData.tappe[0]));
  const [isPlayerExpanded, setIsPlayerExpanded] = useState<boolean>(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);

  const listenedSet = useMemo(() => new Set(listenedNums), [listenedNums]);

  const activeTappa = useMemo(
    () => tappe.find((t) => t.numero === activeNumero) || null,
    [tappe, activeNumero]
  );

  const markStopListened = useCallback((numero: number) => {
    setListenedNums((prev) => (prev.includes(numero) ? prev : [...prev, numero]));
    setCronologia((prev) => {
      const filtered = prev.filter((item) => item.numero !== numero);
      return [{ numero, timestamp: Date.now() }, ...filtered].slice(0, 12);
    });
  }, []);

  const speech = useSpeechGuide(activeTappa, {
    onStopStarted: markStopListened,
  });

  // Persist offline state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.AUTOPLAY, String(autoplay));
    } catch {
      // Ignore quota errors
    }
  }, [autoplay]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.LISTENED, JSON.stringify(listenedNums));
    } catch {
      // Ignore
    }
  }, [listenedNums]);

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

  const handleSelectNumero = useCallback(
    (numero: number, triggerPlay = autoplay, expandFull = false) => {
      const target = tappe.find((t) => t.numero === numero);
      if (!target) {
        speech.stop();
        setNotFoundNumero(numero);
        return;
      }

      setNotFoundNumero(null);
      setActiveNumero(target.numero);
      setKeypadInput(String(target.numero));
      setHasMiniPlayer(true);
      if (expandFull) {
        setIsPlayerExpanded(true);
      }

      if (triggerPlay) {
        speech.playStop(target);
      }
    },
    [autoplay, speech, tappe]
  );

  const handleExpandPlayerForStop = useCallback(
    (numero: number) => {
      handleSelectNumero(numero, autoplay, true);
    },
    [autoplay, handleSelectNumero]
  );

  const handleSubmitNotFound = useCallback(
    (numero: number) => {
      speech.stop();
      setNotFoundNumero(numero);
    },
    [speech]
  );

  const handleApplyCustomGuide = useCallback(
    (rawTappe: TappaGuida[], sourceLabel: string) => {
      speech.stop();
      const enriched = enrichTappe(rawTappe, false);
      setTappe(enriched);
      setCustomSource(sourceLabel);
      setNotFoundNumero(null);
      const firstNum = enriched[0]?.numero ?? null;
      setActiveNumero(firstNum);
      setHasMiniPlayer(Boolean(firstNum));
      setKeypadInput('');
      setListenedNums([]);
      setCronologia([]);
      setMobileMode('esplora');

      try {
        localStorage.setItem(STORAGE_KEYS.CUSTOM_TAPPE, JSON.stringify(rawTappe));
        localStorage.setItem(STORAGE_KEYS.CUSTOM_SOURCE, sourceLabel);
      } catch {
        // Ignore
      }
    },
    [speech]
  );

  const handleResetOfficialGuide = useCallback(() => {
    speech.stop();
    const officialEnriched = enrichTappe(TAPPE_POMPEI_UFFICIALI, true);
    setTappe(officialEnriched);
    setCustomSource(null);
    setNotFoundNumero(null);
    setActiveNumero(officialEnriched[0]?.numero ?? null);
    setHasMiniPlayer(true);
    setKeypadInput('');
    setListenedNums([]);
    setCronologia([]);

    try {
      localStorage.removeItem(STORAGE_KEYS.CUSTOM_TAPPE);
      localStorage.removeItem(STORAGE_KEYS.CUSTOM_SOURCE);
    } catch {
      // Ignore
    }
  }, [speech]);

  const handleResetListened = useCallback(() => {
    setListenedNums([]);
    setCronologia([]);
  }, []);

  const isPlaying = speech.stato === 'playing';
  const listenedCount = useMemo(
    () => tappe.filter((t) => listenedSet.has(t.numero)).length,
    [tappe, listenedSet]
  );

  return (
    <div className="min-h-dvh flex flex-col bg-travertine text-obsidian">
      {/* Top Bar Contract (non-sticky on mobile to respect <=15% sticky budget with Mini-Player + Bottom Nav) */}
      <header className="lg:sticky lg:top-0 z-30 h-13 lg:h-16 bg-white/95 backdrop-blur-md border-b border-stone-border">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setMobileMode('tastierino');
            }}
            className="font-serif text-lg sm:text-xl font-bold tracking-tight text-obsidian whitespace-nowrap shrink-0"
          >
            Pompei AudioGuida
          </a>

          {/* Zone 2: Clean Desktop Navigation Links */}
          <nav
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-ink"
            aria-label="Sezioni principali"
          >
            <a
              href="#tastierino"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('tastierino-col')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-obsidian transition-colors whitespace-nowrap shrink-0"
            >
              Tastierino
            </a>
            <a
              href="#esplora"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('esplora-col')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-obsidian transition-colors whitespace-nowrap shrink-0"
            >
              Esplora e Mappa
            </a>
            <button
              type="button"
              onClick={() => setIsPlayerExpanded(true)}
              disabled={!activeTappa}
              className="hover:text-obsidian disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
            >
              Scheda attiva
            </button>
          </nav>

          {/* Zone 3: Discreet Settings Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setIsSettingsOpen(true)}
              aria-label="Apri impostazioni e aggiornamento guida"
              className="min-h-[40px] px-3 sm:px-3.5 py-1.5 rounded-xl border border-stone-border bg-travertine hover:bg-limestone text-obsidian text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
            >
              <Settings className="w-4 h-4 text-pompeian shrink-0" aria-hidden="true" />
              <span>Impostazioni</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Workspace */}
      <main
        id="top"
        className={`flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 lg:py-8 ${
          hasMiniPlayer ? 'pb-36 lg:pb-24' : 'pb-24 lg:pb-16'
        }`}
      >
        {/* Quiet Context Strip */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-ink">
          <p>
            {customSource ? (
              <>
                Guida offline: <span className="font-semibold text-obsidian">{customSource}</span>{' '}
                · <span className="tabular-nums">{tappe.length} tappe</span>
              </>
            ) : (
              <>
                Parco Archeologico di Pompei ·{' '}
                <span className="tabular-nums">{tappe.length} tappe offline</span> ·{' '}
                <span className="tabular-nums">{listenedCount} ascoltate</span>
              </>
            )}
          </p>

          {activeTappa && (
            <button
              type="button"
              onClick={() => setIsPlayerExpanded(true)}
              className="font-semibold text-pompeian hover:underline flex items-center gap-1 whitespace-nowrap"
            >
              <Headphones className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {isPlaying ? 'In ascolto: ' : 'Scheda attiva: '}#{activeTappa.numero} · Espandi
              </span>
            </button>
          )}
        </div>

        {/* Desktop 2-Column Layout / Mobile 2-Mode Switcher */}
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-start">
          {/* Mode 1: Keypad Column */}
          <div
            id="tastierino-col"
            className={`lg:col-span-5 lg:sticky lg:top-24 space-y-5 ${
              mobileMode === 'tastierino' ? 'block' : 'hidden lg:block'
            }`}
          >
            <KeypadPanel
              tappe={tappe}
              inputValue={keypadInput}
              onInputChange={setKeypadInput}
              onSelectNumero={(num, play) => handleSelectNumero(num, play)}
              onSubmitNotFound={handleSubmitNotFound}
              notFoundNumero={notFoundNumero}
              activeNumero={activeNumero}
              autoplay={autoplay}
              onToggleAutoplay={() => setAutoplay((v) => !v)}
              listenedSet={listenedSet}
              onOpenExplore={() => setMobileMode('esplora')}
            />

            {/* Recent Listened Shortcut */}
            {cronologia.length > 0 && (
              <div className="bg-white border border-stone-border rounded-3xl p-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-ink flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-pompeian" aria-hidden="true" />
                    <span>Ultime tappe ascoltate</span>
                  </span>
                  <span className="text-[11px] text-slate-ink tabular-nums">
                    {listenedCount}/{tappe.length}
                  </span>
                </div>

                <div className="space-y-1">
                  {cronologia.slice(0, 3).map((entry) => {
                    const stop = tappe.find((t) => t.numero === entry.numero);
                    if (!stop) return null;
                    return (
                      <button
                        key={stop.numero}
                        type="button"
                        onClick={() => handleSelectNumero(stop.numero, true, true)}
                        className="w-full text-left px-3 py-2 min-h-[44px] rounded-xl hover:bg-travertine flex items-center justify-between gap-2.5 transition-colors"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="font-mono text-xs font-bold text-pompeian tabular-nums shrink-0">
                            #{String(stop.numero).padStart(2, '0')}
                          </span>
                          <span className="text-xs font-semibold text-obsidian truncate">
                            {stop.titolo}
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-ink truncate shrink-0">
                          {stop.zona}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Mode 2: Explore (Zones, Map, Search & Cards) */}
          <div
            id="esplora-col"
            className={`lg:col-span-7 ${
              mobileMode === 'esplora' ? 'block' : 'hidden lg:block'
            }`}
          >
            <ExplorePanel
              tappe={tappe}
              activeNumero={activeNumero}
              isPlaying={isPlaying}
              listenedSet={listenedSet}
              onSelectNumero={(num, play) => handleSelectNumero(num, play)}
              onExpandPlayer={handleExpandPlayerForStop}
            />
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation Bar: 2 Clear One-Handed Modes (Tastierino | Esplora) */}
      <nav
        aria-label="Modalità principali"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-border pb-safe"
      >
        <div className="grid grid-cols-2 items-center h-14">
          {(
            [
              { id: 'tastierino', label: 'Tastierino', Icon: Grid3X3 },
              { id: 'esplora', label: 'Esplora e Mappa', Icon: MapIcon },
            ] as const
          ).map(({ id, label, Icon }) => {
            const active = mobileMode === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setMobileMode(id)}
                aria-current={active ? 'page' : undefined}
                className={`min-h-[44px] h-full flex flex-col items-center justify-center gap-0.5 transition-colors ${
                  active ? 'text-pompeian' : 'text-slate-ink hover:text-obsidian'
                }`}
              >
                <Icon
                  className={`w-5 h-5 ${active ? 'stroke-[2.4]' : 'stroke-[1.9]'}`}
                  aria-hidden="true"
                />
                <span className="text-[11px] font-semibold tracking-tight whitespace-nowrap">
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Persistent Bottom Mini-Player + Expandable Full-Screen Audio Player */}
      <AudioPlayerOverlay
        tappa={activeTappa}
        tappe={tappe}
        isExpanded={isPlayerExpanded}
        hasMiniPlayer={hasMiniPlayer}
        isListened={activeTappa ? listenedSet.has(activeTappa.numero) : false}
        autoplay={autoplay}
        onExpand={() => setIsPlayerExpanded(true)}
        onCollapse={() => setIsPlayerExpanded(false)}
        onDismissMini={() => setHasMiniPlayer(false)}
        onSelectNumero={(num, play) => handleSelectNumero(num, play)}
        speech={speech}
      />

      {/* Discreet Settings & Offline Guide Manager */}
      <SettingsModal
        isOpen={isSettingsOpen}
        isCustomGuide={Boolean(customSource)}
        customSource={customSource}
        totalStops={tappe.length}
        listenedCount={listenedCount}
        onClose={() => setIsSettingsOpen(false)}
        onApplyGuide={handleApplyCustomGuide}
        onResetOfficial={handleResetOfficialGuide}
        onResetListened={handleResetListened}
      />
    </div>
  );
}
