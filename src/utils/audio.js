// ──────────────────────────────────────────────────
// ElevenLabs Audio Engine & Hook
// Pre-generated audio only. No API fallback.
// Uses a global sequence token to prevent overlapping audio.
// ──────────────────────────────────────────────────

import { useState, useEffect, useRef, useCallback } from 'react';
import { audioMap } from './audioMap';

// Internal URL cache (pre-loaded blob URLs for instant playback)
const audioCache = new Map();

// The single global audio element currently playing
let activeAudio = null;

// Monotonically increasing token. Every new sequence call bumps this.
// Any in-flight sequence that sees a stale token aborts immediately.
let globalToken = 0;

/**
 * Resolves a text string to its pre-generated static URL.
 * Returns null if the text has not been pre-generated.
 */
export function getAudioUrl(text) {
  if (audioCache.has(text)) return audioCache.get(text);

  const path = audioMap[text];
  if (!path) {
    console.warn(`[Audio] No pre-generated file for: "${text}". Skipping.`);
    return null;
  }

  audioCache.set(text, path);
  return path;
}

/**
 * Hard-stops whatever is currently playing and increments the global token.
 * All in-flight sequences will detect the token change and abort.
 */
export function stopNarration() {
  globalToken++; // invalidate all running sequences
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio = null;
  }
}

/**
 * Plays a single audio segment synchronously.
 * Resolves when the audio ends, or immediately if stopped/not found.
 * @param {string} text - The text string (must match audioMap key exactly)
 * @param {number} token - The sequence token at time of call; aborts if stale.
 */
function playSingle(text, token) {
  return new Promise((resolve) => {
    if (globalToken !== token) { resolve(); return; }

    const url = getAudioUrl(text);
    if (!url) { resolve(); return; }

    // Stop any previous audio first
    if (activeAudio) {
      activeAudio.pause();
      activeAudio = null;
    }

    if (globalToken !== token) { resolve(); return; }

    const audio = new Audio(url);
    activeAudio = audio;

    const cleanup = () => {
      if (activeAudio === audio) activeAudio = null;
      resolve();
    };

    audio.onended = cleanup;
    audio.onerror = () => {
      console.warn(`[Audio] Playback error for: "${text}"`);
      cleanup();
    };

    audio.play().catch((err) => {
      console.warn('[Audio] Autoplay blocked:', err.message);
      cleanup();
    });
  });
}

/**
 * Plays an array of narration segments { text, style } in strict sequence.
 * Any previous sequence is automatically stopped before this starts.
 * Returns a cleanup function that stops the sequence when called.
 *
 * @param {Array<{text: string, style: string}>} segments
 * @returns {() => void} cleanup function
 */
export function narrateSequence(segments) {
  stopNarration(); // stop any prior sequence; bumps globalToken
  const myToken = globalToken;

  (async () => {
    for (const seg of segments) {
      if (globalToken !== myToken) break; // aborted externally
      await playSingle(seg.text, myToken);
    }
  })();

  // Return a cancel function for useEffect cleanup
  return () => {
    if (globalToken === myToken) stopNarration();
  };
}

/**
 * React Hook for Audio Management
 */
export function useAudio() {
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const isEnabledRef = useRef(isAudioEnabled);

  useEffect(() => {
    isEnabledRef.current = isAudioEnabled;
    if (!isAudioEnabled) stopNarration();
  }, [isAudioEnabled]);

  const toggleAudio = useCallback(() => {
    setIsAudioEnabled(prev => !prev);
  }, []);

  /**
   * Play a sequence of segments.
   * Returns a cleanup / cancel function.
   */
  const playSequence = useCallback((segments) => {
    if (!isEnabledRef.current) return () => {};
    return narrateSequence(segments);
  }, []);

  /**
   * Play a single text string immediately, stopping anything currently playing.
   */
  const playText = useCallback((text, style = 'statement') => {
    if (!isEnabledRef.current) return () => {};
    return narrateSequence([{ text, style }]);
  }, []);

  const stop = useCallback(() => {
    stopNarration();
  }, []);

  return { isAudioEnabled, toggleAudio, playSequence, playText, stop };
}
