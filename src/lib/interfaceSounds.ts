// Offsets and lengths in seconds in the single, mono interface.wav recording.
const cues = {
  swing:   { start: 0,    length: .32, gain: .18, rate: 1,    cooldown: 470 },
  flip:    { start: .32,  length: .28, gain: .16, rate: 1,    cooldown: 220 },
  select:  { start: .60,  length: .20, gain: .25, rate: 1.14, cooldown: 95 },
  filter:  { start: .60,  length: .20, gain: .22, rate: .88,  cooldown: 120 },
  panel:   { start: .32,  length: .28, gain: .09, rate: 1.28, cooldown: 260 },
  confirm: { start: .60,  length: .20, gain: .28, rate: 1.48, cooldown: 120 },
};

type Cue = keyof typeof cues;
const preference = "portfolio-sound";
const lastPlayed = new Map<Cue, number>();
let enabled = true;
let context: AudioContext | undefined;
let recording: Promise<AudioBuffer | null> | undefined;

// Browsers may only start audio during a direct gesture. Never queue a hover
// while locked, or it could play later during an unrelated interaction.
function unlock() {
  if (!enabled || !window.AudioContext || document.hidden) return;
  try {
    const audio = context ??= new AudioContext({ latencyHint: "interactive" });
    if (audio.state !== "running") void audio.resume().catch(() => {});
    recording ??= fetch("/sounds/interface.wav")
      .then((response) => response.arrayBuffer())
      .then((bytes) => audio.decodeAudioData(bytes))
      .catch(() => {
        if (context === audio) recording = undefined;
        return null;
      });
  } catch {
    // The portfolio remains interactive even if audio is unavailable.
  }
}

function silence() {
  const audio = context;
  context = undefined;
  recording = undefined;
  lastPlayed.clear();
  if (audio) void audio.close().catch(() => {});
}

export function soundEnabled() {
  return enabled;
}

export function subscribeToSound(update: () => void) {
  function readPreference() {
    try {
      enabled = localStorage.getItem(preference) !== "off";
    } catch {
      // Keep the in-memory preference when storage is disabled.
    }
    if (!enabled) silence();
    update();
  }

  readPreference();
  window.addEventListener("storage", readPreference);
  window.addEventListener("soundchange", update);
  window.addEventListener("pointerdown", unlock, true);
  window.addEventListener("pointerup", unlock, true);
  window.addEventListener("keydown", unlock, true);
  return () => {
    window.removeEventListener("storage", readPreference);
    window.removeEventListener("soundchange", update);
    window.removeEventListener("pointerdown", unlock, true);
    window.removeEventListener("pointerup", unlock, true);
    window.removeEventListener("keydown", unlock, true);
    silence();
  };
}

export function toggleSound() {
  enabled = !enabled;
  try {
    localStorage.setItem(preference, enabled ? "on" : "off");
  } catch {
    // Keep the toggle usable in private browsing.
  }
  window.dispatchEvent(new Event("soundchange"));
  if (enabled) {
    unlock();
    playSound("confirm");
  } else {
    silence();
  }
}

export async function playSound(name: Cue, strength = 1) {
  const audio = context;
  if (!enabled || !audio || !recording || document.hidden) return;
  const cue = cues[name];
  const now = performance.now();
  if (now - (lastPlayed.get(name) ?? -Infinity) < cue.cooldown) return;
  lastPlayed.set(name, now);
  const buffer = await recording;
  if (!buffer || audio !== context || audio.state !== "running" ||
      document.hidden || performance.now() - now > 250 || lastPlayed.get(name) !== now) return;

  const source = audio.createBufferSource();
  const volume = audio.createGain();
  source.buffer = buffer;
  source.playbackRate.value = cue.rate;
  volume.gain.value = cue.gain * strength;
  source.connect(volume).connect(audio.destination);
  source.start(0, cue.start, cue.length);
}
