import { useCallback, useEffect, useRef, useState } from 'react';
import type { Locale } from '../types';

const SILENT_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

const MAX_CLIENT_CACHE = 24;
const STREAM_SAMPLE_RATE = 24000;

const PREFERRED_FEMALE_NAMES: Record<Locale, string[]> = {
  'pt-BR': ['francisca', 'thalita', 'fernanda', 'luciana', 'vitoria', 'maria', 'raquel', 'camila', 'google português', 'natural'],
  'en-US': ['ava', 'emma', 'aria', 'jenny', 'samantha', 'victoria', 'allison', 'zira', 'google us english', 'natural'],
  'es-ES': ['elvira', 'helena', 'lucia', 'monica', 'paulina', 'sabina', 'laura', 'google español', 'natural'],
  'fr-FR': ['denise', 'henriette', 'amélie', 'amelie', 'marie', 'hortense', 'audrey', 'google français', 'natural'],
};

const MALE_VOICE_HINTS = ['daniel', 'antonio', 'ricardo', 'felipe', 'alex', 'david', 'mark', 'jorge', 'pablo', 'thomas', 'paul', 'henri', 'male'];

function pickBestFemaleVoice(voices: SpeechSynthesisVoice[], locale: Locale): SpeechSynthesisVoice | null {
  if (!voices.length) return null;
  const langPrefix = locale.slice(0, 2).toLowerCase();
  const preferred = PREFERRED_FEMALE_NAMES[locale];

  const scored = voices
    .filter((voice) => voice.lang.toLowerCase().startsWith(langPrefix))
    .map((voice) => {
      const name = voice.name.toLowerCase();
      let score = voice.lang.toLowerCase() === locale.toLowerCase() ? 10 : 5;
      if (name.includes('neural') || name.includes('natural') || name.includes('online')) score += 20;
      if (name.includes('google') || name.includes('microsoft')) score += 6;
      if (preferred.some((hint) => name.includes(hint))) score += 15;
      if (name.includes('female')) score += 12;
      if (MALE_VOICE_HINTS.some((hint) => name.includes(hint))) score -= 25;
      return { voice, score };
    })
    .sort((a, b) => b.score - a.score);

  return scored[0]?.voice ?? null;
}

function base64ToBlob(base64: string, mimeType: string): Blob {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mimeType });
}

