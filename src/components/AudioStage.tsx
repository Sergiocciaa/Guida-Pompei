import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Square,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { TappaGuida, VelocitaLettura } from '../types/guide';
import { FraseTappa, StatoAudio } from '../hooks/useSpeechGuide';
import { GLOSSARIO_POMPEI, REGIO_META, TAPPE_PRINCIPALI_NUMERI } from '../data/pompeiGuide';

interface AudioStageProps {
  tappa: TappaGuida | null;
  notFoundNumero: number | null;
  tappe: TappaGuida[];
  autoplay: boolean;
  onToggleAutoplay: () => void;
  onSelectNumero: (numero: number, triggerPlay?: boolean) => void;
  speech: {
    isSupported: boolean;
    stato: StatoAudio;
    velocita: VelocitaLettura;
    segments: FraseTappa[];
    activeSegmentIndex: number;
    progress: number;
    estimatedSeconds: number;
    voiceName: string;
    play: () => void;
    pause: () => void;
    togglePlayPause: () => void;
    stop: () => void;
    jumpToSegment: (index: number) => void;
    setVelocita: (speed: VelocitaLettura) => void;
  };
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins === 0) return `${secs}s`;
  return `${mins}m ${String(secs).padStart(2, '0')}s`;
}

export const AudioStage: React.FC<AudioStageProps> = ({
  tappa,
  notFoundNumero,
  tappe,
  autoplay,
  onToggleAutoplay,
  onSelectNumero,
  speech,
}) => {
  const [selectedGlossarioTerm, setSelectedGlossarioTerm] = useState<string | null>(null);

  // Find nearest stops & iconic stops when notFoundNumero is set
  const recoverySuggestions = useMemo(() => {
    if (notFoundNumero === null) return { nearest: [], main: [] };
    const sortedByDistance = [...tappe]
      .sort((a, b) => Math.abs(a.numero - notFoundNumero) - Math.abs(b.numero - notFoundNumero))
      .slice(0, 3);

    const mainStops = TAPPE_PRINCIPALI_NUMERI.map((num) => tappe.find((t) => t.numero === num))
      .filter((t): t is TappaGuida => Boolean(t))
      .slice(0, 4);

    return {
      nearest: sortedByDistance,
      main: mainStops.length > 0 ? mainStops : tappe.slice(0, 4),
    };
  }, [notFoundNumero, tappe]);

  // Same map number across other Regiones (helpful for Pompeii signage)
  const sameMapNumberStops = useMemo(() => {
    if (!tappa) return [];
    const targetCode = String(tappa.numero);
    return tappe.filter((t) => t.numero !== tappa.numero && t.numeroMappa === targetCode);
  }, [tappa, tappe]);

  // Glossary terms mentioned in current stop
  const glossaryInStop = useMemo(() => {
    if (!tappa) return [];
    const fullText = `${tappa.testo_spiegazione} ${tappa.curiosita || ''}`.toLowerCase();
    return GLOSSARIO_POMPEI.filter((g) => {
      const root = g.termine.toLowerCase();
      return fullText.includes(`${root}*`) || fullText.includes(root);
    });
  }, [tappa]);

  // Prev / Next sequential stops
  const currentIndex = tappa ? tappe.findIndex((t) => t.numero === tappa.numero) : -1;
  const prevStop = currentIndex > 0 ? tappe[currentIndex - 1] : null;
  const nextStop =
    currentIndex >= 0 && currentIndex < tappe.length - 1 ? tappe[currentIndex + 1] : null;

  // NOT FOUND STATE
  if (notFoundNumero !== null) {
    const minNum = tappe[0]?.numero ?? 1;
    const maxNum = tappe[tappe.length - 1]?.numero ?? tappe.length;

    return (
      <section
        aria-live="polite"
        className="bg-white border border-stone-border rounded-3xl p-5 sm:p-7 space-y-6"
      >
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-pompeian-soft text-pompeian flex items-center justify-center shrink-0">
            <AlertCircle className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-medium text-pompeian">
              Tappa non trovata · Numero {notFoundNumero}
            </p>
            <h2 className="font-serif text-2xl font-bold text-obsidian mt-1">
              Il numero {notFoundNumero} non è presente nella guida
            </h2>
            <p className="text-[15px] text-slate-ink mt-1.5 leading-relaxed">
              La guida attualmente caricata contiene {tappe.length} tappe numerate da{' '}
              <span className="font-mono font-semibold text-obsidian tabular-nums">{minNum}</span>{' '}
              a{' '}
              <span className="font-mono font-semibold text-obsidian tabular-nums">{maxNum}</span>.
              Scegli uno dei numeri più vicini o una delle tappe principali.
            </p>
          </div>
        </div>

        <div className="border-t border-stone-border pt-5 space-y-4">
          <h3 className="text-sm font-semibold text-obsidian">
            Numeri disponibili più vicini
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {recoverySuggestions.nearest.map((item) => (
              <button
                key={item.numero}
                type="button"
                onClick={() => onSelectNumero(item.numero, true)}
                className="text-left p-3.5 min-h-[60px] rounded-2xl border border-stone-border bg-travertine hover:bg-limestone active:scale-[0.99] transition-all"
              >
                <div className="flex items-center gap-1.5 text-xs text-slate-ink">
                  <span className="font-mono font-bold text-pompeian tabular-nums">
                    #{item.numero}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{item.regio}</span>
                </div>
                <p className="text-sm font-semibold text-obsidian mt-1 line-clamp-1">
                  {item.titolo}
                </p>
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-stone-border pt-5 space-y-4">
          <h3 className="text-sm font-semibold text-obsidian">Tappe principali consigliate</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {recoverySuggestions.main.map((item) => (
              <button
                key={item.numero}
                type="button"
                onClick={() => onSelectNumero(item.numero, true)}
                className="text-left p-3.5 min-h-[60px] rounded-2xl border border-stone-border bg-white hover:bg-travertine active:scale-[0.99] transition-all flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-xs text-slate-ink">
                    <span className="font-mono font-bold text-pompeian tabular-nums">
                      #{item.numero}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{item.regio}</span>
                  </div>
                  <p className="text-[15px] font-semibold text-obsidian mt-0.5 truncate">
                    {item.titolo}
                  </p>
                </div>
                <Play className="w-4 h-4 text-pompeian shrink-0" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // EMPTY STATE (only if guide is completely empty)
  if (!tappa) {
    return (
      <section className="bg-white border border-stone-border rounded-3xl p-6 text-center">
        <h2 className="font-serif text-xl font-bold text-obsidian">
          Seleziona una tappa per iniziare
        </h2>
        <p className="text-sm text-slate-ink mt-2">
          Inserisci un numero sul tastierino o scegli un punto d&apos;interesse dal catalogo.
        </p>
      </section>
    );
  }

  const regioColor = REGIO_META[tappa.regioKey || 'ALTRO']?.color || '#961B23';
  const explanationSegments = speech.segments.filter((s) => s.sezione === 'spiegazione');
  const curiositySegments = speech.segments.filter((s) => s.sezione === 'curiosita');

  const isPlaying = speech.stato === 'playing';
  const isPaused = speech.stato === 'paused';

  const activeGlossarioObj = selectedGlossarioTerm
    ? GLOSSARIO_POMPEI.find((g) => g.termine === selectedGlossarioTerm)
    : null;

  return (
    <article className="bg-white border border-stone-border rounded-3xl overflow-hidden">
      {/* Subtle top regio hairline bar */}
      <div className="h-1.5 w-full" style={{ backgroundColor: regioColor }} aria-hidden="true" />

      <div className="p-5 sm:p-7 space-y-6">
        {/* Header Metadata (Unboxed, clean typographic separators) */}
        <header className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-[13px] font-medium text-slate-ink">
              <span className="font-mono font-bold text-pompeian tabular-nums">
                Tappa {String(tappa.numero).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-obsidian font-semibold">{tappa.regio}</span>
              {tappa.numeroMappa && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">Segnavia mappa n. {tappa.numeroMappa}</span>
                </>
              )}
              {tappa.paginaGuida && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">Pag. {tappa.paginaGuida}</span>
                </>
              )}
            </div>

            {/* Autoplay toggle */}
            <button
              type="button"
              onClick={onToggleAutoplay}
              aria-pressed={autoplay}
              className="min-h-[36px] px-2.5 py-1 rounded-lg border border-stone-border bg-travertine hover:bg-limestone text-xs font-medium text-obsidian flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
            >
              {autoplay ? (
                <Volume2 className="w-3.5 h-3.5 text-pompeian" aria-hidden="true" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-slate-ink" aria-hidden="true" />
              )}
              <span>Autoplay: {autoplay ? 'Attivo' : 'Off'}</span>
            </button>
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-obsidian leading-tight">
            {tappa.titolo}
          </h2>

          {tappa.sottotitoloLat && (
            <p className="text-xs tracking-wider uppercase text-slate-ink font-medium">
              {tappa.sottotitoloLat}
            </p>
          )}

          {/* Cross-Regio Map Number Helper */}
          {sameMapNumberStops.length > 0 && (
            <div className="pt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-ink">
              <span>Stesso numero di mappa ({tappa.numero}) in altre Regiones:</span>
              {sameMapNumberStops.map((alt) => (
                <button
                  key={alt.numero}
                  type="button"
                  onClick={() => onSelectNumero(alt.numero, true)}
                  className="font-semibold text-pompeian hover:underline whitespace-nowrap"
                >
                  {alt.regio} · {alt.titolo} (#{alt.numero})
                </button>
              ))}
            </div>
          )}
        </header>

        {/* Audio Player Control Surface */}
        <section
          aria-label="Controlli audioguida"
          className="bg-travertine border border-stone-border rounded-2xl p-4 space-y-4"
        >
          {!speech.isSupported ? (
            <div className="flex items-start gap-2.5 text-sm text-pompeian font-medium">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                La sintesi vocale (Web Speech API) non è supportata su questo browser. Puoi comunque
                leggere il testo completo della tappa qui sotto.
              </p>
            </div>
          ) : (
            <>
              {/* Primary Controls Row */}
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={speech.togglePlayPause}
                    className="min-h-[48px] px-5 py-2.5 rounded-xl bg-pompeian hover:bg-pompeian-hover active:scale-[0.98] text-white font-semibold text-[15px] flex items-center gap-2 transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pompeian"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-5 h-5 fill-current" aria-hidden="true" />
                        <span>Pausa</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-5 h-5 fill-current" aria-hidden="true" />
                        <span>{isPaused ? 'Riprendi' : 'Riproduci'}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={speech.stop}
                    disabled={speech.stato === 'idle'}
                    aria-label="Ferma riproduzione"
                    className="min-h-[48px] min-w-[48px] px-3.5 rounded-xl bg-white hover:bg-limestone active:scale-[0.98] disabled:opacity-40 border border-stone-border text-obsidian font-medium text-sm flex items-center justify-center gap-1.5 transition-all whitespace-nowrap shrink-0"
                  >
                    <Square className="w-4 h-4 fill-current" aria-hidden="true" />
                    <span className="hidden sm:inline">Stop</span>
                  </button>
                </div>

                {/* Speed Segmented Control */}
                <div
                  className="flex items-center gap-1 p-1 bg-limestone rounded-xl border border-stone-border"
                  role="group"
                  aria-label="Velocità di lettura"
                >
                  {([0.8, 1.0, 1.25] as VelocitaLettura[]).map((speed) => {
                    const active = speech.velocita === speed;
                    return (
                      <button
                        key={speed}
                        type="button"
                        onClick={() => speech.setVelocita(speed)}
                        className={`min-h-[38px] px-2.5 rounded-lg font-mono text-xs font-bold tabular-nums transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-obsidian text-white'
                            : 'text-slate-ink hover:text-obsidian'
                        }`}
                      >
                        {speed === 1 ? '1.0x' : `${speed}x`}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Progress Bar & Status */}
              <div className="space-y-1.5">
                <div
                  className="w-full h-2.5 bg-limestone rounded-full overflow-hidden"
                  role="progressbar"
                  aria-valuenow={speech.progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Avanzamento lettura audio"
                >
                  <div
                    className="h-full bg-pompeian transition-all duration-200"
                    style={{ width: `${speech.progress}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-xs text-slate-ink tabular-nums">
                  <span>
                    {speech.stato === 'playing'
                      ? 'Lettura in corso (it-IT)'
                      : speech.stato === 'paused'
                        ? 'In pausa'
                        : speech.stato === 'ended'
                          ? 'Ascolto completato'
                          : 'Pronto per la lettura'}
                  </span>
                  <span>
                    {speech.progress}% · ~{formatDuration(speech.estimatedSeconds)}
                  </span>
                </div>
              </div>
            </>
          )}
        </section>

        {/* Interactive Transcript */}
        <section className="space-y-4" aria-label="Testo della spiegazione">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-ink">
              Trascrizione guidata · Tocca una frase per ascoltare da lì
            </h3>
          </div>

          <div className="text-[16px] sm:text-[17px] leading-[1.7] text-obsidian space-y-2.5 max-w-prose">
            <p>
              {explanationSegments.map((seg) => {
                const isCurrent =
                  (isPlaying || isPaused) && speech.activeSegmentIndex === seg.id;
                return (
                  <span
                    key={seg.id}
                    onClick={() => speech.jumpToSegment(seg.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        speech.jumpToSegment(seg.id);
                      }
                    }}
                    className={`cursor-pointer rounded-md px-1 -mx-1 py-0.5 transition-colors inline ${
                      isCurrent
                        ? 'bg-pompeian-soft text-obsidian font-semibold underline decoration-pompeian/40 underline-offset-4'
                        : 'hover:bg-limestone/70'
                    }`}
                  >
                    {seg.testoVisivo}{' '}
                  </span>
                );
              })}
            </p>
          </div>
        </section>

        {/* Curiosità & Excavation Metadata */}
        {(curiositySegments.length > 0 || tappa.dataScavo) && (
          <section className="border-t border-stone-border pt-5 space-y-3">
            {curiositySegments.length > 0 && (
              <div className="space-y-1.5">
                <h3 className="text-sm font-semibold text-pompeian">
                  Curiosità e dettagli
                </h3>
                <p className="text-[15px] leading-relaxed text-obsidian max-w-prose">
                  {curiositySegments.map((seg) => {
                    const isCurrent =
                      (isPlaying || isPaused) && speech.activeSegmentIndex === seg.id;
                    return (
                      <span
                        key={seg.id}
                        onClick={() => speech.jumpToSegment(seg.id)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            speech.jumpToSegment(seg.id);
                          }
                        }}
                        className={`cursor-pointer rounded-md px-1 -mx-1 py-0.5 transition-colors inline ${
                          isCurrent
                            ? 'bg-pompeian-soft text-obsidian font-semibold'
                            : 'hover:bg-limestone/70'
                        }`}
                      >
                        {seg.testoVisivo}{' '}
                      </span>
                    );
                  })}
                </p>
              </div>
            )}

            {tappa.dataScavo && (
              <p className="text-xs text-slate-ink">
                <span className="font-semibold text-obsidian">Campagne di scavo:</span>{' '}
                {tappa.dataScavo}
              </p>
            )}
          </section>
        )}

        {/* Contextual Glossary Terms Found in This Stop */}
        {glossaryInStop.length > 0 && (
          <section className="border-t border-stone-border pt-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-ink">
              <BookOpen className="w-4 h-4 text-pompeian" aria-hidden="true" />
              <span>Termini del glossario presenti in questa scheda</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {glossaryInStop.map((item) => {
                const isSelected = selectedGlossarioTerm === item.termine;
                return (
                  <button
                    key={item.termine}
                    type="button"
                    onClick={() =>
                      setSelectedGlossarioTerm(isSelected ? null : item.termine)
                    }
                    className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-obsidian text-white border-obsidian'
                        : 'bg-travertine text-obsidian border-stone-border hover:bg-limestone'
                    }`}
                  >
                    {item.termine}
                  </button>
                );
              })}
            </div>

            {activeGlossarioObj && (
              <div className="bg-travertine border border-stone-border rounded-2xl p-3.5 text-sm text-obsidian leading-relaxed">
                <span className="font-semibold text-pompeian">
                  {activeGlossarioObj.termine}:
                </span>{' '}
                {activeGlossarioObj.definizione}
              </div>
            )}
          </section>
        )}

        {/* Prev / Next Stop Footer Navigation */}
        <footer className="border-t border-stone-border pt-4 flex items-center justify-between gap-3">
          {prevStop ? (
            <button
              type="button"
              onClick={() => onSelectNumero(prevStop.numero, autoplay)}
              className="min-h-[44px] px-3 py-2 rounded-xl border border-stone-border bg-travertine hover:bg-limestone text-left flex items-center gap-2 max-w-[48%] transition-colors"
            >
              <ChevronLeft className="w-4 h-4 text-slate-ink shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-[11px] font-mono text-slate-ink tabular-nums">
                  Prec. #{prevStop.numero}
                </p>
                <p className="text-xs font-semibold text-obsidian truncate">
                  {prevStop.titolo}
                </p>
              </div>
            </button>
          ) : (
            <div />
          )}

          {nextStop ? (
            <button
              type="button"
              onClick={() => onSelectNumero(nextStop.numero, autoplay)}
              className="min-h-[44px] px-3 py-2 rounded-xl border border-stone-border bg-travertine hover:bg-limestone text-right flex items-center gap-2 max-w-[48%] ml-auto transition-colors"
            >
              <div className="min-w-0">
                <p className="text-[11px] font-mono text-slate-ink tabular-nums">
                  Succ. #{nextStop.numero}
                </p>
                <p className="text-xs font-semibold text-obsidian truncate">
                  {nextStop.titolo}
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-ink shrink-0" aria-hidden="true" />
            </button>
          ) : (
            <div />
          )}
        </footer>
      </div>
    </article>
  );
};
