import React, { useRef, useState } from 'react';
import { Check, FileText, RotateCcw, Upload, X } from 'lucide-react';
import { TappaGuida } from '../types/guide';
import { extractTextFromPdfFile, parseGuideText } from '../utils/guideParser';

interface GuideImporterModalProps {
  isOpen: boolean;
  isCustomGuide: boolean;
  onClose: () => void;
  onApplyGuide: (tappe: TappaGuida[], sourceLabel: string) => void;
  onResetOfficial: () => void;
}

const SAMPLE_GUIDE_TEMPLATE = `Regio VI
1. Casa del Fauno
Una delle più grandi dimore di Pompei, estesa per circa 3000 mq attorno a due atri e due peristili. All'ingresso accoglie il saluto latino HAVE.
Curiosità: Al centro dell'impluvio spicca la copia della celebre statua bronzea del Fauno danzante.

Regio VII
2. Foro Civile
Centro della vita politica, religiosa ed economica della città antica, dominato sul lato nord dal Tempio di Giove con il Vesuvio sullo sfondo.
Curiosità: Fu ripavimentato in travertino all'inizio dell'età imperiale.`;

export const GuideImporterModal: React.FC<GuideImporterModalProps> = ({
  isOpen,
  isCustomGuide,
  onClose,
  onApplyGuide,
  onResetOfficial,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [rawText, setRawText] = useState('');
  const [sourceName, setSourceName] = useState('Testo personalizzato');
  const [previewStops, setPreviewStops] = useState<TappaGuida[] | null>(null);
  const [isLoadingFile, setIsLoadingFile] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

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
          'Nessuna tappa individuata automaticamente. Prova a formattare con titoli numerati (es. "1. Titolo").'
        );
      }
      setPreviewStops(parsed);
    } catch {
      setErrorMsg('Impossibile leggere il file selezionato. Verifica che sia un PDF, TXT o MD valido.');
    } finally {
      setIsLoadingFile(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleAnalyzeText = () => {
    setErrorMsg(null);
    if (!rawText.trim()) {
      setErrorMsg('Incolla il testo di una guida o carica un file prima di continuare.');
      return;
    }
    const parsed = parseGuideText(rawText);
    if (parsed.length === 0) {
      setErrorMsg(
        'Non sono state trovate schede valide. Usa righe numerate come "1. Titolo tappa" seguite dalla descrizione.'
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
      aria-labelledby="importer-title"
    >
      <div className="bg-white w-full sm:max-w-2xl rounded-t-3xl sm:rounded-3xl border border-stone-border max-h-[90dvh] flex flex-col overflow-hidden">
        {/* Drag handle mobile */}
        <div className="sm:hidden pt-3 pb-1 flex justify-center">
          <div className="w-10 h-1.5 bg-stone-border rounded-full" aria-hidden="true" />
        </div>

        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-stone-border flex items-center justify-between gap-4">
          <div>
            <h2 id="importer-title" className="font-serif text-xl sm:text-2xl font-bold text-obsidian">
              Carica o aggiorna guida
            </h2>
            <p className="text-xs text-slate-ink mt-0.5">
              Importa PDF, TXT, Markdown o incolla testo — salvato offline in locale
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi finestra"
            className="min-w-[44px] min-h-[44px] rounded-xl border border-stone-border bg-travertine hover:bg-limestone flex items-center justify-center text-obsidian shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1">
          {/* Restore Official Guide Banner */}
          {isCustomGuide && (
            <div className="bg-travertine border border-stone-border rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs sm:text-sm text-obsidian">
                <span className="font-semibold">Guida personalizzata attiva.</span> Puoi tornare in
                qualsiasi momento alla guida ufficiale di Pompei.
              </div>
              <button
                type="button"
                onClick={() => {
                  onResetOfficial();
                  onClose();
                }}
                className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white border border-stone-border hover:bg-limestone text-xs font-semibold text-pompeian flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ripristina 96 tappe ufficiali</span>
              </button>
            </div>
          )}

          {/* File Upload Dropzone */}
          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.txt,.md,application/pdf,text/plain,text/markdown"
              onChange={handleFileChange}
              className="hidden"
              id="guide-file-upload"
            />
            <label
              htmlFor="guide-file-upload"
              className="cursor-pointer flex flex-col items-center justify-center gap-2 border border-dashed border-slate-ink/40 hover:border-pompeian bg-travertine hover:bg-limestone/60 rounded-2xl p-5 text-center transition-colors"
            >
              <Upload className="w-6 h-6 text-pompeian" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-obsidian">
                  {isLoadingFile
                    ? 'Estrazione testo dal file in corso...'
                    : 'Scegli un file PDF, TXT o MD'}
                </p>
                <p className="text-xs text-slate-ink mt-0.5">
                  Il testo viene analizzato sul tuo dispositivo senza inviarlo online
                </p>
              </div>
            </label>
          </div>

          {/* Paste Text Area */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="raw-guide-text" className="text-xs font-semibold text-obsidian">
                Oppure incolla il testo della guida
              </label>
              <button
                type="button"
                onClick={() => {
                  setRawText(SAMPLE_GUIDE_TEMPLATE);
                  setSourceName('Esempio personalizzato');
                  setErrorMsg(null);
                  setPreviewStops(parseGuideText(SAMPLE_GUIDE_TEMPLATE));
                }}
                className="text-xs font-semibold text-pompeian hover:underline"
              >
                Inserisci esempio
              </button>
            </div>
            <textarea
              id="raw-guide-text"
              rows={6}
              value={rawText}
              onChange={(e) => {
                setRawText(e.target.value);
                setPreviewStops(null);
              }}
              placeholder={`Esempio:\nRegio VI\n1. Casa del Fauno\nTesto della spiegazione...\nCuriosità: Dettaglio storico...`}
              className="w-full rounded-2xl border border-stone-border bg-travertine p-3.5 text-sm text-obsidian placeholder:text-slate-ink/60 focus:outline-none focus:border-pompeian leading-relaxed"
            />
          </div>

          {errorMsg && (
            <div className="bg-pompeian-soft border border-pompeian/25 rounded-2xl p-3.5 text-sm text-pompeian font-medium">
              {errorMsg}
            </div>
          )}

          {/* Parsed Preview */}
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

              <div className="max-h-44 overflow-y-auto divide-y divide-stone-border/70 bg-white border border-stone-border rounded-xl">
                {previewStops.slice(0, 12).map((s) => (
                  <div key={s.numero} className="px-3 py-2 text-xs flex items-baseline gap-2.5">
                    <span className="font-mono font-bold text-pompeian tabular-nums shrink-0">
                      #{s.numero}
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold text-obsidian truncate">{s.titolo}</p>
                      <p className="text-slate-ink truncate">
                        {s.regio} · {s.testo_spiegazione.slice(0, 70)}...
                      </p>
                    </div>
                  </div>
                ))}
                {previewStops.length > 12 && (
                  <p className="px-3 py-2 text-xs text-slate-ink text-center">
                    ...e altre {previewStops.length - 12} tappe
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-5 sm:px-6 py-4 border-t border-stone-border bg-travertine flex flex-wrap items-center justify-end gap-2.5 pb-safe">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-stone-border bg-white hover:bg-limestone text-sm font-semibold text-obsidian whitespace-nowrap shrink-0"
          >
            Annulla
          </button>

          {!previewStops || previewStops.length === 0 ? (
            <button
              type="button"
              onClick={handleAnalyzeText}
              disabled={!rawText.trim() || isLoadingFile}
              className="min-h-[44px] px-5 py-2 rounded-xl bg-pompeian hover:bg-pompeian-hover disabled:opacity-40 text-white text-sm font-semibold whitespace-nowrap shrink-0"
            >
              Analizza testo
            </button>
          ) : (
            <button
              type="button"
              onClick={handleConfirmApply}
              className="min-h-[44px] px-5 py-2 rounded-xl bg-pompeian hover:bg-pompeian-hover text-white text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <Check className="w-4 h-4" aria-hidden="true" />
              <span>Attiva {previewStops.length} tappe</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
