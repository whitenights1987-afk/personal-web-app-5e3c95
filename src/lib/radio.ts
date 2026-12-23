import { useSyncExternalStore } from 'react'

/**
 * A tiny radio that plays music generated in the browser with Web Audio, so
 * playback needs no account, licence or network. One instance is shared by the
 * porch and the house, so it keeps playing while you walk between rooms.
 */
export const stations = [
  {
    id: 'guitar',
    name: 'Blue Door Guitar',
    note: 'plucked strings, one open window',
  },
  {
    id: 'tide',
    name: 'Harbour, 4 a.m.',
    note: 'slow waves and a few far bells',
  },
  { id: 'waltz', name: 'Lemon Grove Waltz', note: 'three beats and no hurry' },
] as const

type State = {
  playing: boolean
  station: number
  volume: number
  error: boolean
}
let state: State = { playing: false, station: 0, volume: 0.6, error: false }
const initial = state
const listeners = new Set<() => void>()

function update(change: Partial<State>) {
  state = { ...state, ...change }
  listeners.forEach((listener) => listener())
}

export const useRadio = () =>
  useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
    () => state,
    () => initial,
  )

let ctx: AudioContext | undefined
let master: GainNode | undefined
let channel: GainNode | undefined
let timer: number | undefined
const strings = new Map<number, AudioBuffer>()

const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12)

/** Karplus-Strong: a burst of noise in a short averaging loop sounds like a string. */
function pluckedString(audio: AudioContext, midi: number) {
  const cached = strings.get(midi)
  if (cached) return cached
  const rate = audio.sampleRate
  const period = Math.round(rate / hz(midi))
  const buffer = audio.createBuffer(1, Math.round(rate * 2.4), rate)
  const out = buffer.getChannelData(0)
  for (let i = 0; i < out.length; i++) {
    out[i] =
      i < period
        ? Math.random() * 2 - 1
        : 0.498 * (out[i - period] + out[Math.max(0, i - period - 1)])
  }
  const fade = Math.round(rate * 0.1)
  for (let i = 0; i < fade; i++) out[out.length - 1 - i] *= i / fade
  strings.set(midi, buffer)
  return buffer
}

function pluck(
  audio: AudioContext,
  to: AudioNode,
  midi: number,
  at: number,
  gain: number,
) {
  const source = audio.createBufferSource()
  source.buffer = pluckedString(audio, midi)
  const level = audio.createGain()
  level.gain.value = gain
  source.connect(level).connect(to)
  source.start(at)
}

function bell(audio: AudioContext, to: AudioNode, midi: number, at: number) {
  const tone = audio.createOscillator()
  tone.frequency.value = hz(midi)
  const level = audio.createGain()
  level.gain.setValueAtTime(0, at)
  level.gain.linearRampToValueAtTime(0.13, at + 0.04)
  level.gain.exponentialRampToValueAtTime(0.0005, at + 4)
  tone.connect(level).connect(to)
  tone.start(at)
  tone.stop(at + 4.1)
}

function waves(audio: AudioContext, to: AudioNode) {
  const buffer = audio.createBuffer(1, audio.sampleRate * 4, audio.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  const noise = audio.createBufferSource()
  noise.buffer = buffer
  noise.loop = true
  const filter = audio.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 520
  const level = audio.createGain()
  level.gain.value = 0.2
  const swell = audio.createOscillator()
  swell.frequency.value = 0.11
  const depth = audio.createGain()
  depth.gain.value = 0.14
  swell.connect(depth).connect(level.gain)
  noise.connect(filter).connect(level).connect(to)
  noise.start()
  swell.start()
  return () => {
    noise.stop()
    swell.stop()
  }
}

const guitarChords = [
  [45, 52, 57, 60, 64],
  [43, 50, 55, 59, 62],
  [41, 48, 53, 57, 60],
  [40, 47, 52, 56, 59],
]
const fingerPattern = [0, 2, 3, 4, 3, 2]
const waltzChords = [
  [48, 64, 67],
  [45, 60, 64],
  [50, 65, 69],
  [43, 59, 65],
]
const waltzTune = [
  76, 0, 74, 72, 0, 0, 77, 76, 74, 71, 0, 67, 72, 0, 76, 79, 0, 76, 74, 0, 72,
  71, 74, 0,
]
const bells = [69, 72, 76, 79, 81]

let stopWaves: (() => void) | undefined

function startStation() {
  if (!ctx || !master) return
  const audio = ctx
  window.clearInterval(timer)
  stopWaves?.()
  stopWaves = undefined
  channel?.disconnect()
  const out = audio.createGain()
  out.connect(master)
  channel = out

  const { id } = stations[state.station]
  if (id === 'tide') stopWaves = waves(audio, out)
  const beat = id === 'guitar' ? 0.25 : id === 'waltz' ? 0.42 : 1.7
  let step = 0
  let next = audio.currentTime + 0.1

  const schedule = () => {
    // Scheduling ahead keeps time even when a background tab slows its timers.
    while (next < audio.currentTime + 1.6) {
      if (id === 'guitar') {
        const chord = guitarChords[Math.floor(step / 12) % 4]
        const finger = step % 6
        pluck(
          audio,
          out,
          chord[fingerPattern[finger]],
          next,
          finger === 0 ? 0.5 : 0.3,
        )
      } else if (id === 'waltz') {
        const chord = waltzChords[Math.floor(step / 3) % 4]
        if (step % 3 === 0) pluck(audio, out, chord[0], next, 0.45)
        else chord.slice(1).forEach((n) => pluck(audio, out, n, next, 0.16))
        const tune = waltzTune[step % waltzTune.length]
        if (tune) pluck(audio, out, tune, next, 0.36)
      } else if (Math.random() < 0.6) {
        bell(audio, out, bells[Math.floor(Math.random() * bells.length)], next)
      }
      step++
      next += beat
    }
  }
  schedule()
  timer = window.setInterval(schedule, 300)
}

export async function toggleRadio() {
  if (state.playing) {
    update({ playing: false })
    await ctx?.suspend()
    return
  }
  try {
    const isNew = !ctx
    if (!ctx) {
      ctx = new AudioContext()
      master = ctx.createGain()
      master.gain.value = state.volume
      master.connect(ctx.destination)
    }
    await ctx.resume()
    if (isNew || !channel) startStation()
    update({ playing: true, error: false })
  } catch {
    update({ playing: false, error: true })
  }
}

export function changeStation(by: number) {
  update({ station: (state.station + by + stations.length) % stations.length })
  if (state.playing) {
    startStation()
    return
  }
  // Paused: silence the old station now, and build the new one on the next play.
  channel?.disconnect()
  channel = undefined
}

export function setVolume(volume: number) {
  update({ volume })
  if (ctx && master) master.gain.setTargetAtTime(volume, ctx.currentTime, 0.03)
}
