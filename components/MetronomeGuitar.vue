<script setup lang="ts">
import { computed, ref, shallowRef, useId } from 'vue'

defineEmits<{ close: [] }>()

const keys = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B']
const sharp = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B']
const flat = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B']
const scale = [0, 2, 4, 5, 7, 9, 11]
const tuning = [64, 59, 55, 50, 45, 40] // High E (first string) to low E.
const tonic = ref(0)
const names = computed(() => {
  if (tonic.value === 6)
    return sharp.map(name => name === 'F' ? 'E♯' : name)
  return [1, 3, 5, 8, 10].includes(tonic.value) ? flat : sharp
})

const strings = computed(() => tuning.map((open, index) =>
  Array.from({ length: 13 }, (_, fret) => {
    const midi = open + fret
    const pitch = midi % 12
    const name = names.value[pitch]
    const degree = scale.indexOf((pitch - tonic.value + 12) % 12) + 1
    const position = `${index + 1} 弦 · ${fret ? fret + ' 品' : '空弦'}`
    const note = name + (Math.floor(midi / 12) - 1)
    const hz = (440 * 2 ** ((midi - 69) / 12)).toFixed(2)
    const relation = degree ? `${keys[tonic.value]} 调 ${degree} 级` : '调外音'
    return { midi, pitch, name, degree, fret, detail: `${position} · ${note} · ${hz} Hz · ${relation}` }
  }),
))

type Fret = typeof strings.value[number][number]
const current = shallowRef<Fret>()
const pinned = shallowRef<Fret>()
const highlighted = computed(() => pinned.value ?? current.value)
const liquidId = useId()
const droplets = computed(() => strings.value.flatMap((row, index) => {
  const matches = row.filter(note => note.pitch === (highlighted.value?.pitch ?? tonic.value))
  return [0, 1].map(slot => {
    const note = matches[slot] ?? matches[0]
    return {
      key: `${index}-${slot}`,
      left: `${(note.fret + .5) / 13 * 100}%`,
      top: `${index * 33 + 16.5}px`,
      opacity: matches[slot] ? 1 : 0,
      background: highlighted.value && highlighted.value.midi !== note.midi ? '#b86520' : '#386be1',
    }
  })
}))

function pin(note: Fret) {
  pinned.value = pinned.value === note ? undefined : note
  current.value = undefined
}

// Voicings are written from string 6 to 1. -1 means mute and 0 means open.
const openChords: Record<string, number[]> = {
  C: [-1, 3, 2, 0, 1, 0],
  D: [-1, -1, 0, 2, 3, 2],
  Dm: [-1, -1, 0, 2, 3, 1],
  G: [3, 2, 0, 0, 0, 3],
  C7: [-1, 3, 2, 3, 1, 0],
  D7: [-1, -1, 0, 2, 1, 2],
  G7: [3, 2, 0, 0, 0, 1],
}

function voicing(root: number, quality: string) {
  const open = openChords[names.value[root] + quality]
  if (open)
    return open

  // Slide the E or A shape to the lower of the two available root positions.
  const e = (root + 12 - 4) % 12
  const a = (root + 12 - 9) % 12
  const minor = quality === 'm'
  const seventh = quality === '7'
  if (quality === 'dim')
    return a <= e ? [-1, a, a + 1, a + 2, a + 1, -1] : [e, e + 1, e + 2, e, -1, -1]
  return a <= e
    ? [-1, a, a + 2, a + (seventh ? 0 : 2), a + (minor ? 1 : 2), a]
    : [e, e + 2, e + (seventh ? 0 : 2), e + (minor ? 0 : 1), e, e]
}

const chords = computed(() => ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°', 'V7'].map((degree, i) => {
  const quality = ['', 'm', 'm', '', '', 'm', 'dim', '7'][i]
  const root = (tonic.value + scale[i === 7 ? 4 : i]) % 12
  const frets = voicing(root, quality)
  const base = Math.max(...frets) > 4 ? Math.min(...frets.filter(fret => fret > 0)) : 1
  const name = names.value[root] + quality
  const fingering = frets.map(fret => fret < 0 ? '×' : fret).join(' ')
  return { degree, name, frets, base, fingering }
}))
</script>

