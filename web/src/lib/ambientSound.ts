"use client";

// The ambient sound from today's site (studio.js), shared by every page.
// Sound always starts OFF. It only plays after the visitor presses a sound button,
// and every sound button on the site controls this same one sound.

import { useSyncExternalStore } from "react";

let audio: AudioContext | null = null;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

// Six soft tones that slowly pulse, faded in over two seconds.
function build(context: AudioContext) {
  const volume = context.createGain();
  volume.gain.value = 0;
  volume.gain.linearRampToValueAtTime(0.035, context.currentTime + 2);
  volume.connect(context.destination);

  for (const pitch of [110, 164.81, 220.25, 277.18, 329.63, 415.3]) {
    const tone = context.createOscillator();
    const gain = context.createGain();
    const pulse = context.createOscillator();
    const depth = context.createGain();
    tone.frequency.value = pitch;
    gain.gain.value = 0.4;
    depth.gain.value = 0.36;
    pulse.frequency.value = pitch / 3300;
    pulse.connect(depth).connect(gain.gain);
    tone.connect(gain).connect(volume);
    tone.start();
    pulse.start();
  }
}

/** Turn the sound on if it's off, or off if it's on. */
export async function toggleSound() {
  if (!audio) {
    audio = new AudioContext();
    build(audio);
    audio.onstatechange = notify;
    await audio.resume();
  } else if (audio.state === "running") {
    await audio.suspend();
  } else {
    await audio.resume();
  }
  notify();
}

function isPlaying() {
  return audio?.state === "running";
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** React hook: true while the ambient sound is playing. */
export function useSoundPlaying(): boolean {
  return useSyncExternalStore(subscribe, isPlaying, () => false);
}
