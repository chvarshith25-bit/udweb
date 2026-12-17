// Only explicit choices carry between the film and FM. Autoplay denial isn't a mute.
const key = 'udhbhav:muted';
let muted = false;
try {
  muted = sessionStorage.getItem(key) === 'true';
} catch { /* Storage may be disabled. */ }

export function isMuted() {
  return muted;
}

export function setMuted(value) {
  muted = value;
  try {
    sessionStorage.setItem(key, String(value));
  } catch { /* Keep the choice in memory. */ }
}

export function onAudioGesture(control, attempt, signal) {
  const activate = (event) => {
    if (!event.composedPath().includes(control)) attempt();
  };
  for (const type of ['click', 'keydown', 'pointerup']) {
    window.addEventListener(type, activate, { signal });
  }
}
