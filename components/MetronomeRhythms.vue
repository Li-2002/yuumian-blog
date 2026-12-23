<script setup lang="ts">
import { computed } from 'vue'
import { rhythms } from '../composables/useMetronome'

const selected = defineModel<number>({ required: true })
const props = defineProps<{ unit: 2 | 4 | 8 }>()
const options = computed(() => rhythms.map(({ label, offsets }, i) => {
  const count = offsets.length
  const mixed = i >= 4
  const division = count === 1 ? 1 : i === 3 ? 4 : 2
  const beams = Math.log2(props.unit * division / 4)
  const short = { 2: '四', 4: '八', 8: '十六' }[props.unit]
  const shorter = { 2: '八', 4: '十六', 8: '三十二' }[props.unit]
  if (mixed)
    label = i === 4 ? `前${short}后${shorter}` : `前${shorter}后${short}`
  const heads = offsets.map((_, j) => 26 + (j - (count - 1) / 2) * (count === 4 ? 12 : 15))
  return { label, heads, beams, mixed }
}))
</script>

<template>
  <div class="rhythms" role="group" aria-label="节奏细分">
    <button
      v-for="({ label, heads, beams, mixed }, index) in options"
      :key="index" :aria-pressed="selected === index"
      :title="index === 2 ? '每拍三等分' : label"
      @click="selected = index"
    >
      <svg viewBox="0 0 58 32" aria-hidden="true" fill="currentColor">
        <g v-for="x in heads" :key="x">
          <ellipse
            :cx="x" cy="25" :rx="beams < 0 ? 3.5 : 4.6" :ry="beams < 0 ? 2.1 : 3.2"
            :transform="`rotate(-22 ${x} 25)`" :fill="beams < 0 ? 'none' : 'currentColor'"
            :stroke="beams < 0 ? 'currentColor' : 'none'" stroke-width="2"
          />
          <path :d="`M${x + 3.5} 24V${index === 2 ? 10 : 5}`" stroke="currentColor" stroke-width="1.8" />
        </g>
        <path v-if="heads.length === 1 && beams > 0" d="M29 5q11 7 6 14q1-6-6-9Z" />
        <template v-if="heads.length > 1">
          <rect
            v-for="n in Math.max(0, beams)" :key="n" :x="heads[0] + 2.6"
            :y="(index === 2 ? 10 : 5) + (n - 1) * 5"
            :width="heads[heads.length - 1] - heads[0] + 1.8" height="3.2"
          />
          <rect v-if="mixed" :x="heads[index === 4 ? 1 : 0] + 2.6" :y="5 + beams * 5" width="16.8" height="3.2" />
          <text v-if="index === 2" x="29" y="8" style="font-size: 10px" font-weight="bold" text-anchor="middle">3</text>
        </template>
      </svg>
      {{ label }}
    </button>
  </div>
</template>

<style scoped>
.rhythms {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 7px;
}

.rhythms button {
  display: grid;
  justify-items: center;
  gap: 5px;
  padding: 9px 1px 7px;
  border-radius: 11px;
  color: var(--muted);
  border: 1px solid transparent;
  font-size: 12px;
  line-height: 1.4;
}

.rhythms svg {
  width: 50px;
  height: 28px;
  color: var(--ink);
}

.rhythms button[aria-pressed="true"] {
  background: var(--tint);
  color: var(--blue);
  border-color: color-mix(in srgb, var(--blue) 42%, transparent);
}

.rhythms button[aria-pressed="true"] svg { color: inherit; }

@media (max-width: 600px) {
  .rhythms { grid-template-columns: repeat(3, 1fr); }
}
</style>
