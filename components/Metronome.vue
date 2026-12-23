<script setup lang="ts">
import { nextTick, ref } from 'vue'
import { maxTempo, minTempo, useMetronome } from '../composables/useMetronome'
import MetronomeGuitar from './MetronomeGuitar.vue'
import MetronomeRhythms from './MetronomeRhythms.vue'

defineOptions({ inheritAttrs: false })

const {
  bpm, beats, accent, pattern, volume, playing, starting, error,
  activeBeat, arm, taps, stage, elapsed, setTempo, tap, start, pause,
} = useMetronome()
const unit = ref<2 | 4 | 8>(4)
const expanded = ref(false)
const guitar = ref<HTMLElement>()
const toggle = ref<HTMLButtonElement>()
const presets = [60, 75, 90, 100, 120, 140, 160, 180]

function editTempo(event: Event) {
  const input = event.target as HTMLInputElement
  if (Number.isFinite(input.valueAsNumber))
    setTempo(input.valueAsNumber)
  input.value = String(bpm.value)
}

async function toggleGuitar() {
  expanded.value = !expanded.value
  await nextTick()
  if (window.matchMedia('(max-width: 1150px)').matches) {
    const target = expanded.value ? guitar.value : toggle.value
    target?.scrollIntoView({
      block: 'start',
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  }
  if (!expanded.value)
    toggle.value?.focus({ preventScroll: true })
}
</script>

<template>
  <main class="studio" :class="{ expanded }">
    <section class="instrument surface" aria-label="节拍器">
      <header class="studio-header">
        <h1>
          <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
            <path d="M7 17 10 4h7l1 5m2.5 6.5L23 24H4l1-4h17M13.5 20 24 4m-6.5 5.5 4 2.5" />
          </svg>
          节拍器
        </h1>
        <div class="clock" :data-stage="stage" title="首次开始后持续计时，暂停节拍器不影响计时；刷新页面后归零">
          <i class="i-ri-timer-line" aria-hidden="true" />
          <div class="clock-readout">
            <span class="clock-label">练习时长</span>
            <strong aria-label="练习时长">{{ elapsed }}</strong>
          </div>
          <div v-if="stage" :key="stage" class="milestone" role="status">
            <span>已练习 {{ stage * 10 }} 分钟</span>
            <i v-for="n in 12" :key="n" :style="{ '--angle': n * 30 + 'deg' }" />
          </div>
        </div>
        <button
          ref="toggle" class="guitar-toggle" :aria-expanded="expanded" aria-controls="guitar-panel"
          @click="toggleGuitar"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m13 9 6-6 2 2-6 6m4-8 1-1 2 2-1 1M13.5 9c-2.4-2-5.6-1.1-6 1.6-.3 1.8-2.7.8-4.4 2.5-2 2-1.2 5 .9 7s5 2.4 7 .5c1.7-1.7.5-4 2.6-4.4 2.8-.6 3.3-3.8 1.5-5.6" />
            <circle cx="10" cy="14" r="1.7" />
            <path d="m5.5 16.5 2 2" />
          </svg>
          吉他指板
          <i class="i-ri-arrow-right-s-line" aria-hidden="true" />
        </button>
      </header>

      <div class="dial">
        <svg class="swing" viewBox="0 0 340 160" aria-hidden="true">
          <defs>
            <linearGradient id="sweep" x2="0" y2="1">
              <stop stop-color="currentColor" stop-opacity=".1" />
              <stop offset="1" stop-color="currentColor" stop-opacity="0" />
            </linearGradient>
          </defs>
          <path d="M43 83A144 144 0 0 1 297 83L170 151Z" fill="url(#sweep)" />
          <path d="M43 83A144 144 0 0 1 297 83" fill="none" stroke="currentColor" style="opacity: .23" stroke-width="1.5" />
          <g v-for="n in 49" :key="n" :transform="`rotate(${(n - 25) * 2.5} 170 151)`">
            <path
              :d="(n - 1) % 6 === 0 ? 'M170 14v14' : 'M170 14v6'" stroke="currentColor"
              :style="{ opacity: (n - 1) % 6 === 0 ? 0.85 : 0.38 }" stroke-linecap="round" stroke-width="2"
            />
          </g>
          <g ref="arm" class="arm" :class="{ resting: !playing }">
            <path d="M170 151V18" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
            <rect x="158" y="40" width="24" height="29" rx="6" fill="currentColor" />
            <path d="M164 51h12m-12 6h12" stroke="white" style="opacity: .75" stroke-width="2" stroke-linecap="round" />
          </g>
          <circle cx="170" cy="150" r="10" fill="currentColor" />
          <circle cx="170" cy="150" r="4" fill="var(--paper)" />
        </svg>
        <div class="readout">
          <button class="adjust" aria-label="减慢 1 BPM" :disabled="bpm <= minTempo" @click="setTempo(bpm - 1)">
            <i class="i-ri-subtract-line" />
          </button>
          <label class="tempo-display">
            <input
              type="number" inputmode="numeric" :min="minTempo" :max="maxTempo" :value="bpm"
              aria-label="每分钟拍数" @change="editTempo" @focus="($event.target as HTMLInputElement).select()"
              @keydown.enter="($event.target as HTMLInputElement).blur()"
            >
            <span>BPM</span>
          </label>
          <button class="adjust" aria-label="加快 1 BPM" :disabled="bpm >= maxTempo" @click="setTempo(bpm + 1)">
            <i class="i-ri-add-line" />
          </button>
        </div>
        <div class="beat-lights" :class="{ dense: beats > 8 }" aria-hidden="true">
          <span
            v-for="n in beats" :key="n"
            :class="{ strong: accent && n === 1, current: activeBeat === n }"
          />
        </div>
      </div>

      <div class="slider-row">
        <span>{{ minTempo }}</span>
        <input
          v-model.number="bpm" class="slider" type="range" :min="minTempo" :max="maxTempo"
          aria-label="速度滑轨" :aria-valuetext="bpm + ' BPM'"
          :style="{ '--progress': (bpm - minTempo) / (maxTempo - minTempo) * 100 + '%' }"
        >
        <span>{{ maxTempo }}</span>
      </div>
      <div class="presets" role="group" aria-label="预设速度">
        <button v-for="value in presets" :key="value" :aria-pressed="bpm === value" @click="setTempo(value)">
          {{ value }}
        </button>
      </div>

      <div class="transport">
        <button class="play" :disabled="starting" @click="playing ? pause() : start()">
          <i :class="playing ? 'i-ri-pause-fill' : 'i-ri-play-fill'" aria-hidden="true" />
          {{ playing ? '暂停' : '开始' }}
        </button>
        <button class="tap" aria-label="点击四次测速" title="跟着节奏连续点四次" @click="tap">
          <i class="i-ri-fingerprint-line" aria-hidden="true" />
          点击测速
          <span class="tap-count">{{ taps.length }}/4</span>
        </button>
      </div>
      <p v-if="error" role="alert">{{ error }}</p>

      <div class="settings">
        <label class="select-wrap">
          <select v-model.number="beats" aria-label="每小节拍数">
            <option v-for="n in 12" :key="n" :value="n">{{ n }} 拍</option>
          </select>
          <i class="i-ri-arrow-down-s-line" />
        </label>
        <label class="select-wrap">
          <select v-model.number="unit" aria-label="每拍时值">
            <option :value="2">二分音符</option>
            <option :value="4">四分音符</option>
            <option :value="8">八分音符</option>
          </select>
          <i class="i-ri-arrow-down-s-line" />
        </label>
        <button class="accent" role="switch" :aria-checked="accent" @click="accent = !accent">
          首拍重音 <span class="switch" />
        </button>
        <label class="volume">
          <i :class="volume ? 'i-ri-volume-up-line' : 'i-ri-volume-mute-line'" />
          <input v-model.number="volume" class="slider" type="range" aria-label="音量" :style="{ '--progress': volume + '%' }">
        </label>
      </div>
      <MetronomeRhythms v-model="pattern" :unit="unit" />
    </section>

    <Transition name="unfold">
      <aside v-show="expanded" id="guitar-panel" ref="guitar" class="guitar-panel surface" aria-label="吉他指板与和弦">
        <MetronomeGuitar @close="toggleGuitar" />
      </aside>
    </Transition>
  </main>
</template>

<style scoped>
.studio {
  --paper: var(--va-c-bg, #fff);
  --blue: #386be1;
  --tint: #edf4ff;
  --ink: #253756;
  --muted: #637591;
  --line: #dae4f2;
  --base: #f4f7fc;
  --ease: cubic-bezier(.22, .8, .3, 1);
  width: min(1400px, 100vw - 44px);
  margin: 0 auto;
  color: var(--ink);
  font-variant-numeric: tabular-nums;
  font-size: 14px;
  line-height: 1.5;
  display: grid;
  grid-template-columns: 48% 50%;
  gap: 2%;
  align-items: start;
}

:global(html.dark .studio) {
  --paper: #20232d;
  --ink: #edf3ff;
  --blue: #8cb4ff;
  --muted: #b0bed5;
  --base: #292e3a;
  --line: #3a4252;
  --tint: #25395a;
}

.studio, .studio :deep(*) { box-sizing: border-box; }
.studio :deep(button), .studio :deep(select), .studio input {
  font-family: inherit;
  cursor: pointer;
  touch-action: manipulation;
}

.studio :deep(button) {
  transition: transform .16s var(--ease), background-color .2s, color .2s, border-color .2s;
}

.studio :deep(button:active:not(:disabled)) { transform: scale(.96); }
.studio :deep(button:disabled) { opacity: .45; cursor: default; }
.studio :deep(:focus-visible) { outline: 2px solid var(--blue); outline-offset: 3px; }

.surface {
  min-width: 0;
  background: var(--paper);
  border: 1px solid color-mix(in srgb, var(--line) 70%, transparent);
  box-shadow: 0 16px 52px -20px rgb(40 77 134 / 18%), 0 3px 12px rgb(40 77 134 / 4%);
  border-radius: 24px;
}

.instrument {
  padding: 24px clamp(22px, 2.8vw, 42px) 26px;
  transform: translateX(54.16667%);
  transition: transform .5s var(--ease);
}

.expanded .instrument { transform: translateX(0); }
.guitar-panel { padding: 24px 26px; scroll-margin-top: 68px; }
.unfold-enter-active, .unfold-leave-active { transition: opacity .26s, transform .4s var(--ease); }
.unfold-enter-active { transition-delay: .11s; }
.unfold-enter-from, .unfold-leave-to { transform: translateX(16px); opacity: 0; }

.studio-header, .studio-header h1, .clock, .guitar-toggle, .readout, .slider-row,
.settings, .accent, .volume, .transport button {
  display: flex;
  align-items: center;
}

.studio-header h1 {
  gap: 8px;
  margin: 0;
  font-size: 21px;
  font-weight: 700;
}

.studio-header h1 svg { width: 28px; color: var(--blue); }
.clock {
  position: relative;
  margin-left: 16px;
  padding: 7px 12px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--tint);
  gap: 8px;
  color: var(--blue);
  transition: color .5s;
}
.clock > i { font-size: 23px; }
.clock-readout { display: grid; }
.clock-label { font-size: 10px; font-weight: 600; color: var(--muted); }
.clock strong { font-size: 26px; font-weight: 700; line-height: 1.1; letter-spacing: .02em; }
.clock[data-stage="1"] { color: #0b9984; }
.clock[data-stage="2"] { color: #9864df; }
.clock[data-stage="3"] { color: #e58223; }
.milestone {
  position: absolute;
  top: 130%;
  left: 50%;
  z-index: 2;
  white-space: nowrap;
  pointer-events: none;
  animation: reward 3s both;
}
.milestone span {
  background: var(--paper);
  box-shadow: 0 4px 18px #2237561c;
  border-radius: 16px;
  padding: 6px 12px;
  font-size: 13px;
}
.milestone i {
  position: absolute;
  top: -50%;
  left: 50%;
  width: 4px;
  height: 8px;
  border-radius: 4px;
  background: currentColor;
  animation: sparks .95s ease-out both;
}
@keyframes sparks {
  from { transform: rotate(var(--angle)) translateY(-12px); }
  to { transform: rotate(var(--angle)) translateY(-62px); opacity: 0; }
}
@keyframes reward {
  0%, 100% { transform: translate(-50%, 8px); opacity: 0; }
  12%, 85% { transform: translate(-50%, 0); opacity: 1; }
}

.guitar-toggle {
  gap: 6px;
  margin-left: auto;
  border-radius: 10px;
  background: var(--tint);
  color: var(--blue);
  padding: 9px 10px 9px 13px;
  font-weight: 600;
  scroll-margin-top: 86px;
}
.guitar-toggle svg { width: 19px; }
.guitar-toggle i { font-size: 18px; transition: transform .3s; }
.expanded .guitar-toggle i { transform: rotate(180deg); }

.swing {
  display: block;
  width: 100%;
  height: clamp(100px, 14vh, 146px);
  margin: 7px auto 0;
  color: var(--blue);
}
.arm { transform-origin: 170px 151px; }
.arm.resting { transform: rotate(-24deg); transition: transform .45s var(--ease); }
.readout { justify-content: center; gap: 30px; margin: 4px 0 13px; }
.adjust {
  display: grid;
  place-items: center;
  width: 45px;
  height: 45px;
  border: 1px solid var(--line);
  border-radius: 50%;
  color: var(--blue);
  font-size: 23px;
}

.tempo-display { display: grid; justify-items: center; }
.tempo-display input {
  width: 2.5em;
  font: 650 clamp(64px, 8.4vh, 84px)/1.04 Arial, sans-serif;
  letter-spacing: -.042em;
  background: transparent;
  text-align: center;
  appearance: textfield;
  border-radius: 10px;
  cursor: text;
}
.tempo-display input::-webkit-inner-spin-button,
.tempo-display input::-webkit-outer-spin-button { appearance: none; }
.tempo-display span { font-size: 13px; font-weight: 600; color: var(--muted); letter-spacing: .1em; }

.beat-lights { display: flex; gap: 12px; justify-content: center; align-items: center; height: 14px; }
.beat-lights span {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--line);
  transition: transform .15s var(--ease), background-color .14s, box-shadow .14s;
}
.beat-lights .strong { background: #f4ac62; }
.beat-lights .current {
  transform: scale(1.3);
  background: var(--blue);
  box-shadow: 0 0 0 4px var(--tint);
}
.beat-lights .current.strong { background: #ed933d; box-shadow: 0 0 0 4px #f89f422b; }

.slider-row { gap: 15px; margin: 15px 0 8px; font-size: 13px; color: var(--muted); }
.slider-row span { min-width: 25px; text-align: center; }
.slider {
  --thumb: 20px;
  --rail: 6px;
  width: 100%;
  min-width: 0;
  height: 32px;
  margin: 0;
  appearance: none;
  background: linear-gradient(to right, var(--blue) var(--progress), var(--line) var(--progress)) center / 100% var(--rail) no-repeat;
}
.slider::-webkit-slider-thumb {
  appearance: none;
  width: var(--thumb);
  height: var(--thumb);
  border-radius: 50%;
  border: 3px solid var(--paper);
  background: var(--blue);
  box-shadow: 0 1px 7px #194daa55;
}
.slider::-moz-range-thumb {
  box-sizing: border-box;
  width: var(--thumb);
  height: var(--thumb);
  border-radius: 50%;
  border: 3px solid var(--paper);
  background: var(--blue);
  box-shadow: 0 1px 7px #194daa55;
}

.presets { display: grid; grid-template-columns: repeat(8, 1fr); gap: 8px; }
.presets button {
  border-radius: 9px;
  background: var(--base);
  color: var(--muted);
  font-size: 14px;
  line-height: 35px;
  font-weight: 600;
}
.presets button[aria-pressed="true"] { background: var(--tint); color: var(--blue); box-shadow: inset 0 0 0 1px currentColor; }
.transport { display: grid; grid-template-columns: 1.6fr 1fr; gap: 14px; margin-top: 23px; }
.transport button { gap: 8px; height: 54px; border-radius: 14px; justify-content: center; font-size: 16px; font-weight: 600; }
.transport .play { background: #4076ed; color: white; box-shadow: 0 6px 16px #386be12e; }
.play i { font-size: 23px; }
.transport .tap { color: var(--blue); background: var(--tint); }
.tap i { font-size: 20px; }
.tap-count { font-size: 13px; }
.instrument p[role="alert"] { color: #d34242; margin-top: 12px; }
.settings {
  justify-content: space-between;
  gap: 10px;
  padding: 20px 0 16px;
  margin-top: 24px;
  border-top: 1px solid var(--line);
}
.select-wrap { position: relative; }
.select-wrap select {
  appearance: none;
  color: var(--ink);
  background: var(--base);
  height: 39px;
  padding: 0 29px 0 13px;
  border-radius: 9px;
  font-size: 14px;
}
.select-wrap i {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
  color: var(--muted);
}
.accent { gap: 10px; white-space: nowrap; min-height: 36px; }
.switch { padding: 3px; width: 36px; border-radius: 24px; background: var(--line); transition: background-color .22s; }
.switch::after {
  content: '';
  width: 16px;
  height: 16px;
  background: white;
  box-shadow: 0 1px 4px #2537563d;
  border-radius: 50%;
  display: block;
  transition: transform .25s var(--ease);
}
.accent[aria-checked="true"] .switch { background: #4076ed; }
.accent[aria-checked="true"] .switch::after { transform: translateX(14px); }
.volume { width: 22%; gap: 8px; }
.volume i { font-size: 19px; flex-shrink: 0; color: var(--muted); }
.volume .slider { --thumb: 15px; --rail: 4px; }
@media (hover: hover) {
  .studio :deep(button:enabled:hover:not(.play,.accent,.note)) { color: var(--blue); background-color: var(--tint); }
  .play:hover { background: #2f63d8; }
  .adjust:hover { border-color: var(--blue); }
}

@media (max-width: 1150px) {
  .studio { width: min(670px, 100vw - 28px); grid-template-columns: 100%; gap: 18px; }
  .instrument { transform: none; }
  .guitar-toggle i { transform: rotate(90deg); }
  .expanded .guitar-toggle i { transform: rotate(-90deg); }
  .unfold-enter-from, .unfold-leave-to { transform: translateY(12px); }
}
@media (max-width: 767px) {
  .studio { padding-top: 18px; }
}
@media (max-width: 600px) {
  .surface { padding: 18px 16px; border-radius: 18px; }
  .studio-header h1 { font-size: 18px; gap: 4px; }
  .studio-header h1 svg { width: 23px; }
  .studio-header { flex-wrap: wrap; }
  .clock { order: 1; width: 100%; margin: 12px 0 0; padding: 9px 12px; }
  .clock-readout { display: flex; align-items: center; justify-content: space-between; flex: 1; }
  .clock-label { font-size: 12px; }
  .clock strong { font-size: 30px; }
  .guitar-toggle { font-size: 13px; gap: 3px; padding: 8px; }
  .swing { height: 100px; margin-top: 15px; }
  .readout { gap: 12px; }
  .tempo-display input { font-size: 60px; }
  .beat-lights.dense { gap: 8px; }
  .slider-row { gap: 6px; }
  .presets { gap: 4px; }
  .presets button { font-size: 12px; }
  .transport { margin-top: 16px; gap: 9px; grid-template-columns: 1fr 1fr; }
  .transport button { font-size: 15px; height: 48px; gap: 6px; }
  .settings { display: grid; grid-template-columns: 1fr 1fr; margin-top: 18px; padding: 15px 0 10px; }
  .select-wrap select, .volume { width: 100%; }
  .accent { justify-content: space-between; padding: 0 8px; }
  .volume { padding: 0 8px; }
}
@media (max-width: 365px) {
  .guitar-toggle svg, .tap i { display: none; }
  .presets { grid-template-columns: repeat(4, 1fr); }
}
@media (prefers-reduced-motion: reduce) {
  .studio :deep(*), .studio :deep(*::after) { transition: none !important; animation: none !important; }
  .milestone { display: none; }
}
</style>
