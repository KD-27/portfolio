import { useSyncExternalStore } from 'react';

// Every silent loop on the page shares one switch, so either pause button stops them all.
// Visitors who ask their system for less motion get the stills until they press play.
let playing = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const useClipsPlaying = () => useSyncExternalStore(subscribe, () => playing);

export const toggleClips = () => {
  playing = !playing;
  listeners.forEach((listener) => listener());
};