<template>
  <header class="guitar-header">
    <h2>吉他指板</h2>
    <label class="key-select">
      <select v-model.number="tonic" aria-label="选择大调" @change="current = pinned = undefined">
        <option v-for="(name, index) in keys" :key="name" :value="index">{{ name }} 调</option>
      </select>
      <i class="i-ri-arrow-down-s-line" />
    </label>
    <button class="close-panel" aria-label="收起吉他指板" @click="$emit('close')">
      <i class="i-ri-close-line" />
    </button>
  </header>
  <div class="board-label">
    <span>标准调弦 · 1 弦在上</span>
    <span class="legend"><i />同音高<i />不同八度</span>
  </div>
  <div class="board-scroll">
    <div class="fretboard" @pointerleave="current = undefined" @focusout="current = undefined">
      <svg class="liquid-filter" aria-hidden="true">
        <defs>
          <filter :id="liquidId" x="-30%" y="-30%" width="160%" height="160%" color-interpolation-filters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2" />
            <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" />
          </filter>
        </defs>
      </svg>
      <div class="note-flow" :style="{ filter: `url(#${liquidId})` }" aria-hidden="true">
        <template v-for="drop in droplets" :key="drop.key">
          <i class="drop-tail" :style="{ left: drop.left, top: drop.top, opacity: drop.opacity, background: drop.background }" />
          <i class="drop-head" :style="{ left: drop.left, top: drop.top, opacity: drop.opacity, background: drop.background }" />
        </template>
      </div>
      <div v-for="(row, i) in strings" :key="i" class="string" :style="{ '--weight': (1 + i * .22) + 'px' }">
        <button
          v-for="note in row" :key="note.fret" class="note"
          :class="{
            tonic: !highlighted && note.degree === 1,
            outside: !note.degree,
            unison: highlighted?.midi === note.midi,
            octave: highlighted && highlighted.pitch === note.pitch && highlighted.midi !== note.midi,
            pinned: pinned === note,
          }"
          :aria-label="note.detail" :aria-pressed="pinned === note"
          @pointerenter="current = note" @focus="current = note" @click="pin(note)"
        >
          <span>{{ note.name }}</span>
        </button>
      </div>
      <div class="fret-numbers">
        <span v-for="n in 13" :key="n" :class="{ marker: [3, 5, 7, 9, 12].includes(n - 1) }">
          {{ n - 1 }}
        </span>
      </div>
    </div>
  </div>
  <p class="note-detail" :class="{ 'is-pinned': pinned }">
    <span v-if="pinned" class="pin-state"><i class="i-ri-pushpin-2-fill" aria-hidden="true" /> 已固定</span>
    {{ highlighted?.detail ?? '悬停查看音符，点击固定，再次点击取消' }}
  </p>
  <div class="chord-header">
    <h3>{{ keys[tonic] }} 调常用和弦</h3>
    <span>左起 6 弦 · ○ 空弦 · × 不弹</span>
  </div>
  <div class="chords">
    <div
      v-for="chord in chords" :key="chord.degree" class="chord"
      role="img" :aria-label="chord.name + '，六弦到一弦 ' + chord.fingering" :title="chord.fingering"
    >
      <div><strong>{{ chord.name }}</strong><span>{{ chord.degree }}</span></div>
      <svg viewBox="0 0 103 100" aria-hidden="true">
        <path
          v-for="n in 5" :key="n" :d="`M22 ${18 + 18 * (n - 1)}h65`"
          stroke="currentColor" :stroke-width="n === 1 && chord.base === 1 ? 3 : 1"
        />
        <text v-if="chord.base > 1" x="11" y="31" fill="currentColor" style="font-size: 11px" text-anchor="middle">
          {{ chord.base }}
        </text>
        <g v-for="(fret, j) in chord.frets" :key="j" :transform="`translate(${22 + 13 * j} 0)`">
          <path d="M0 18V90" stroke="currentColor" />
          <path v-if="fret < 0" d="m-3 5 6 6m0-6-6 6" stroke="currentColor" stroke-width="1.6" />
          <circle v-else-if="fret === 0" cy="8" r="3.5" stroke="currentColor" stroke-width="1.5" fill="none" />
          <circle
            class="finger" r="5.2" fill="var(--blue)"
            :style="{ transform: `translateY(${fret > 0 ? 27 + 18 * (fret - chord.base) : 8}px)`, opacity: fret > 0 ? 1 : 0 }"
          />
        </g>
      </svg>
    </div>
  </div>
</template>

<style scoped>
.guitar-header, .board-label, .legend, .chord-header, .chord > div {
  display: flex;
  align-items: center;
}

