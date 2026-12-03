import { TappaGuida } from '../types/guide';

export async function extractTextFromPdfFile(file: File): Promise<string> {
  const [pdfjsLib, pdfWorkerModule] = await Promise.all([
    import('pdfjs-dist/legacy/build/pdf.mjs'),
    import('pdfjs-dist/legacy/build/pdf.worker.min.mjs?url'),
  ]);
  pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerModule.default;

  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
  const pdf = await loadingTask.promise;
  const pageTexts: string[] = [];

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const content = await page.getTextContent();
    const strings = content.items
      .map((item) => ('str' in item ? item.str : ''))
      .filter(Boolean);
    pageTexts.push(strings.join(' '));
  }

  return pageTexts.join('\n\n');
}

function detectRegioKey(regioText: string): TappaGuida['regioKey'] {
  const match = regioText.match(/\bREGIO\s+(IX|VIII|VII|VI|V|III|II|I)\b/i);
  if (!match) return 'ALTRO';
  return match[1].toUpperCase() as TappaGuida['regioKey'];
}

function cleanText(raw: string): string {
  return raw
    .replace(/\r\n/g, '\n')
    .replace(/-\s*\n\s*/g, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function splitExplanationAndCuriosity(body: string): {
  testo: string;
  curiosita?: string;
  dataScavo?: string;
} {
  let working = cleanText(body);
  let dataScavo: string | undefined;
  let curiosita: string | undefined;

  const scavoMatch = working.match(/Data(?:\s+di\s+scavo)?\s*:\s*([^\n.]+(?:\.[^\n]*)?)/i);
  if (scavoMatch) {
    dataScavo = scavoMatch[1].replace(/\.$/, '').trim();
    working = working.replace(scavoMatch[0], '').trim();
  }

  const curiositaMatch = working.match(
    /(?:Curiosità|Lo\s+sapevi(?:\s+che)?|Nota\s+storica|Approfondimento)\s*:\s*([\s\S]+)$/i
  );
  if (curiositaMatch) {
    curiosita = cleanText(curiositaMatch[1]);
    working = working.slice(0, curiositaMatch.index).trim();
  }

  if (!curiosita) {
    const sentences = working
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (sentences.length >= 4) {
      curiosita = sentences.slice(-1).join(' ');
      working = sentences.slice(0, -1).join(' ');
    }
  }

  return {
    testo: working,
    curiosita,
    dataScavo,
  };
}

export function parseGuideJson(rawJson: string): TappaGuida[] {
  const parsed = JSON.parse(rawJson) as unknown;
  const arr = Array.isArray(parsed)
    ? parsed
    : parsed && typeof parsed === 'object' && Array.isArray((parsed as { tappe?: unknown }).tappe)
      ? (parsed as { tappe: unknown[] }).tappe
      : null;

  if (!arr) return [];

  return arr
    .map((item, idx): TappaGuida | null => {
      if (!item || typeof item !== 'object') return null;
      const obj = item as Record<string, unknown>;
      const titolo = String(obj.titolo || obj.title || '').trim();
      const testo = String(
        obj.testo_spiegazione || obj.spiegazione || obj.testo || obj.description || ''
      ).trim();
      if (!titolo || !testo) return null;

      const rawNum = Number(obj.numero ?? obj.number ?? idx + 1);
      const numero = Number.isFinite(rawNum) && rawNum > 0 ? Math.round(rawNum) : idx + 1;
      const regioStr = String(obj.regio || obj.regio_insula || obj.zona || 'Guida personalizzata').trim();

      return {
        numero,
        numeroMappa: obj.numeroMappa ? String(obj.numeroMappa) : undefined,
        titolo,
        sottotitoloLat: obj.sottotitoloLat ? String(obj.sottotitoloLat) : undefined,
        regio: regioStr,
        regio_insula: obj.regio_insula ? String(obj.regio_insula) : undefined,
        regioKey: detectRegioKey(regioStr),
        zona: obj.zona ? String(obj.zona) : undefined,
        testo_spiegazione: testo,
        curiosita: obj.curiosita ? String(obj.curiosita).trim() : undefined,
        dataScavo: obj.dataScavo ? String(obj.dataScavo).trim() : undefined,
      };
    })
    .filter((t): t is TappaGuida => Boolean(t))
    .sort((a, b) => a.numero - b.numero);
}

export function parseGuideText(rawInput: string): TappaGuida[] {
  const text = rawInput.replace(/\r\n/g, '\n').trim();
  if (!text) return [];

  if (text.startsWith('[') || text.startsWith('{')) {
    try {
      const fromJson = parseGuideJson(text);
      if (fromJson.length > 0) return fromJson;
    } catch {
      // Fallback to text parser
    }
  }

  // Pattern 1: Explicit Markdown / Numbered sections across lines
  // Matches:
  // "1. Casa del Fauno" | "12 - Foro" | "Tappa 4: Anfiteatro" | "## 7. Casa del Menandro" | "## Villa dei Misteri"
  const lines = text.split('\n');
  const headingRegex =
    /^(?:#{1,4}\s*)?(?:(?:Tappa|Punto|Stop|N\.?)\s*)?(\d{1,3})?\s*(?:[.)\-–:]\s+|\s+-\s+)([^\n]{3,120})$/i;
  const mdHeadingRegex = /^#{1,3}\s+(?:(\d{1,3})[.):\-\s]+)?([^\n]{3,120})$/;
  const regioLineRegex = /^(?:#{1,4}\s*)?(REGIO\s+(?:IX|VIII|VII|VI|V|III|II|I)(?:\s*[·\-–]\s*[^\n]+|\s+SUBURBIO|\s+INSULA[^\n]*)?)$/i;

  interface DraftStop {
    rawNum?: number;
    titolo: string;
    regio: string;
    regioKey: TappaGuida['regioKey'];
    lines: string[];
  }

  const drafts: DraftStop[] = [];
  let currentRegio = 'Guida personalizzata';
  let currentRegioKey: TappaGuida['regioKey'] = 'ALTRO';
  let currentDraft: DraftStop | null = null;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      if (currentDraft) currentDraft.lines.push('');
      continue;
    }

    const regioMatch = line.match(regioLineRegex);
    if (regioMatch) {
      currentRegio = regioMatch[1].replace(/\s+/g, ' ').trim();
      currentRegioKey = detectRegioKey(currentRegio);
      continue;
    }

    // Inline Regio / Insula metadata inside body
    const inlineRegioOnly = line.match(/^(?:Regio|Zona|Settore)\s*:\s*(.+)$/i);
    if (inlineRegioOnly && currentDraft) {
      currentDraft.regio = inlineRegioOnly[1].trim();
      currentDraft.regioKey = detectRegioKey(currentDraft.regio);
      continue;
    }

    const mdMatch = line.match(mdHeadingRegex);
    const numMatch = line.match(headingRegex);

    const isLikelyIndexLine = /\.\s*\.\s*\./.test(line) || /\bp\.\s*\d+\s*$/i.test(line);

    if (!isLikelyIndexLine && (mdMatch || (numMatch && numMatch[1]))) {
      const matchedNum = mdMatch
        ? mdMatch[1]
          ? parseInt(mdMatch[1], 10)
          : undefined
        : numMatch?.[1]
          ? parseInt(numMatch[1], 10)
          : undefined;
      const matchedTitle = (mdMatch ? mdMatch[2] : numMatch![2]).trim();

      // Skip table of contents or page numbers
      if (matchedTitle.length >= 3 && !/^\d+$/.test(matchedTitle)) {
        if (currentDraft && currentDraft.lines.join(' ').trim().length > 0) {
          drafts.push(currentDraft);
        }
        currentDraft = {
          rawNum: matchedNum,
          titolo: matchedTitle.replace(/\*+/g, '').trim(),
          regio: currentRegio,
          regioKey: currentRegioKey,
          lines: [],
        };
        continue;
      }
    }

    if (currentDraft) {
      currentDraft.lines.push(line);
    }
  }

  if (currentDraft && currentDraft.lines.join(' ').trim().length > 0) {
    drafts.push(currentDraft);
  }

  // Fallback: double-newline paragraphs if no explicit headings found
  if (drafts.length === 0) {
    const blocks = text
      .split(/\n\s*\n+/)
      .map((b) => b.trim())
      .filter((b) => b.length > 25);

    blocks.forEach((block, index) => {
      const blockLines = block.split('\n').map((l) => l.trim());
      const firstLine = blockLines[0];
      const rest = blockLines.slice(1).join(' ').trim();
      const firstNumMatch = firstLine.match(/^(\d{1,3})[.):\-\s]+(.+)$/);
      const title = firstNumMatch
        ? firstNumMatch[2].trim()
        : firstLine.length <= 80 && rest.length > 0
          ? firstLine
          : `Tappa ${index + 1}`;
      const bodyText = firstNumMatch || (firstLine.length <= 80 && rest.length > 0) ? rest : block;
      const { testo, curiosita, dataScavo } = splitExplanationAndCuriosity(bodyText);

      if (testo) {
        drafts.push({
          rawNum: firstNumMatch ? parseInt(firstNumMatch[1], 10) : index + 1,
          titolo: title,
          regio: 'Guida personalizzata',
          regioKey: 'ALTRO',
          lines: [testo, ...(curiosita ? [`Curiosità: ${curiosita}`] : []), ...(dataScavo ? [`Data di scavo: ${dataScavo}`] : [])],
        });
      }
    });
  }

  // Check whether raw numbers are unique & well-formed
  const rawNums = drafts.map((d) => d.rawNum).filter((n): n is number => typeof n === 'number' && n > 0);
  const allHaveUniqueNumbers =
    rawNums.length === drafts.length && new Set(rawNums).size === rawNums.length;

  return drafts
    .map((draft, idx) => {
      const { testo, curiosita, dataScavo } = splitExplanationAndCuriosity(draft.lines.join('\n'));
      const sequentialNum = allHaveUniqueNumbers && draft.rawNum ? draft.rawNum : idx + 1;
      const mapCode =
        !allHaveUniqueNumbers && draft.rawNum ? String(draft.rawNum) : undefined;

      return {
        numero: sequentialNum,
        numeroMappa: mapCode,
        titolo: draft.titolo,
        regio: draft.regio,
        regioKey: draft.regioKey,
        testo_spiegazione: testo,
        curiosita,
        dataScavo,
      };
    })
    .filter((t) => t.testo_spiegazione.length > 0)
    .sort((a, b) => a.numero - b.numero);
}
