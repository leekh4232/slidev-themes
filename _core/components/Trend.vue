<script setup lang="ts">
// 꺾은선 추세. points: [{ label, value }] 를 왼쪽에서 오른쪽으로 잇고, marks: [{ at(순번), text }] 자리에 금색 세로 점선을 긋는다.
// 금색 점 오른쪽에 최댓값을 쓰고, 오른쪽에 자리가 없으면 왼쪽 위에 쓴다. marks 이름은 서로 겹치지 않게 한 칸씩 높이를 엇갈린다.
// ticks: x축에 이름을 쓸 순번(기본 처음 · 끝 · marks). min/max: y축 범위. facts: [{ value, label }] 는 오른쪽 숫자 칸. 최댓값 점은 금색.
import { computed } from 'vue'
const props = withDefaults(defineProps<{
  points: { label: string; value: number }[]
  marks?: { at: number; text: string }[]
  ticks?: number[]; min?: number; max?: number; unit?: string
  title?: string; note?: string; facts?: { value: string; label: string }[]; factsTitle?: string
}>(), { marks: () => [], unit: '' })
const W = 760, H = 310, L = 56, R = 16, T = 54, B = 34
const lo = computed(() => props.min ?? Math.min(...props.points.map(p => p.value)))
const hi = computed(() => props.max ?? Math.max(...props.points.map(p => p.value)))
const x = (i: number) => L + (i * (W - L - R)) / (props.points.length - 1)
const y = (v: number) => T + (1 - (v - lo.value) / (hi.value - lo.value)) * (H - T - B)
const line = computed(() => props.points.map((p, i) => `${x(i)},${y(p.value)}`).join(' '))
const top = computed(() => props.points.reduce((a, p, i) => (p.value > props.points[a].value ? i : a), 0))
const tickIdx = computed(() => props.ticks ?? [0, props.points.length - 1, ...props.marks.map(m => m.at)])
const grid = computed(() => [lo.value, (lo.value + hi.value) / 2, hi.value])
const fmt = (v: number) => Math.round(v).toLocaleString('ko-KR')
const markY = (k: number) => T - 14 - (k % 2) * 18
// 글자 크기 14 의 어림 폭: 숫자 9, 빈칸 · 쉼표 · 점 4, 한글과 나머지 14
const textW = (s: string) => [...s].reduce((w, c) => w + (/\d/.test(c) ? 9 : /[ ,.]/.test(c) ? 4 : 14), 0)
const topval = computed(() => {
  const { value } = props.points[top.value]
  const text = fmt(value) + props.unit
  const w = textW(text), px = x(top.value), py = y(value)
  if (px + 10 + w <= W) return { text, x: px + 10, y: py + 5, anchor: 'start' }
  // 앞의 점은 모두 최댓값보다 낮으므로 점보다 위에 쓰면 선과 겹치지 않는다. marks 이름과 겹치면 그 윗줄로 올린다
  const right = px - 10
  const hit = (ty: number) => props.marks.some((m, k) =>
    Math.abs(markY(k) - ty) < 15 && Math.abs(x(m.at) - (right - w / 2)) < (w + textW(m.text)) / 2)
  return { text, x: right, y: [py - 10, markY(1)].find(ty => !hit(ty)) ?? py - 10, anchor: 'end' }
})
</script>

<template>
  <figure class="ed-trend" :class="{ 'has-facts': facts?.length }">
    <div class="chart">
      <figcaption v-if="title" class="ttl">{{ title }}</figcaption>
      <svg :viewBox="`0 0 ${W} ${H}`" role="img">
        <g v-for="g in grid" :key="g">
          <line class="gl" :x1="L" :x2="W - R" :y1="y(g)" :y2="y(g)" />
          <text class="ytick" :x="L - 8" :y="y(g) + 4">{{ fmt(g) }}</text>
        </g>
        <g v-for="(m, k) in marks" :key="m.at">
          <line class="mark" :x1="x(m.at)" :x2="x(m.at)" :y1="T - 6" :y2="H - B" />
          <text class="mtext" :x="x(m.at)" :y="markY(k)">{{ m.text }}</text>
        </g>
        <polyline class="path" :points="line" pathLength="1" />
        <circle v-for="(p, i) in points" :key="i" :cx="x(i)" :cy="y(p.value)" :r="i === top ? 6 : 3.2" :class="{ top: i === top }" />
        <text class="topval" :x="topval.x" :y="topval.y" :style="{ textAnchor: topval.anchor }">{{ topval.text }}</text>
        <text v-for="i in tickIdx" :key="'t' + i" class="xtick" :x="x(i)" :y="H - 10">{{ points[i].label }}</text>
      </svg>
      <div v-if="note" class="note">{{ note }}</div>
    </div>
    <aside v-if="facts?.length" class="facts">
      <div v-if="factsTitle" class="ftitle">{{ factsTitle }}</div>
      <div v-for="(f, i) in facts" :key="i" class="fact"><b>{{ f.value }}</b><span>{{ f.label }}</span></div>
    </aside>
  </figure>
</template>
