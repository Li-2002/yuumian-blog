import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

export const rhythms = [
  { label: '单拍', offsets: [0] },
  { label: '二等分', offsets: [0, 1 / 2] },
  { label: '三连音', offsets: [0, 1 / 3, 2 / 3] },
  { label: '四等分', offsets: [0, 1 / 4, 1 / 2, 3 / 4] },
  { label: '前八后十六', offsets: [0, 1 / 2, 3 / 4] },
  { label: '前十六后八', offsets: [0, 1 / 4, 1 / 2] },
]

export const minTempo = 30
export const maxTempo = 240

// The practice clock keeps running across pauses and client-side navigation.
let practiceStartedAt: number | undefined

export function useMetronome() {
  const bpm = ref(120)
  const beats = ref(4)
  const accent = ref(true)
  const pattern = ref(0)
  const volume = ref(70)
  const playing = ref(false)
  const starting = ref(false)
  const error = ref('')
  const activeBeat = ref(0)
  const arm = ref<SVGGElement>()
  const taps = ref<number[]>([])
  const seconds = ref(0)
  const stage = computed(() => Math.min(3, Math.floor(seconds.value / 600)))
  const elapsed = computed(() => {
    const min = Math.floor(seconds.value / 60)
    return [min, seconds.value % 60].map(n => String(n).padStart(2, '0')).join(':')
  })

  let context: AudioContext | undefined
  let output: GainNode
  let clicks: Float32Array[]
  let source: AudioBufferSourceNode | undefined
  let origin = 0
  let period = 0
  let frame = 0
  let clock: number
  let resetTaps: number
  let reducedMotion: MediaQueryList

  function setTempo(value: number) {
    bpm.value = Math.min(maxTempo, Math.max(minTempo, Math.round(value)))
  }

  function tap(event: MouseEvent) {
    const now = event.timeStamp
    const times = taps.value
    if (times.length === 4 || now - times[times.length - 1] > 2300)
      times.length = 0
    times.push(now)
    if (times.length === 4)
      setTempo(180000 / (now - times[0]))
    window.clearTimeout(resetTaps)
    resetTaps = window.setTimeout(() => { taps.value = [] }, times.length === 4 ? 1000 : 2300)
  }

  // Synthesize just three short clicks once, including during live slider drags.
  function makeClick(rate: number, frequency: number, level: number) {
    const sound = new Float32Array(Math.round(rate * 0.045))
    for (let i = 0; i < sound.length; i++) {
      const t = i / rate
      const envelope = Math.min(1, t * 1000) * Math.exp(-145 * t)
      sound[i] = level * envelope * Math.sin(2 * Math.PI * frequency * t)
    }
    return sound
  }

  // The audio thread loops one bar even if animation frames are delayed.
  function scheduleBar() {
    if (!context || !playing.value)
      return
    const rate = context.sampleRate
    const length = Math.round(rate * 60 / bpm.value * beats.value)
    const buffer = context.createBuffer(1, length, rate)
    const samples = buffer.getChannelData(0)
    for (let beat = 0; beat < beats.value; beat++) {
      for (const offset of rhythms[pattern.value].offsets) {
        const click = offset ? clicks[2] : accent.value && beat === 0 ? clicks[0] : clicks[1]
        const start = Math.round((beat + offset) * length / beats.value)
        samples.set(click, start)
      }
    }

    const next = context.createBufferSource()
    next.buffer = buffer
    next.loop = true
    next.connect(output)
    const when = context.currentTime + 0.006
    // Keep the fractional beat through live tempo and rhythm changes.
    const position = source ? (when - origin) / period : 0
    period = buffer.duration / beats.value
    origin = when - position * period
    next.start(when, (position % beats.value) * period)
    source?.stop(when)
    source = next
  }

  function draw() {
    if (!context || !playing.value)
      return
    const position = Math.max(0, (context.currentTime - origin) / period)
    activeBeat.value = Math.floor(position) % beats.value + 1
    if (arm.value && !reducedMotion.matches)
      arm.value.style.transform = `rotate(${-44 * Math.cos(position * Math.PI)}deg)`
    frame = requestAnimationFrame(draw)
  }

  function updateElapsed() {
    seconds.value = practiceStartedAt === undefined ? 0 : Math.floor((performance.now() - practiceStartedAt) / 1000)
  }

  async function start() {
    if (starting.value || playing.value)
      return
    starting.value = true
    error.value = ''
    try {
      if (!context) {
        context = new AudioContext()
        output = context.createGain()
        output.connect(context.destination)
        const rate = context.sampleRate
        clicks = [makeClick(rate, 1480, 0.85), makeClick(rate, 1040, 0.6), makeClick(rate, 760, 0.34)]
      }
      await context.resume()
      if (!starting.value)
        return
      output.gain.value = volume.value / 100
      playing.value = true
      scheduleBar()
      practiceStartedAt ??= performance.now()
      updateElapsed()
      draw()
    }
    catch {
      playing.value = false
      error.value = '无法播放声音，请检查浏览器的音频权限后重试。'
    }
    finally {
      starting.value = false
    }
  }

  function pause() {
    if (!playing.value)
      return
    playing.value = false
    cancelAnimationFrame(frame)
    source?.stop()
    source = undefined
    activeBeat.value = 0
    arm.value?.style.removeProperty('transform')
  }

  watch([bpm, beats, accent, pattern], scheduleBar)
  watch(volume, (value) => {
    if (context)
      output.gain.setTargetAtTime(value / 100, context.currentTime, 0.008)
  })

  onMounted(() => {
    reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    updateElapsed()
    clock = window.setInterval(updateElapsed, 250)
  })
  onBeforeUnmount(() => {
    starting.value = false
    pause()
    window.clearInterval(clock)
    window.clearTimeout(resetTaps)
    void context?.close()
  })

  return {
    bpm, beats, accent, pattern, volume, playing, starting, error,
    activeBeat, arm, taps, stage, elapsed, setTempo, tap, start, pause,
  }
}
