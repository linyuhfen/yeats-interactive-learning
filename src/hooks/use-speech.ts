'use client';

import { useState, useRef, useCallback, useEffect } from 'react';

export interface SpeechState {
  isSpeaking: boolean;
  isPaused: boolean;
  currentWordIndex: number;
}

export interface UseSpeechOptions {
  onWordBoundary?: (charIndex: number) => void;
  onEnd?: () => void;
}

export function useSpeech(options: UseSpeechOptions = {}) {
  const { onWordBoundary, onEnd } = options;
  const [isSupported, setIsSupported] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentCharIndex, setCurrentCharIndex] = useState(-1);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Lazy-initialize support detection (avoid setState-in-effect)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if ('speechSynthesis' in window) {
      // Use a microtask to avoid synchronous setState in effect body
      Promise.resolve().then(() => setIsSupported(true));
    }
  }, []);

  const speak = useCallback((text: string, opts?: { rate?: number; pitch?: number; voice?: SpeechSynthesisVoice }) => {
    if (!isSupported) return;

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    // Small delay to ensure cancel completes
    setTimeout(() => {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = opts?.rate ?? 0.85;
      utterance.pitch = opts?.pitch ?? 0.95;
      utterance.volume = 1;

      // Try to find a British English voice for Yeats
      if (!opts?.voice) {
        const voices = window.speechSynthesis.getVoices();
        const preferredVoice =
          voices.find(v => v.lang === 'en-GB' && /Google|Daniel|Arthur|Kate|Serena/i.test(v.name)) ||
          voices.find(v => v.lang === 'en-GB') ||
          voices.find(v => v.lang.startsWith('en'));
        if (preferredVoice) {
          utterance.voice = preferredVoice;
        }
      } else {
        utterance.voice = opts.voice;
      }

      utterance.onboundary = (event) => {
        if (event.name === 'word' || event.name === undefined) {
          setCurrentCharIndex(event.charIndex);
          onWordBoundary?.(event.charIndex);
        }
      };

      utterance.onend = () => {
        setIsSpeaking(false);
        setIsPaused(false);
        setCurrentCharIndex(-1);
        onEnd?.();
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
        setIsPaused(false);
        setCurrentCharIndex(-1);
      };

      utteranceRef.current = utterance;
      window.speechSynthesis.speak(utterance);
      setIsSpeaking(true);
      setIsPaused(false);
    }, 50);
  }, [isSupported, onWordBoundary, onEnd]);

  const pause = useCallback(() => {
    if (!isSupported) return;
    window.speechSynthesis.pause();
    setIsPaused(true);
  }, [isSupported]);

  const resume = useCallback(() => {
    if (!isSupported) return;
    window.speechSynthesis.resume();
    setIsPaused(false);
  }, [isSupported]);

  const stop = useCallback(() => {
    if (!isSupported) return;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setIsPaused(false);
    setCurrentCharIndex(-1);
  }, [isSupported]);

  // Load voices when they become available
  useEffect(() => {
    if (!isSupported) return;
    const loadVoices = () => {
      window.speechSynthesis.getVoices();
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, [isSupported]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (isSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isSupported]);

  return {
    isSpeaking,
    isPaused,
    currentCharIndex,
    isSupported,
    speak,
    pause,
    resume,
    stop,
  };
}
