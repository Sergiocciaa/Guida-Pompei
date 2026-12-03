import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { TappaGuida, VelocitaLettura } from '../types/guide';

export type StatoAudio = 'idle' | 'playing' | 'paused' | 'ended' | 'unsupported';

export interface FraseTappa {
  id: number;
  testoVisivo: string;
  testoParlato: string;
  sezione: 'intro' | 'spiegazione' | 'curiosita';
}

function sanitizeForSpeech(text: string): string {
  return text
    .replace(/\*/g, '')
    .replace(/\ba\.C\./g, 'avanti Cristo')
    .replace(/\bd\.C\./g, 'dopo Cristo')
    .replace(/\bsec\./gi, 'secolo')
    .replace(/\bpag\./gi, 'pagina')
    .replace(/\bmq\b/g, 'metri quadrati')
    .replace(/\bm\b(?=\s*[x×])/gi, 'metri')
    .replace(/\s+/g, ' ')
    .trim();
}

export function buildSpeechSegments(tappa: TappaGuida | null): FraseTappa[] {
  if (!tappa) return [];
  const segments: FraseTappa[] = [];
  let idCounter = 0;

  segments.push({
    id: idCounter++,
    testoVisivo: `${tappa.titolo}. ${tappa.regio}.`,
    testoParlato: sanitizeForSpeech(`Tappa numero ${tappa.numero}. ${tappa.titolo}. ${tappa.regio}.`),
    sezione: 'intro',
  });

  const bodySentences = tappa.testo_spiegazione
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  for (const s of bodySentences) {
    segments.push({
      id: idCounter++,
      testoVisivo: s,
      testoParlato: sanitizeForSpeech(s),
      sezione: 'spiegazione',
    });
  }

  if (tappa.curiosita) {
    const curSentences = tappa.curiosita
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter(Boolean);

    curSentences.forEach((s, idx) => {
      segments.push({
        id: idCounter++,
        testoVisivo: s,
        testoParlato: sanitizeForSpeech(idx === 0 ? `Curiosità. ${s}` : s),
        sezione: 'curiosita',
      });
    });
  }

  return segments;
}

