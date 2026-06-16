// ──────────────────────────────────────────────────
// ElevenLabs Audio Engine & Hook
// Matches equal-tau.vercel.app audio pipeline
// ──────────────────────────────────────────────────

import { useState, useEffect, useRef, useCallback } from 'react';
import { audioMap } from './audioMap';

// Voice IDs (mirrors reference implementation)
export const VOICES = {
  narrator: 'pNInz6obbfIdG2f91Xk1', // Rachel - friendly, clear
  coach: 'TxGEqn5rmPaaZc5yW5dD',    // Orbit - encouraging
};

// Internal cache for pre-loaded sounds
const audioCache = new Map();
// Global ref for the currently playing narration (to allow stopping)
let activeAudio = null;

/**
 * Fetches the URL for an audio file.
 * Fallback 1: Pre-generated local file (via audioMap)
 * Fallback 2: ElevenLabs API (if key provided)
 */
export async function getAudioUrl(text, voiceId = VOICES.narrator) {
  // Check memory cache
  const cacheKey = `${voiceId}_${text}`;
  if (audioCache.has(cacheKey)) {
    return audioCache.get(cacheKey);
  }

  // Check static map (pre-generated files)
  // The key generation matches what scripts/generate_audio.js produces
  const safeText = text.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 30).toLowerCase();
  const mapKey = `${voiceId}_${safeText}`;
  if (audioMap[mapKey]) {
    const url = `/audio/${audioMap[mapKey]}`;
    audioCache.set(cacheKey, url);
    return url;
  }

  // Fallback to API if VITE_ELEVENLABS_API_KEY exists
  const apiKey = import.meta.env.VITE_ELEVENLABS_API_KEY;
  if (!apiKey) {
    console.warn('ElevenLabs API key missing and audio not pre-generated. Silent skip.');
    return null;
  }

  try {
    const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
      method: 'POST',
      headers: {
        'Accept': 'audio/mpeg',
        'xi-api-key': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text,
        model_id: 'eleven_monolingual_v1',
        voice_settings: { stability: 0.5, similarity_boost: 0.75 },
      }),
    });

    if (!response.ok) throw new Error('ElevenLabs API error');
    
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    audioCache.set(cacheKey, url);
    return url;
  } catch (err) {
    console.error('Audio fetch failed:', err);
    return null;
  }
}

/**
 * Plays a text string as audio, returning a Promise that resolves when finished.
 */
export async function narrate(text, voiceId = VOICES.narrator) {
  stopNarration(); // Stop any currently playing audio

  const url = await getAudioUrl(text, voiceId);
  if (!url) return Promise.resolve(); // Silent skip

  return new Promise((resolve) => {
    const audio = new Audio(url);
    activeAudio = audio;
    
    audio.onended = () => {
      if (activeAudio === audio) activeAudio = null;
      resolve();
    };
    
    audio.onerror = () => {
      console.warn('Audio playback failed');
      resolve();
    };
    
    audio.play().catch(err => {
      console.warn('Audio auto-play blocked by browser:', err);
      resolve();
    });
  });
}

/**
 * Stops the currently playing narration immediately.
 */
export function stopNarration() {
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio = null;
  }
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

  const playText = useCallback(async (text, voiceId = VOICES.narrator) => {
    if (!isEnabledRef.current) return Promise.resolve();
    return narrate(text, voiceId);
  }, []);

  const stop = useCallback(() => {
    stopNarration();
  }, []);

  return { isAudioEnabled, toggleAudio, playText, stop };
}