.guitar-header { gap: 12px; }
.guitar-header h2 { font-size: 20px; font-weight: 700; margin: 0; }
.key-select { position: relative; }
.key-select select {
  background: var(--tint);
  appearance: none;
  padding: 7px 28px 7px 12px;
  color: var(--blue);
  border-radius: 10px;
  font-weight: 600;
  height: 39px;
}

.key-select i {
  position: absolute;
  top: 50%;
  right: 7px;
  transform: translateY(-50%);
  color: var(--blue);
  pointer-events: none;
}
.close-panel {
  margin-left: auto;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  font-size: 22px;
  color: var(--muted);
  border-radius: 50%;
}
.board-label, .chord-header {
  justify-content: space-between;
  color: var(--muted);
  font-size: 12px;
}
.board-label { margin: 20px 0 10px; }
.legend { gap: 5px; }
.legend i {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #4076ed;
}
.legend i + i { margin-left: 7px; background: #b86520; }
.board-scroll { overflow-x: auto; scrollbar-width: thin; }
.fretboard { position: relative; min-width: 494px; padding: 2px; }
.liquid-filter { position: absolute; width: 0; height: 0; pointer-events: none; }
.note-flow { position: absolute; inset: 2px 2px auto; height: 198px; pointer-events: none; z-index: 1; }
.note-flow i {
  position: absolute;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  transition: left .38s var(--ease), opacity .22s, background-color .3s;
}
.note-flow .drop-tail {
  width: 20px;
  height: 20px;
  transition: left .58s var(--ease), opacity .22s, background-color .3s;
}
.string, .fret-numbers { display: grid; grid-template-columns: repeat(13, 1fr); }
.string {
  background: linear-gradient(var(--line), var(--line)) center / 100% var(--weight) no-repeat;
}
.note {
  position: relative;
  display: grid;
  place-items: center;
  border-right: 1px solid var(--line);
  height: 33px;
}
.note:first-child { border-right: 3px solid var(--muted); }
.note::before {
  content: '';
  position: absolute;
  width: 26px;
  height: 26px;
  background: var(--base);
  border-radius: 50%;
  transition: background-color .3s;
}
.note span {
  position: relative;
  z-index: 2;
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  font: 600 12px Arial, sans-serif;
  border-radius: 50%;
  transition: color .2s, transform .3s var(--ease);
}
.outside::before { background: var(--paper); }
.outside span { color: var(--muted); font-weight: 400; }
.tonic::before, .unison::before { background: #386be1; }
.octave::before { background: #b86520; }
.tonic span, .unison span, .octave span { color: white; }
.unison span, .octave span { transform: scale(1.08); }
.pinned::after {
  content: '';
  position: absolute;
  z-index: 3;
  right: calc(50% - 16px);
  bottom: 1px;
  width: 8px;
  height: 8px;
  border: 2px solid var(--paper);
  border-radius: 50%;
  background: var(--ink);
}
.fret-numbers { text-align: center; margin-top: 4px; font-size: 11px; color: var(--muted); }
.marker { font-weight: 700; color: var(--blue); }
.note-detail {
  margin: 8px 0 0;
  line-height: 20px;
  min-height: 36px;
  padding: 8px 3px;
  border-radius: 8px;
  background: var(--base);
  color: var(--muted);
  font-size: 13px;
  text-align: center;
}
.note-detail.is-pinned { color: var(--ink); background: var(--tint); }
.pin-state { display: inline-flex; align-items: center; gap: 3px; margin-right: 8px; color: var(--blue); font-weight: 600; }
.chord-header { margin: 18px 0 10px; }
.chord-header h3 { font-size: 16px; font-weight: 600; color: var(--ink); margin: 0; }
.chords { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
.chord { border: 1px solid var(--line); border-radius: 12px; padding: 5px 0; }
.chord > div { justify-content: center; gap: 6px; font-size: 16px; }
.chord span { color: var(--muted); font-size: 12px; }
.chord svg { display: block; height: 94px; width: 100%; color: var(--muted); }
.finger { transition: transform .32s var(--ease), opacity .2s; }
@media (max-width: 540px) {
  .chords { gap: 6px; }
  .chord > div { flex-direction: column; gap: 0; font-size: 14px; }
  .chord svg { height: auto; }
  .note-detail { min-height: 56px; display: grid; place-items: center; }
  .chord-header h3 { font-size: 14px; }
  .chord-header span, .board-label { font-size: 11px; }
}
@media (max-width: 365px) {
  .board-label, .chord-header { flex-wrap: wrap; gap: 5px; }
  .chords { grid-template-columns: repeat(3, 1fr); }
}
</style>
