import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Square,
  X,
} from 'lucide-react';
import { TappaEnriched, VelocitaLettura } from '../types/guide';
import { FraseTappa, StatoAudio } from '../hooks/useSpeechGuide';
import { GLOSSARIO_POMPEI } from '../data/pompeiGuide';
import { MAP_ZONES_MAP } from '../data/pompeiZones';

export interface SpeechController {
  isSupported: boolean;
  stato: StatoAudio;
  velocita: VelocitaLettura;
  segments: FraseTappa[];
  activeSegmentIndex: number;
  progress: number;
  estimatedSeconds: number;
  voiceName: string;
  play: () => void;
  playStop: (target: TappaEnriched) => void;
  pause: () => void;
  togglePlayPause: () => void;
  stop: () => void;
  jumpToSegment: (index: number) => void;
  skipSeconds: (delta: number) => void;
  setVelocita: (speed: VelocitaLettura) => void;
}

interface AudioPlayerOverlayProps {
  tappa: TappaEnriched | null;
  tappe: TappaEnriched[];
  isExpanded: boolean;
  hasMiniPlayer: boolean;
  isListened: boolean;
  autoplay: boolean;
  onExpand: () => void;
  onCollapse: () => void;
  onDismissMini: () => void;
  onSelectNumero: (numero: number, triggerPlay?: boolean) => void;
  speech: SpeechController;
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins === 0) return `${secs}s`;
  return `${mins}m ${String(secs).padStart(2, '0')}s`;
}

