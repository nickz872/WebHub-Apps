"use client";

// The ambient sound, shared by every page.
// Sound always starts OFF. It only plays after the visitor presses a sound button,
// and every sound button on the site controls this same one sound.
//
// There are three soundscapes (the Lounge lets visitors choose):
//  - "night":  six soft tones that slowly pulse (today's site, studio.js)
//  - "rain":   a soft, filtered hiss, like rain on a window
//  - "hearth": a low, warm rumble, like a fire in the next room
// Only one plays at a time. Switching fades one out and the other in.

import { useSyncExternalStore } from "react";

export type Soundscape = "night" | "rain" | "hearth";

export const soundscapes: { id: Soundscape; label: string }[] = [
  { id: "night", label: "Night sky" },
  { id: "rain", label: "Soft rain" },
  { id: "hearth", label: "Hearth" },
];

const VOLUME = 0.035;

let audio: AudioContext | null = null;
let current: Soundscape = "night";
const scenes = new Map<Soundscape, GainNode>();
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

// Six soft tones that slowly pulse.
function buildNight(context: AudioContext, out: GainNode) {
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
    tone.connect(gain).connect(out);
    tone.start();
    pulse.start();
  }
}

// Two seconds of random noise, played on a loop.
// "Brown" noise is smoother and deeper than plain ("white") noise.
function noise(context: AudioContext, brown: boolean) {
  const buffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < data.length; i++) {
    const white = Math.random() * 2 - 1;
    last = brown ? (last + 0.02 * white) / 1.02 : white;
    data[i] = brown ? last * 3.5 : white;
  }
  const source = context.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  source.start();
  return source;
}

// Plain noise with the sharp top and the rumble filtered away.
function buildRain(context: AudioContext, out: GainNode) {
  const filter = context.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = 1400;
  filter.Q.value = 0.6;
  const gain = context.createGain();
  gain.gain.value = 0.9;
  noise(context, false).connect(filter).connect(gain).connect(out);
}

// Deep noise that slowly swells, like a fire breathing.
function buildHearth(context: AudioContext, out: GainNode) {
  const filter = context.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 500;
  const gain = context.createGain();
  gain.gain.value = 1.6;
  const swell = context.createOscillator();
  const depth = context.createGain();
  swell.frequency.value = 0.12;
  depth.gain.value = 0.5;
  swell.connect(depth).connect(gain.gain);
  swell.start();
  noise(context, true).connect(filter).connect(gain).connect(out);
}

function build(context: AudioContext) {
  const builders: Record<Soundscape, (c: AudioContext, out: GainNode) => void> = {
    night: buildNight,
    rain: buildRain,
    hearth: buildHearth,
  };
  for (const id of Object.keys(builders) as Soundscape[]) {
    const out = context.createGain();
    out.gain.value = 0;
    out.connect(context.destination);
    builders[id](context, out);
    scenes.set(id, out);
  }
  fadeTo(current);
}

// Fade the chosen soundscape in over two seconds and the others out.
function fadeTo(id: Soundscape) {
  if (!audio) return;
  const now = audio.currentTime;
  for (const [sceneId, gain] of scenes) {
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(gain.gain.value, now);
    gain.gain.linearRampToValueAtTime(sceneId === id ? VOLUME : 0, now + 2);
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

/** Choose a soundscape. It plays only if the sound is already on. */
export function setSoundscape(id: Soundscape) {
  current = id;
  fadeTo(id);
  notify();
}

function isPlaying() {
  return audio?.state === "running";
}

function chosen() {
  return current;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** React hook: true while the ambient sound is playing. */
export function useSoundPlaying(): boolean {
  return useSyncExternalStore(subscribe, isPlaying, () => false);
}

/** React hook: the chosen soundscape. */
export function useSoundscape(): Soundscape {
  return useSyncExternalStore(subscribe, chosen, (): Soundscape => "night");
}
