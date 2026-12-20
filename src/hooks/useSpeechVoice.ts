import { useCallback, useEffect, useRef, useState } from 'react';
import type { Locale } from '../types';

const SILENT_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

const MAX_CLIENT_CACHE = 20;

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

export function useSpeechVoice(locale: Locale) {
  const [isMuted, setIsMuted] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [needsUserTap, setNeedsUserTap] = useState(false);
  const [activeMessageId, setActiveMessageId] = useState<string | null>(null);

  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const isUnlockedRef = useRef(false);
  const blobCacheRef = useRef<Map<string, Blob>>(new Map());
  const safetyTimerRef = useRef<number | null>(null);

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

  const unlock = useCallback(() => {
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
  }, [ensureAudioElement]);

  const stop = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    clearSafetyTimer();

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
  }, [clearSafetyTimer, revokeCurrentUrl]);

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
      utterance.rate = 0.92;
      utterance.pitch = 1.0;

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
        Math.min(12000, Math.max(2500, text.length * 75)),
      );
    },
    [clearSafetyTimer, locale],
  );

  const playBlob = useCallback(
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
          return false;
        }
        return false;
      }
    },
    [clearSafetyTimer, ensureAudioElement, revokeCurrentUrl],
  );

  const speak = useCallback(
    async (text: string, messageId?: string, options?: { force?: boolean }) => {
      const cleaned = text.replace(/[*•]+/g, ' ').replace(/\s+/g, ' ').trim();
      if (!cleaned) return;
      if (isMuted && !options?.force) return;

      stop();
      const controller = new AbortController();
      abortRef.current = controller;

      const cacheKey = `${locale}:${cleaned.slice(0, 500)}`;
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

        const response = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: cleaned.slice(0, 500), lang: locale }),
          signal: controller.signal,
        });

        if (controller.signal.aborted) return;

        if (!response.ok) {
          speakWithBrowserFallback(cleaned, messageId);
          return;
        }

        const data = (await response.json()) as {
          audioBase64?: string;
          mimeType?: string;
          fallback?: boolean;
        };

        if (controller.signal.aborted) return;

        if (!data.audioBase64 || data.fallback) {
          speakWithBrowserFallback(cleaned, messageId);
          return;
        }

        const blob = base64ToBlob(data.audioBase64, data.mimeType || 'audio/wav');
        if (blobCacheRef.current.size >= MAX_CLIENT_CACHE) {
          const oldest = blobCacheRef.current.keys().next().value;
          if (oldest !== undefined) blobCacheRef.current.delete(oldest);
        }
        blobCacheRef.current.set(cacheKey, blob);

        await playBlob(blob, messageId, controller.signal);
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') return;
        speakWithBrowserFallback(cleaned, messageId);
      }
    },
    [isMuted, locale, playBlob, speakWithBrowserFallback, stop],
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
