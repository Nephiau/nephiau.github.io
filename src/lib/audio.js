const STORAGE_KEY = 'nephia-music'
const SRC = '/assets/soundtrack.mp3'
const VOLUME = 0.35

let audio = null

function getAudio() {
  if (typeof window === 'undefined') return null
  if (!audio) {
    audio = new Audio(SRC)
    audio.loop = true
    audio.volume = VOLUME
    audio.preload = 'auto'
  }
  return audio
}

export function musicEnabled() {
  if (typeof window === 'undefined') return true
  return window.localStorage.getItem(STORAGE_KEY) !== 'off'
}

export function setMusicEnabled(on) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(STORAGE_KEY, on ? 'on' : 'off')
}

/**
 * Try to start the backing track. Returns true if it is actually playing.
 * Browsers refuse audio without a gesture, so a rejected promise is expected
 * on a cold load — the caller falls back to a one-shot interaction listener.
 */
export function startMusic() {
  const el = getAudio()
  if (!el || !musicEnabled()) return Promise.resolve(false)
  const p = el.play()
  if (!p || typeof p.then !== 'function') {
    return Promise.resolve(!el.paused)
  }
  return p.then(
    () => true,
    () => false,
  )
}

export function pauseMusic() {
  const el = getAudio()
  if (el) el.pause()
}

export function isPlaying() {
  const el = getAudio()
  return !!el && !el.paused
}

/**
 * Arm the soundtrack to begin on the visitor's very first interaction.
 * Browsers block audio before a gesture, so this is as automatic as it gets:
 * the moment they move, tap, scroll or press a key, playback starts.
 */
let primed = false
export function primeMusic() {
  if (typeof window === 'undefined' || primed) return
  if (!musicEnabled()) return
  primed = true

  const events = ['pointerdown', 'keydown', 'wheel', 'touchstart']

  const cleanup = () => {
    events.forEach((e) => window.removeEventListener(e, attempt, { capture: true }))
    primed = false
  }

  function attempt() {
    startMusic().then((playing) => {
      if (playing) cleanup()
    })
  }

  events.forEach((e) =>
    window.addEventListener(e, attempt, { capture: true, passive: true }),
  )
}
