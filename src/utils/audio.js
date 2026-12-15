// ──────────────────────────────────────────────────
// ElevenLabs Audio Engine & Hook
// Pre-generated audio only. No API fallback.
// Uses a global sequence token and shared mute state.
// ──────────────────────────────────────────────────

import { useState, useEffect, useCallback } from 'react';
import { audioMap } from './audioMap';

const audioCache = new Map();
let activeAudio = null;
let globalToken = 0;

// Shared mute state across all components
let globalAudioEnabled = true;
const listeners = new Set();

function notifyListeners() {
  listeners.forEach(fn => fn(globalAudioEnabled));
}

export function getAudioUrl(text) {
  if (audioCache.has(text)) return audioCache.get(text);

  const path = audioMap[text];
  if (!path) {
    return null;
  }

  audioCache.set(text, path);
  return path;
}

export function stopNarration() {
  globalToken++;
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio = null;
  }
}

function playSingle(text, token) {
  return new Promise((resolve) => {
    if (globalToken !== token || !globalAudioEnabled) { resolve(); return; }

    const url = getAudioUrl(text);
    if (!url) { resolve(); return; }

    if (activeAudio) {
      activeAudio.pause();
      activeAudio = null;
    }

    if (globalToken !== token || !globalAudioEnabled) { resolve(); return; }

    const audio = new Audio(url);
    activeAudio = audio;

    const cleanup = () => {
      if (activeAudio === audio) activeAudio = null;
      resolve();
    };

    audio.onended = cleanup;
    audio.onerror = cleanup;

    audio.play().catch(() => {
      cleanup();
    });
  });
}

export function narrateSequence(segments) {
  stopNarration();
  if (!globalAudioEnabled || !segments || segments.length === 0) {
    return () => {};
  }
  const myToken = globalToken;

  (async () => {
    for (const seg of segments) {
      if (globalToken !== myToken || !globalAudioEnabled) break;
      if (seg?.text) {
        await playSingle(seg.text, myToken);
      }
    }
  })();

  return () => {
    if (globalToken === myToken) stopNarration();
  };
}

export function useAudio() {
  const [isAudioEnabled, setIsAudioEnabled] = useState(globalAudioEnabled);

  useEffect(() => {
    listeners.add(setIsAudioEnabled);
    return () => listeners.delete(setIsAudioEnabled);
  }, []);

  const toggleAudio = useCallback(() => {
    globalAudioEnabled = !globalAudioEnabled;
    if (!globalAudioEnabled) stopNarration();
    notifyListeners();
  }, []);

  const playSequence = useCallback((segments) => {
    if (!globalAudioEnabled) return () => {};
    return narrateSequence(segments);
  }, []);

  const playText = useCallback((text, style = 'statement') => {
    if (!globalAudioEnabled) return () => {};
    return narrateSequence([{ text, style }]);
  }, []);

  const stop = useCallback(() => {
    stopNarration();
  }, []);

  return { isAudioEnabled, toggleAudio, playSequence, playText, stop };
}