function buildWavBlobFromPcm(pcmChunks: Uint8Array[], sampleRate = STREAM_SAMPLE_RATE): Blob {
  const totalBytes = pcmChunks.reduce((sum, chunk) => sum + chunk.byteLength, 0);
  const wav = new Uint8Array(44 + totalBytes);
  const view = new DataView(wav.buffer);

  const writeAscii = (offset: number, value: string) => {
    for (let i = 0; i < value.length; i += 1) {
      wav[offset + i] = value.charCodeAt(i);
    }
  };

  writeAscii(0, 'RIFF');
  view.setUint32(4, 36 + totalBytes, true);
  writeAscii(8, 'WAVE');
  writeAscii(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeAscii(36, 'data');
  view.setUint32(40, totalBytes, true);

  let offset = 44;
  for (const chunk of pcmChunks) {
    wav.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return new Blob([wav], { type: 'audio/wav' });
}

function createAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  try {
    return new AudioCtx({ sampleRate: STREAM_SAMPLE_RATE });
  } catch {
    return new AudioCtx();
  }
}

export function useSpeechVoice(locale: Locale) {
  const [isMuted, setIsMuted] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [needsUserTap, setNeedsUserTap] = useState(false);
  const [activeMessageId, setActiveMessageId] = useState<string | null>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const nextPlayTimeRef = useRef<number>(0);

  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const isUnlockedRef = useRef(false);
  const blobCacheRef = useRef<Map<string, Blob>>(new Map());
  const safetyTimerRef = useRef<number | null>(null);

  // Pre-warm speechSynthesis voice list on browser mount for rare offline fallback.
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const synth = window.speechSynthesis;
    synth.getVoices();
    const handleVoices = () => {
      synth.getVoices();
    };
    synth.addEventListener?.('voiceschanged', handleVoices);
    return () => {
      synth.removeEventListener?.('voiceschanged', handleVoices);
    };
  }, []);

  const clearSafetyTimer = useCallback(() => {
    if (safetyTimerRef.current !== null) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
  }, []);

  const revokeCurrentUrl = useCallback(() => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
  }, []);

  const ensureAudioContext = useCallback((): AudioContext | null => {
    if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
      audioCtxRef.current = createAudioContext();
    }
    return audioCtxRef.current;
  }, []);

  const ensureAudioElement = useCallback((): HTMLAudioElement | null => {
    if (typeof window === 'undefined') return null;
    if (!audioElRef.current) {
      const el = new Audio();
      el.preload = 'auto';
      el.setAttribute('playsinline', 'true');
      audioElRef.current = el;
    }
    return audioElRef.current;
  }, []);

  const stopActiveWebAudio = useCallback(() => {
    for (const src of activeSourcesRef.current) {
      src.onended = null;
      try {
        src.stop();
      } catch {
        // Ignore already stopped source.
      }
      try {
        src.disconnect();
      } catch {
        // Ignore disconnect error.
      }
    }
    activeSourcesRef.current.clear();
    nextPlayTimeRef.current = 0;
  }, []);

  const unlock = useCallback(() => {
    const ctx = ensureAudioContext();
    if (ctx && ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }

    const el = ensureAudioElement();
    if (!el || isUnlockedRef.current) return;
    isUnlockedRef.current = true;
    setNeedsUserTap(false);
    try {
      el.muted = true;
      el.src = SILENT_WAV_DATA_URI;
      const playPromise = el.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            el.pause();
            el.currentTime = 0;
            el.muted = false;
          })
          .catch(() => {
            el.muted = false;
            isUnlockedRef.current = false;
          });
      } else {
        el.muted = false;
      }
    } catch {
      el.muted = false;
      isUnlockedRef.current = false;
    }
  }, [ensureAudioContext, ensureAudioElement]);

  const stop = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    clearSafetyTimer();
    stopActiveWebAudio();

    const el = audioElRef.current;
    if (el) {
      el.onended = null;
      el.onerror = null;
      el.onplay = null;
      el.pause();
      try {
        el.currentTime = 0;
      } catch {
        // Ignore seek errors on uninitialized elements.
      }
    }

    revokeCurrentUrl();

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    setIsLoadingAudio(false);
    setIsSpeaking(false);
    setActiveMessageId(null);
  }, [clearSafetyTimer, revokeCurrentUrl, stopActiveWebAudio]);

  const speakWithBrowserFallback = useCallback(
    (text: string, messageId?: string) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        setIsLoadingAudio(false);
        setIsSpeaking(false);
        setActiveMessageId(null);
        return;
      }

      const synth = window.speechSynthesis;
      synth.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = locale;
      utterance.rate = 1.0;
      utterance.pitch = 1.04;

      const selectedVoice = pickBestFemaleVoice(synth.getVoices(), locale);
      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }

      let settled = false;
      const settle = () => {
        if (settled) return;
        settled = true;
        clearSafetyTimer();
        setIsLoadingAudio(false);
        setIsSpeaking(false);
        setActiveMessageId(null);
      };

      utterance.onstart = () => {
        setIsLoadingAudio(false);
        setIsSpeaking(true);
        setActiveMessageId(messageId ?? null);
      };
      utterance.onend = settle;
      utterance.onerror = settle;

      synth.speak(utterance);

      clearSafetyTimer();
      safetyTimerRef.current = window.setTimeout(
        settle,
        Math.min(14000, Math.max(2500, text.length * 75)),
      );
    },
    [clearSafetyTimer, locale],
  );

  const cacheBlob = useCallback((key: string, blob: Blob) => {
    if (blobCacheRef.current.size >= MAX_CLIENT_CACHE) {
      const oldest = blobCacheRef.current.keys().next().value;
      if (oldest !== undefined) blobCacheRef.current.delete(oldest);
    }
    blobCacheRef.current.set(key, blob);
  }, []);

  const playBlobViaAudioElement = useCallback(
    async (blob: Blob, messageId: string | undefined, signal: AbortSignal): Promise<boolean> => {
      const el = ensureAudioElement();
      if (!el || signal.aborted) return false;

      revokeCurrentUrl();
      const url = URL.createObjectURL(blob);
      objectUrlRef.current = url;

      el.muted = false;
      el.volume = 1;
      el.src = url;
      el.load();

      el.onplay = () => {
        if (signal.aborted) return;
        setIsLoadingAudio(false);
        setIsSpeaking(true);
        setNeedsUserTap(false);
        setActiveMessageId(messageId ?? null);
      };

      el.onended = () => {
        clearSafetyTimer();
        revokeCurrentUrl();
        setIsLoadingAudio(false);
        setIsSpeaking(false);
        setActiveMessageId(null);
      };

      el.onerror = () => {
        clearSafetyTimer();
        revokeCurrentUrl();
        setIsLoadingAudio(false);
        setIsSpeaking(false);
        setActiveMessageId(null);
      };

      try {
        await el.play();
        return true;
      } catch (err) {
        if (signal.aborted) return false;
        const name = (err as Error)?.name;
        revokeCurrentUrl();
        setIsLoadingAudio(false);
        setIsSpeaking(false);
        setActiveMessageId(null);
        if (name === 'NotAllowedError') {
          setNeedsUserTap(true);
        }
        return false;
      }
    },
    [clearSafetyTimer, ensureAudioElement, revokeCurrentUrl],
  );

  const playBlob = useCallback(
    async (blob: Blob, messageId: string | undefined, signal: AbortSignal): Promise<boolean> => {
      const ctx = ensureAudioContext();
      if (ctx) {
        try {
          if (ctx.state === 'suspended') {
            await ctx.resume();
          }
          if (ctx.state === 'running') {
            const arrayBuffer = await blob.arrayBuffer();
            if (signal.aborted) return false;
            const decoded = await ctx.decodeAudioData(arrayBuffer.slice(0));
            if (signal.aborted) return false;

            stopActiveWebAudio();
            const source = ctx.createBufferSource();
            source.buffer = decoded;
            source.connect(ctx.destination);
            activeSourcesRef.current.add(source);

            source.onended = () => {
              activeSourcesRef.current.delete(source);
              if (!signal.aborted && activeSourcesRef.current.size === 0) {
                setIsLoadingAudio(false);
                setIsSpeaking(false);
                setActiveMessageId(null);
              }
            };

            setIsLoadingAudio(false);
            setIsSpeaking(true);
            setNeedsUserTap(false);
            setActiveMessageId(messageId ?? null);
            source.start(0);
            return true;
          }
        } catch {
          // Fall through to HTMLAudioElement if decodeAudioData fails.
        }
      }

      return playBlobViaAudioElement(blob, messageId, signal);
    },
    [ensureAudioContext, playBlobViaAudioElement, stopActiveWebAudio],
  );

  const streamNeuralVoice = useCallback(
    async (
      cleanedText: string,
      cacheKey: string,
      messageId: string | undefined,
      signal: AbortSignal,
    ): Promise<'played' | 'blocked' | 'failed'> => {
      const ctx = ensureAudioContext();
      if (!ctx || typeof ReadableStream === 'undefined') {
        return 'failed';
      }

      try {
        if (ctx.state === 'suspended') {
          await ctx.resume();
        }
      } catch {
        // Check state below.
      }

      const response = await fetch('/api/tts/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: cleanedText, lang: locale }),
        signal,
      });

      if (signal.aborted) return 'played';
      if (!response.ok || !response.body) {
        return 'failed';
      }

      if (ctx.state === 'suspended') {
        try {
          await ctx.resume();
        } catch {
          // Ignore.
        }
      }

      const reader = response.body.getReader();
      const collectedChunks: Uint8Array[] = [];
      let remainderByte: number | null = null;
      let hasScheduledAudio = false;
      nextPlayTimeRef.current = ctx.currentTime + 0.04;

      const schedulePcm = (pcmBytes: Uint8Array) => {
        if (signal.aborted || pcmBytes.byteLength < 2) return;

        const sampleCount = Math.floor(pcmBytes.byteLength / 2);
        const view = new DataView(pcmBytes.buffer, pcmBytes.byteOffset, sampleCount * 2);
        const floatSamples = new Float32Array(sampleCount);
        for (let i = 0; i < sampleCount; i += 1) {
          floatSamples[i] = view.getInt16(i * 2, true) / 32768;
        }

        const audioBuffer = ctx.createBuffer(1, sampleCount, STREAM_SAMPLE_RATE);
        audioBuffer.copyToChannel(floatSamples, 0);

        const source = ctx.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(ctx.destination);

        const startAt = Math.max(ctx.currentTime + 0.02, nextPlayTimeRef.current);
        nextPlayTimeRef.current = startAt + audioBuffer.duration;
        activeSourcesRef.current.add(source);

        source.onended = () => {
          activeSourcesRef.current.delete(source);
        };

        source.start(startAt);

        if (!hasScheduledAudio) {
          hasScheduledAudio = true;
          if (ctx.state === 'running') {
            setIsLoadingAudio(false);
            setIsSpeaking(true);
            setNeedsUserTap(false);
            setActiveMessageId(messageId ?? null);
          }
        }
      };

      while (true) {
        const { done, value } = await reader.read();
        if (signal.aborted) {
          void reader.cancel().catch(() => {});
          return 'played';
        }
        if (done) break;
        if (!value || value.byteLength === 0) continue;

        collectedChunks.push(value);

        let aligned: Uint8Array;
        if (remainderByte !== null) {
          aligned = new Uint8Array(1 + value.byteLength);
          aligned[0] = remainderByte;
          aligned.set(value, 1);
          remainderByte = null;
        } else {
          aligned = value;
        }

        if (aligned.byteLength % 2 === 1) {
          remainderByte = aligned[aligned.byteLength - 1];
          aligned = aligned.subarray(0, aligned.byteLength - 1);
        }

        schedulePcm(aligned);
      }

      if (!hasScheduledAudio || collectedChunks.length === 0) {
        return 'failed';
      }

      const wavBlob = buildWavBlobFromPcm(collectedChunks, STREAM_SAMPLE_RATE);
      cacheBlob(cacheKey, wavBlob);

      if (ctx.state !== 'running') {
        stopActiveWebAudio();
        setIsLoadingAudio(false);
        setIsSpeaking(false);
        setActiveMessageId(null);
        setNeedsUserTap(true);
        return 'blocked';
      }

      const remainingMs = Math.max(120, (nextPlayTimeRef.current - ctx.currentTime) * 1000 + 80);
      clearSafetyTimer();
      safetyTimerRef.current = window.setTimeout(() => {
        if (signal.aborted) return;
        setIsLoadingAudio(false);
        setIsSpeaking(false);
        setActiveMessageId(null);
      }, remainingMs);

      return 'played';
    },
    [cacheBlob, clearSafetyTimer, ensureAudioContext, locale, stopActiveWebAudio],
  );

  const speak = useCallback(
    async (text: string, messageId?: string, options?: { force?: boolean }) => {
      const cleaned = text.replace(/[*#_`•]+/g, ' ').replace(/\s+/g, ' ').trim();
      if (!cleaned) return;
      if (isMuted && !options?.force) return;

      stop();
      const controller = new AbortController();
      abortRef.current = controller;

      const trimmed = cleaned.slice(0, 520);
      const cacheKey = `${locale}:${trimmed}`;
      const cachedBlob = blobCacheRef.current.get(cacheKey);
      if (cachedBlob) {
        setIsLoadingAudio(true);
        setActiveMessageId(messageId ?? null);
        await playBlob(cachedBlob, messageId, controller.signal);
        return;
      }

      try {
        setIsLoadingAudio(true);
        setActiveMessageId(messageId ?? null);

        // Primary low-latency streaming human voice via native localized female concierge profile.
        const streamStatus = await streamNeuralVoice(
          trimmed,
          cacheKey,
          messageId,
          controller.signal,
        );
        if (controller.signal.aborted || streamStatus === 'played' || streamStatus === 'blocked') {
          return;
        }

        // Secondary unary neural voice fallback.
        const response = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: trimmed, lang: locale }),
          signal: controller.signal,
        });

        if (controller.signal.aborted) return;

        if (!response.ok) {
          speakWithBrowserFallback(trimmed, messageId);
          return;
        }

        const data = (await response.json()) as {
          audioBase64?: string;
          mimeType?: string;
          fallback?: boolean;
        };

        if (controller.signal.aborted) return;

        if (!data.audioBase64 || data.fallback) {
          speakWithBrowserFallback(trimmed, messageId);
          return;
        }

        const blob = base64ToBlob(data.audioBase64, data.mimeType || 'audio/wav');
        cacheBlob(cacheKey, blob);

        await playBlob(blob, messageId, controller.signal);
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') return;
        speakWithBrowserFallback(trimmed, messageId);
      }
    },
    [cacheBlob, isMuted, locale, playBlob, speakWithBrowserFallback, stop, streamNeuralVoice],
  );

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (next) stop();
      return next;
    });
  }, [stop]);

  useEffect(() => {
    return () => stop();
  }, [stop]);

  return {
    isMuted,
    isLoadingAudio,
    isSpeaking,
    needsUserTap,
    activeMessageId,
    unlock,
    speak,
    stop,
    toggleMute,
  };
}