export function useSpeechGuide(
  tappa: TappaGuida | null,
  options?: { onStopStarted?: (numero: number) => void }
) {
  const isSupported =
    typeof window !== 'undefined' &&
    Boolean(window.speechSynthesis) &&
    typeof SpeechSynthesisUtterance !== 'undefined';

  const [stato, setStato] = useState<StatoAudio>(isSupported ? 'idle' : 'unsupported');
  const [velocita, setVelocitaState] = useState<VelocitaLettura>(1.0);
  const [activeSegmentIndex, setActiveSegmentIndex] = useState<number>(0);
  const [charInSegment, setCharInSegment] = useState<number>(0);
  const [voiceName, setVoiceName] = useState<string>('');

  const segments = useMemo(() => buildSpeechSegments(tappa), [tappa]);

  const italianVoiceRef = useRef<SpeechSynthesisVoice | null>(null);
  const playbackTokenRef = useRef<number>(0);
  const currentIndexRef = useRef<number>(0);
  const velocitaRef = useRef<VelocitaLettura>(1.0);
  const statoRef = useRef<StatoAudio>(stato);
  const lastStartedNumeroRef = useRef<number | null>(null);
  const onStopStartedRef = useRef(options?.onStopStarted);

  useEffect(() => {
    onStopStartedRef.current = options?.onStopStarted;
  }, [options?.onStopStarted]);

  useEffect(() => {
    statoRef.current = stato;
  }, [stato]);

  // Select best available it-IT voice
  useEffect(() => {
    if (!isSupported || !window.speechSynthesis) return;

    const pickVoice = () => {
      try {
        const voices = window.speechSynthesis.getVoices?.() || [];
        if (!voices.length) return;
        const preferred =
          voices.find(
            (v) =>
              v.lang.toLowerCase() === 'it-it' &&
              /google|alice|luca|elsa|federica|paola/i.test(v.name)
          ) ||
          voices.find((v) => v.lang.toLowerCase() === 'it-it') ||
          voices.find((v) => v.lang.toLowerCase().startsWith('it')) ||
          null;

        italianVoiceRef.current = preferred;
        if (preferred) {
          setVoiceName(preferred.name);
        }
      } catch {
        // Ignore restricted speechSynthesis environments
      }
    };

    pickVoice();
    if (typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', pickVoice);
      return () => {
        window.speechSynthesis.removeEventListener('voiceschanged', pickVoice);
      };
    }
    return undefined;
  }, [isSupported]);

  const stopInternal = useCallback(() => {
    playbackTokenRef.current += 1;
    if (isSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore speechSynthesis restriction errors
      }
    }
  }, [isSupported]);

  const speakSegments = useCallback(
    (targetSegments: FraseTappa[], startIndex: number, rate: VelocitaLettura) => {
      if (!isSupported || targetSegments.length === 0) return;

      stopInternal();
      const token = playbackTokenRef.current;
      const safeIndex = Math.max(0, Math.min(startIndex, targetSegments.length - 1));
      currentIndexRef.current = safeIndex;
      setActiveSegmentIndex(safeIndex);
      setCharInSegment(0);
      setStato('playing');

      const speakNext = (idx: number) => {
        if (playbackTokenRef.current !== token) return;
        if (idx >= targetSegments.length) {
          currentIndexRef.current = 0;
          setActiveSegmentIndex(0);
          setCharInSegment(0);
          setStato('ended');
          return;
        }

        currentIndexRef.current = idx;
        setActiveSegmentIndex(idx);
        setCharInSegment(0);

        const seg = targetSegments[idx];
        const utterance = new SpeechSynthesisUtterance(seg.testoParlato);
        utterance.lang = 'it-IT';
        utterance.rate = rate;
        utterance.pitch = 1.0;

        if (italianVoiceRef.current) {
          utterance.voice = italianVoiceRef.current;
        }

        utterance.onboundary = (event) => {
          if (playbackTokenRef.current !== token) return;
          if (typeof event.charIndex === 'number') {
            setCharInSegment(event.charIndex);
          }
        };

        utterance.onend = () => {
          if (playbackTokenRef.current !== token) return;
          speakNext(idx + 1);
        };

        utterance.onerror = (event) => {
          if (playbackTokenRef.current !== token) return;
          if (event.error === 'interrupted' || event.error === 'canceled') return;
          setStato('paused');
        };

        try {
          window.speechSynthesis.speak(utterance);
        } catch {
          setStato('unsupported');
        }
      };

      speakNext(safeIndex);
    },
    [isSupported, stopInternal]
  );

  // Reset when stop changes unless triggered synchronously via playStop
  useEffect(() => {
    if (tappa?.numero && lastStartedNumeroRef.current === tappa.numero) {
      lastStartedNumeroRef.current = null;
      return;
    }
    stopInternal();
    currentIndexRef.current = 0;
    setActiveSegmentIndex(0);
    setCharInSegment(0);
    setStato(isSupported ? 'idle' : 'unsupported');

    return () => {
      stopInternal();
    };
  }, [tappa?.numero, tappa?.titolo, isSupported, stopInternal]);

  const playStop = useCallback(
    (targetTappa: TappaGuida) => {
      const targetSegments = buildSpeechSegments(targetTappa);
      lastStartedNumeroRef.current = targetTappa.numero;
      onStopStartedRef.current?.(targetTappa.numero);
      speakSegments(targetSegments, 0, velocitaRef.current);
    },
    [speakSegments]
  );

  const play = useCallback(() => {
    if (!isSupported || segments.length === 0) return;
    if (tappa) {
      onStopStartedRef.current?.(tappa.numero);
    }
    if (statoRef.current === 'paused') {
      speakSegments(segments, currentIndexRef.current, velocitaRef.current);
      return;
    }
    speakSegments(segments, 0, velocitaRef.current);
  }, [isSupported, segments, speakSegments, tappa]);

  const pause = useCallback(() => {
    if (!isSupported) return;
    playbackTokenRef.current += 1;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore
    }
    setStato('paused');
  }, [isSupported]);

  const togglePlayPause = useCallback(() => {
    if (statoRef.current === 'playing') {
      pause();
    } else {
      play();
    }
  }, [pause, play]);

  const stop = useCallback(() => {
    stopInternal();
    currentIndexRef.current = 0;
    setActiveSegmentIndex(0);
    setCharInSegment(0);
    setStato(isSupported ? 'idle' : 'unsupported');
  }, [isSupported, stopInternal]);

  const jumpToSegment = useCallback(
    (index: number) => {
      if (!isSupported || segments.length === 0) return;
      const safeIdx = Math.max(0, Math.min(index, segments.length - 1));
      if (tappa) onStopStartedRef.current?.(tappa.numero);
      speakSegments(segments, safeIdx, velocitaRef.current);
    },
    [isSupported, segments, speakSegments, tappa]
  );

  const skipSeconds = useCallback(
    (deltaSeconds: number) => {
      if (segments.length === 0) return;
      const charsPerSecond = 13 * velocitaRef.current;
      let currentOffset = 0;
      for (let i = 0; i < currentIndexRef.current && i < segments.length; i++) {
        currentOffset += segments[i].testoParlato.length;
      }
      const targetCharOffset = Math.max(
        0,
        currentOffset + Math.round(deltaSeconds * charsPerSecond)
      );

      let acc = 0;
      let targetIdx = segments.length - 1;
      for (let i = 0; i < segments.length; i++) {
        const len = segments[i].testoParlato.length;
        if (acc + len >= targetCharOffset) {
          targetIdx = i;
          break;
        }
        acc += len;
      }

      // Ensure at least 1 segment step when skipping forward/back
      if (deltaSeconds > 0 && targetIdx === currentIndexRef.current && targetIdx < segments.length - 1) {
        targetIdx += 1;
      } else if (deltaSeconds < 0 && targetIdx === currentIndexRef.current && targetIdx > 0) {
        targetIdx -= 1;
      }

      if (statoRef.current === 'playing' || statoRef.current === 'idle' || statoRef.current === 'ended') {
        if (isSupported) {
          if (tappa) onStopStartedRef.current?.(tappa.numero);
          speakSegments(segments, targetIdx, velocitaRef.current);
        }
      } else {
        currentIndexRef.current = targetIdx;
        setActiveSegmentIndex(targetIdx);
        setCharInSegment(0);
      }
    },
    [isSupported, segments, speakSegments, tappa]
  );

  const setVelocita = useCallback(
    (newSpeed: VelocitaLettura) => {
      velocitaRef.current = newSpeed;
      setVelocitaState(newSpeed);
      if (statoRef.current === 'playing') {
        speakSegments(segments, currentIndexRef.current, newSpeed);
      }
    },
    [segments, speakSegments]
  );

  const totalChars = useMemo(
    () => segments.reduce((acc, s) => acc + s.testoParlato.length, 0),
    [segments]
  );

  const progress = useMemo(() => {
    if (stato === 'ended') return 100;
    if (stato === 'idle' || totalChars === 0) return 0;
    let completed = 0;
    for (let i = 0; i < activeSegmentIndex && i < segments.length; i++) {
      completed += segments[i].testoParlato.length;
    }
    completed += Math.min(charInSegment, segments[activeSegmentIndex]?.testoParlato.length || 0);
    return Math.min(100, Math.round((completed / totalChars) * 100));
  }, [activeSegmentIndex, charInSegment, segments, stato, totalChars]);

  const estimatedSeconds = useMemo(() => {
    if (totalChars === 0) return 0;
    return Math.max(5, Math.round(totalChars / (13 * velocita)));
  }, [totalChars, velocita]);

  return {
    isSupported,
    stato,
    velocita,
    segments,
    activeSegmentIndex,
    progress,
    estimatedSeconds,
    voiceName,
    play,
    playStop,
    pause,
    togglePlayPause,
    stop,
    jumpToSegment,
    skipSeconds,
    setVelocita,
  };
}
