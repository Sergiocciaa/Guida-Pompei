import React, { useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  FileText,
  HardDrive,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { TappaGuida } from '../types/guide';
import { extractTextFromPdfFile, parseGuideText } from '../utils/guideParser';
import { GLOSSARIO_POMPEI } from '../data/pompeiGuide';

interface SettingsModalProps {
  isOpen: boolean;
  isCustomGuide: boolean;
  customSource: string | null;
  totalStops: number;
  listenedCount: number;
  onClose: () => void;
  onApplyGuide: (tappe: TappaGuida[], sourceLabel: string) => void;
  onResetOfficial: () => void;
  onResetListened: () => void;
}

const SAMPLE_JSON_TEMPLATE = `[
  {
    "numero": 1,
    "titolo": "Casa del Fauno",
    "zona": "Domus del Nord",
    "regio_insula": "Regio VI, Insula 12",
    "testo_spiegazione": "Una delle più grandi dimore di Pompei, estesa per circa 3000 mq attorno a due atri e due peristili. All'ingresso accoglie il celebre saluto latino HAVE.",
    "curiosita": "Al centro dell'impluvio spicca la copia della statua bronzea del Fauno danzante."
  },
  {
    "numero": 2,
    "titolo": "Foro Civile",
    "zona": "Foro e Area Civica",
    "regio_insula": "Regio VII, Area del Foro",
    "testo_spiegazione": "Centro della vita politica, religiosa ed economica della città antica, dominato sul lato nord dal Tempio di Giove con il Vesuvio sullo sfondo.",
    "curiosita": "Fu ripavimentato in travertino all'inizio dell'età imperiale."
  }
]`;

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  isCustomGuide,
  customSource,
  totalStops,
  listenedCount,
  onClose,
  onApplyGuide,
  onResetOfficial,
  onResetListened,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activeTab, setActiveTab] = useState<'guida' | 'glossario'>('guida');
  const [rawText, setRawText] = useState('');
  const [sourceName, setSourceName] = useState('Guida personalizzata');
  const [previewStops, setPreviewStops] = useState<TappaGuida[] | null>(null);
  const [isLoadingFile, setIsLoadingFile] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [resetDoneMsg, setResetDoneMsg] = useState(false);

  if (!isOpen) return null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrorMsg(null);
    setIsLoadingFile(true);
    setSourceName(file.name);

    try {
      let extracted = '';
      if (file.name.toLowerCase().endsWith('.pdf') || file.type === 'application/pdf') {
        extracted = await extractTextFromPdfFile(file);
      } else {
        extracted = await file.text();
      }

      if (!extracted.trim()) {
        setErrorMsg('Il file selezionato non contiene testo leggibile.');
        setIsLoadingFile(false);
        return;
      }

      setRawText(extracted);
      const parsed = parseGuideText(extracted);
      if (parsed.length === 0) {
        setErrorMsg(
          'Nessuna tappa individuata automaticamente. Usa JSON strutturato o titoli numerati (es. "1. Titolo").'
        );
      }
      setPreviewStops(parsed);
    } catch {
      setErrorMsg(
        'Impossibile leggere il file selezionato. Verifica che sia un file .json, .txt, .md o .pdf valido.'
      );
    } finally {
      setIsLoadingFile(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleAnalyzeText = () => {
    setErrorMsg(null);
    if (!rawText.trim()) {
      setErrorMsg('Incolla il testo o JSON di una guida oppure carica un file.');
      return;
    }
    const parsed = parseGuideText(rawText);
    if (parsed.length === 0) {
      setErrorMsg(
        'Non sono state trovate schede valide. Usa un array JSON oppure righe numerate come "1. Titolo tappa".'
      );
      setPreviewStops(null);
      return;
    }
    setPreviewStops(parsed);
  };

  const handleConfirmApply = () => {
    if (!previewStops || previewStops.length === 0) return;
    onApplyGuide(previewStops, sourceName);
    setPreviewStops(null);
    setRawText('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-obsidian/55 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
    >
      <div className="bg-white w-full sm:max-w-2xl rounded-t-3xl sm:rounded-3xl border border-stone-border max-h-[90dvh] flex flex-col overflow-hidden">
        {/* Mobile Handle */}
        <div className="sm:hidden pt-3 pb-1 flex justify-center">
          <div className="w-10 h-1.5 bg-stone-border rounded-full" aria-hidden="true" />
        </div>

        {/* Modal Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-stone-border flex items-center justify-between gap-4">
          <div>
            <h2 id="settings-title" className="font-serif text-xl sm:text-2xl font-bold text-obsidian">
              Impostazioni e dati offline
            </h2>
            <p className="text-xs text-slate-ink mt-0.5">
              Gestisci catalogo offline, progressi delle tappe e glossario archeologico
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi impostazioni"
            className="min-w-[44px] min-h-[44px] rounded-xl border border-stone-border bg-travertine hover:bg-limestone flex items-center justify-center text-obsidian shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sub-tab Switcher */}
        <div className="px-5 sm:px-6 pt-3 border-b border-stone-border flex items-center gap-4 bg-travertine/60">
          <button
            type="button"
            onClick={() => setActiveTab('guida')}
            className={`pb-2.5 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'guida'
                ? 'border-pompeian text-pompeian'
                : 'border-transparent text-slate-ink hover:text-obsidian'
            }`}
          >
            Dati e aggiornamento guida
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('glossario')}
            className={`pb-2.5 text-sm font-semibold border-b-2 transition-colors flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'glossario'
                ? 'border-pompeian text-pompeian'
                : 'border-transparent text-slate-ink hover:text-obsidian'
            }`}
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>Glossario ({GLOSSARIO_POMPEI.length})</span>
          </button>
        </div>

        {/* Body */}
        {activeTab === 'guida' ? (
          <>
            <div className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1">
              {/* Offline Status & Reset Listened Progress */}
              <div className="bg-travertine border border-stone-border rounded-2xl p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <HardDrive className="w-4 h-4 text-pompeian mt-0.5 shrink-0" aria-hidden="true" />
                    <div className="text-xs sm:text-sm text-obsidian">
                      <p className="font-semibold">
                        {customSource ? `Guida attiva: ${customSource}` : 'Guida ufficiale di Pompei'}
                      </p>
                      <p className="text-slate-ink tabular-nums mt-0.5">
                        {totalStops} tappe salvate offline · {listenedCount} già ascoltate
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={listenedCount === 0}
                    onClick={() => {
                      onResetListened();
                      setResetDoneMsg(true);
                    }}
                    className="min-h-[40px] px-3 py-1.5 rounded-xl bg-white border border-stone-border hover:bg-limestone disabled:opacity-40 text-xs font-semibold text-obsidian flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-pompeian" aria-hidden="true" />
                    <span>Azzera ascoltate</span>
                  </button>
                </div>

                {resetDoneMsg && (
                  <p className="text-xs font-medium text-emerald-800">
                    Conteggio delle tappe ascoltate azzerato.
                  </p>
                )}

                {isCustomGuide && (
                  <div className="pt-2 border-t border-stone-border flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        onResetOfficial();
                        onClose();
                      }}
                      className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-white border border-stone-border hover:bg-limestone text-xs font-semibold text-pompeian flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Ripristina 96 tappe ufficiali</span>
                    </button>
                  </div>
                )}
              </div>

              {/* File Upload */}
              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".txt,.md,.json,.pdf,text/plain,text/markdown,application/json,application/pdf"
                  onChange={handleFileChange}
                  className="hidden"
                  id="settings-guide-file"
                />
                <label
                  htmlFor="settings-guide-file"
                  className="cursor-pointer flex flex-col items-center justify-center gap-2 border border-dashed border-slate-ink/40 hover:border-pompeian bg-travertine hover:bg-limestone/60 rounded-2xl p-5 text-center transition-colors"
                >
                  <Upload className="w-6 h-6 text-pompeian" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-obsidian">
                      {isLoadingFile
                        ? 'Lettura del file in corso...'
                        : 'Carica guida (.txt, .md, .json o .pdf)'}
                    </p>
                    <p className="text-xs text-slate-ink mt-0.5">
                      Elaborata sul dispositivo e salvata offline in localStorage
                    </p>
                  </div>
                </label>
              </div>

              {/* Paste Area */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="settings-raw-guide" className="text-xs font-semibold text-obsidian">
                    Oppure incolla testo o JSON della guida
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setRawText(SAMPLE_JSON_TEMPLATE);
                      setSourceName('Esempio JSON');
                      setErrorMsg(null);
                      setPreviewStops(parseGuideText(SAMPLE_JSON_TEMPLATE));
                    }}
                    className="text-xs font-semibold text-pompeian hover:underline"
                  >
                    Inserisci esempio JSON
                  </button>
                </div>

                <textarea
                  id="settings-raw-guide"
                  rows={5}
                  value={rawText}
                  onChange={(e) => {
                    setRawText(e.target.value);
                    setPreviewStops(null);
                  }}
                  placeholder={`Incolla JSON oppure testo:\n1. Casa del Fauno\nDescrizione...\nCuriosità: ...`}
                  className="w-full rounded-2xl border border-stone-border bg-travertine p-3.5 text-sm text-obsidian placeholder:text-slate-ink/60 focus:outline-none focus:border-pompeian leading-relaxed"
                />
              </div>

              {errorMsg && (
                <div className="bg-pompeian-soft border border-pompeian/25 rounded-2xl p-3.5 text-sm text-pompeian font-medium">
                  {errorMsg}
                </div>
              )}

              {/* Preview */}
              {previewStops && previewStops.length > 0 && (
                <div className="bg-travertine border border-stone-border rounded-2xl p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-semibold text-obsidian">
                      <FileText className="w-4 h-4 text-pompeian" aria-hidden="true" />
                      <span className="tabular-nums">
                        Anteprima: {previewStops.length} tappe estratte
                      </span>
                    </div>
                    <span className="text-xs text-slate-ink truncate max-w-[160px]">
                      {sourceName}
                    </span>
                  </div>

                  <div className="max-h-40 overflow-y-auto divide-y divide-stone-border/70 bg-white border border-stone-border rounded-xl">
                    {previewStops.slice(0, 10).map((s) => (
                      <div key={s.numero} className="px-3 py-2 text-xs flex items-baseline gap-2.5">
                        <span className="font-mono font-bold text-pompeian tabular-nums shrink-0">
                          #{s.numero}
                        </span>
                        <div className="min-w-0">
                          <p className="font-semibold text-obsidian truncate">{s.titolo}</p>
                          <p className="text-slate-ink truncate">
                            {s.zona || s.regio} · {s.testo_spiegazione.slice(0, 65)}...
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-5 sm:px-6 py-4 border-t border-stone-border bg-travertine flex flex-wrap items-center justify-end gap-2.5 pb-safe">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-stone-border bg-white hover:bg-limestone text-sm font-semibold text-obsidian whitespace-nowrap shrink-0"
              >
                Chiudi
              </button>

              {!previewStops || previewStops.length === 0 ? (
                <button
                  type="button"
                  onClick={handleAnalyzeText}
                  disabled={!rawText.trim() || isLoadingFile}
                  className="min-h-[44px] px-5 py-2 rounded-xl bg-pompeian hover:bg-pompeian-hover disabled:opacity-40 text-white text-sm font-semibold whitespace-nowrap shrink-0"
                >
                  Analizza file/testo
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleConfirmApply}
                  className="min-h-[44px] px-5 py-2 rounded-xl bg-pompeian hover:bg-pompeian-hover text-white text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Salva offline ({previewStops.length} tappe)</span>
                </button>
              )}
            </div>
          </>
        ) : (
          <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-4">
            <p className="text-xs text-slate-ink">
              Termini architettonici e storici presenti nelle schede della guida ufficiale di Pompei.
            </p>
            <dl className="divide-y divide-stone-border/80 border border-stone-border rounded-2xl bg-travertine/50">
              {GLOSSARIO_POMPEI.map((item) => (
                <div key={item.termine} className="px-4 py-3 space-y-1">
                  <dt className="text-sm font-bold text-pompeian">{item.termine}</dt>
                  <dd className="text-xs sm:text-sm text-obsidian leading-relaxed">
                    {item.definizione}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </div>
  );
};