export const AudioPlayerOverlay: React.FC<AudioPlayerOverlayProps> = ({
  tappa,
  tappe,
  isExpanded,
  hasMiniPlayer,
  isListened,
  autoplay,
  onExpand,
  onCollapse,
  onDismissMini,
  onSelectNumero,
  speech,
}) => {
  const [selectedGlossarioTerm, setSelectedGlossarioTerm] = useState<string | null>(null);

  const glossaryInStop = useMemo(() => {
    if (!tappa) return [];
    const fullText = `${tappa.testo_spiegazione} ${tappa.curiosita || ''}`.toLowerCase();
    return GLOSSARIO_POMPEI.filter((g) => {
      const root = g.termine.toLowerCase();
      return fullText.includes(`${root}*`) || fullText.includes(root);
    });
  }, [tappa]);

  const activeGlossarioObj = selectedGlossarioTerm
    ? GLOSSARIO_POMPEI.find((g) => g.termine === selectedGlossarioTerm)
    : null;

  const currentIndex = tappa ? tappe.findIndex((t) => t.numero === tappa.numero) : -1;
  const prevStop = currentIndex > 0 ? tappe[currentIndex - 1] : null;
  const nextStop =
    currentIndex >= 0 && currentIndex < tappe.length - 1 ? tappe[currentIndex + 1] : null;

  if (!tappa) return null;

  const isPlaying = speech.stato === 'playing';
  const isPaused = speech.stato === 'paused';
  const zoneColor = MAP_ZONES_MAP[tappa.zonaKey]?.color || '#961B23';
  const explanationSegments = speech.segments.filter((s) => s.sezione === 'spiegazione');
  const curiositySegments = speech.segments.filter((s) => s.sezione === 'curiosita');

  return (
    <>
      {/* Persistent Compact Mini-Player (Docked above Mobile Bottom Nav / Bottom Corner on Desktop) */}
      {hasMiniPlayer && !isExpanded && (
        <div
          className="fixed bottom-14 lg:bottom-5 left-0 right-0 lg:left-auto lg:right-6 lg:w-[420px] z-[35] px-3 lg:px-0 pb-1 lg:pb-0"
          role="region"
          aria-label="Mini player audioguida"
        >
          <div className="bg-obsidian text-white rounded-2xl border border-white/15 shadow-lg overflow-hidden">
            {/* Progress hairline */}
            <div className="h-1 w-full bg-white/15">
              <div
                className="h-full bg-pompeian transition-all duration-200"
                style={{ width: `${speech.progress}%` }}
              />
            </div>

            <div className="h-[52px] px-2.5 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={onExpand}
                className="flex-1 min-w-0 text-left flex items-center gap-2.5 py-1 pl-1"
                aria-label={`Espandi player per Tappa ${tappa.numero}: ${tappa.titolo}`}
              >
                <span className="font-mono text-xs font-bold px-2 py-1 rounded-lg bg-pompeian text-white tabular-nums shrink-0">
                  #{String(tappa.numero).padStart(2, '0')}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs sm:text-sm font-semibold text-white truncate">
                    {tappa.titolo}
                  </p>
                  <p className="text-[11px] text-white/75 truncate tabular-nums">
                    {isPlaying
                      ? `In ascolto · ${speech.progress}%`
                      : isPaused
                        ? `In pausa · ${speech.progress}%`
                        : `${tappa.zona} · ~${tappa.durataMinuti} min`}
                  </p>
                </div>
              </button>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={speech.togglePlayPause}
                  aria-label={isPlaying ? 'Metti in pausa' : 'Riproduci'}
                  className="w-10 h-10 rounded-xl bg-white text-obsidian hover:bg-travertine flex items-center justify-center transition-colors"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
                  ) : (
                    <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={onExpand}
                  aria-label="Espandi lettore a schermo intero"
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                >
                  <ChevronUp className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    speech.stop();
                    onDismissMini();
                  }}
                  aria-label="Chiudi mini player"
                  className="hidden sm:flex w-9 h-10 rounded-xl hover:bg-white/10 text-white/75 hover:text-white items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Expandable Full-Screen Audio Player & Synchronized Transcript */}
      {isExpanded && (
        <div
          className="fixed inset-0 z-50 bg-travertine text-obsidian flex flex-col overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="full-player-title"
        >
          {/* Full-screen Top Bar */}
          <header className="shrink-0 bg-white border-b border-stone-border px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={onCollapse}
              className="min-h-[44px] min-w-[44px] -ml-2 px-2.5 rounded-xl hover:bg-travertine text-obsidian flex items-center gap-1.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <ChevronDown className="w-5 h-5" aria-hidden="true" />
              <span>Riduci</span>
            </button>

            <div className="text-center min-w-0">
              <p className="font-mono text-xs font-bold text-pompeian tabular-nums">
                Tappa #{String(tappa.numero).padStart(2, '0')}
              </p>
              <p className="text-[11px] text-slate-ink truncate">{tappa.zona}</p>
            </div>

            <div className="min-w-[44px] flex justify-end">
              {isListened ? (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 whitespace-nowrap">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Ascoltata</span>
                </span>
              ) : (
                <span className="w-8" aria-hidden="true" />
              )}
            </div>
          </header>

          {/* Scrollable Body: Title + Controls + Synchronized Transcript */}
          <div className="flex-1 overflow-y-auto">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 py-5 sm:py-7 space-y-6">
              {/* Stop Header Metadata */}
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-ink">
                  <span className="font-semibold" style={{ color: zoneColor }}>
                    {tappa.zona}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{tappa.regio_insula}</span>
                  {tappa.numeroMappa && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">Mappa n. {tappa.numeroMappa}</span>
                    </>
                  )}
                </div>

                <h2
                  id="full-player-title"
                  className="font-serif text-2xl sm:text-3xl font-bold text-obsidian leading-tight"
                >
                  {tappa.titolo}
                </h2>

                {tappa.sottotitoloLat && (
                  <p className="text-xs tracking-wider uppercase text-slate-ink font-medium">
                    {tappa.sottotitoloLat}
                  </p>
                )}
              </div>

              {/* Player Control Deck */}
              <section
                aria-label="Controlli audio completi"
                className="bg-white border border-stone-border rounded-3xl p-4 sm:p-5 space-y-4"
              >
                {!speech.isSupported ? (
                  <div className="flex items-start gap-2.5 text-sm text-pompeian font-medium">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <p>
                      La sintesi vocale non è disponibile su questo browser. Puoi leggere la
                      trascrizione completa qui sotto.
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Progress Bar */}
                    <div className="space-y-1.5">
                      <div
                        className="w-full h-2.5 bg-limestone rounded-full overflow-hidden"
                        role="progressbar"
                        aria-valuenow={speech.progress}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label="Avanzamento lettura"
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

                    {/* Transport Controls (-15s, Play/Pause, +15s, Stop) */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => speech.skipSeconds(-15)}
                          aria-label="Indietro di 15 secondi"
                          className="min-h-[48px] px-3 rounded-xl bg-travertine hover:bg-limestone border border-stone-border text-obsidian font-mono text-xs font-bold flex items-center gap-1 transition-colors whitespace-nowrap shrink-0"
                        >
                          <RotateCcw className="w-4 h-4" aria-hidden="true" />
                          <span>-15s</span>
                        </button>

                        <button
                          type="button"
                          onClick={speech.togglePlayPause}
                          className="min-h-[48px] px-5 py-2.5 rounded-xl bg-pompeian hover:bg-pompeian-hover active:scale-[0.98] text-white font-semibold text-sm flex items-center gap-2 transition-all whitespace-nowrap shrink-0"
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
                          onClick={() => speech.skipSeconds(15)}
                          aria-label="Avanti di 15 secondi"
                          className="min-h-[48px] px-3 rounded-xl bg-travertine hover:bg-limestone border border-stone-border text-obsidian font-mono text-xs font-bold flex items-center gap-1 transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>+15s</span>
                          <RotateCw className="w-4 h-4" aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          onClick={speech.stop}
                          disabled={speech.stato === 'idle'}
                          aria-label="Stop"
                          className="min-h-[48px] min-w-[44px] px-3 rounded-xl bg-travertine hover:bg-limestone disabled:opacity-40 border border-stone-border text-obsidian flex items-center justify-center transition-colors shrink-0"
                        >
                          <Square className="w-4 h-4 fill-current" aria-hidden="true" />
                        </button>
                      </div>

                      {/* Speed Selector */}
                      <div
                        className="flex items-center gap-1 p-1 bg-travertine rounded-xl border border-stone-border"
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
                              className={`min-h-[36px] px-2.5 rounded-lg font-mono text-xs font-bold tabular-nums transition-colors whitespace-nowrap shrink-0 ${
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
                  </>
                )}
              </section>

              {/* Synchronized Explanation Transcript */}
              <section
                aria-label="Testo della spiegazione"
                className="bg-white border border-stone-border rounded-3xl p-5 sm:p-6 space-y-3"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-ink">
                  Spiegazione · Tocca una frase per ascoltare da lì
                </p>

                <p className="text-[16px] sm:text-[17px] leading-[1.72] text-obsidian max-w-prose">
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
                            ? 'bg-pompeian-soft text-obsidian font-semibold underline decoration-pompeian/50 underline-offset-4'
                            : 'hover:bg-limestone/70'
                        }`}
                      >
                        {seg.testoVisivo}{' '}
                      </span>
                    );
                  })}
                </p>
              </section>

              {/* Highlighted Curiosità Box */}
              {(curiositySegments.length > 0 || tappa.dataScavo) && (
                <section
                  aria-label="Curiosità storiche"
                  className="bg-pompeian-soft/55 border border-pompeian/20 rounded-3xl p-5 sm:p-6 space-y-3"
                >
                  {curiositySegments.length > 0 && (
                    <div className="space-y-1.5">
                      <h3 className="text-sm font-bold text-pompeian">
                        Curiosità e dettagli dallo scavo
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
                                  ? 'bg-white text-obsidian font-semibold underline decoration-pompeian/50'
                                  : 'hover:bg-white/60'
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
                    <p className="text-xs text-slate-ink pt-1">
                      <span className="font-semibold text-obsidian">Campagne di scavo:</span>{' '}
                      {tappa.dataScavo}
                    </p>
                  )}
                </section>
              )}

              {/* Contextual Glossary Terms */}
              {glossaryInStop.length > 0 && (
                <section className="bg-white border border-stone-border rounded-3xl p-5 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-ink">
                    <BookOpen className="w-4 h-4 text-pompeian" aria-hidden="true" />
                    <span>Glossario in questa scheda</span>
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

              {/* Prev / Next Stop Bar */}
              <footer className="flex items-center justify-between gap-3 pt-1 pb-6 pb-safe">
                {prevStop ? (
                  <button
                    type="button"
                    onClick={() => onSelectNumero(prevStop.numero, autoplay)}
                    className="min-h-[48px] px-3.5 py-2 rounded-2xl border border-stone-border bg-white hover:bg-limestone text-left flex items-center gap-2 max-w-[48%] transition-colors"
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
                    className="min-h-[48px] px-3.5 py-2 rounded-2xl border border-stone-border bg-white hover:bg-limestone text-right flex items-center gap-2 max-w-[48%] ml-auto transition-colors"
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
          </div>
        </div>
      )}
    </>
  );
};
