<script setup lang="ts">
// 도넛 비율 차트. items: [{ label, value }] 를 한 바퀴(합계)에 나눠 칠한다. 첫 조각이 진한 파랑, 둘째가 금색.
// center · centerLabel: 가운데 큰 글자와 그 아래 설명. unit(기본 '%') · digits(기본 1): 범례 값 표기. title, note.
// 나타날 때 조각이 차례로 그려진다(html.no-anim 이면 바로 그림). 링 칸 클래스를 ring 으로 쓰면 UnoCSS 의 ring 유틸리티(파란 테두리)와 겹쳐 dial 로 둔다.
import { computed } from 'vue'
const props = withDefaults(defineProps<{
  items: { label: string; value: number }[]
  center?: string; centerLabel?: string; unit?: string; digits?: number; title?: string; note?: string
}>(), { unit: '%', digits: 1 })
const C = 2 * Math.PI * 70
const total = computed(() => props.items.reduce((a, b) => a + b.value, 0))
const segs = computed(() => {
  let acc = 0
  return props.items.map((it, i) => {
    const len = (it.value / total.value) * C
    const s = { len, off: -acc, i }
    acc += len
    return s
  })
})
const fmt = (v: number) => v.toLocaleString('en-US', { minimumFractionDigits: props.digits, maximumFractionDigits: props.digits })
</script>

<template>
  <figure class="ed-donut">
    <figcaption v-if="title" class="ttl">{{ title }}</figcaption>
    <div class="body">
      <div class="dial">
        <svg viewBox="0 0 180 180" role="img">
          <circle class="bg" cx="90" cy="90" r="70" />
          <circle v-for="s in segs" :key="s.i" class="seg" :class="`c${s.i % 4}`" cx="90" cy="90" r="70"
            :style="{ '--len': s.len, '--k': s.i, strokeDasharray: `${s.len} ${C}`, strokeDashoffset: s.off }" transform="rotate(-90 90 90)" />
        </svg>
        <div v-if="center" class="mid"><b>{{ center }}</b><span v-if="centerLabel">{{ centerLabel }}</span></div>
      </div>
      <ul class="legend">
        <li v-for="(it, i) in items" :key="it.label" :class="`c${i % 4}`" :style="{ '--k': i }"><i /><span>{{ it.label }}</span><b>{{ fmt(it.value) }}{{ unit }}</b></li>
      </ul>
    </div>
    <div v-if="note" class="note">{{ note }}</div>
  </figure>
</template>
