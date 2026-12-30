<!-- 항해 지도(SeaMap) 그림 위의 글. 좌표는 그림과 같은 1280×720 px 이고 그림판이 줄면 함께 줄어든다
  <MapLabel x="370" y="548" at="1" d="0.6">첫 번째 섬</MapLabel>
  x · y: 글 상자의 가운데 위 · w: 폭 · at: 나타나는 단계 · until: 사라지는 단계 · d: 그 단계에서 기다리는 초 · size: 글자 크기
  tone: ink(기본) · white · route · sea · muted · chip: 색 면 위의 글(면의 색이 tone) · side: 왼쪽 정렬(x 가 왼쪽 끝) -->
<script setup lang="ts">
import { computed } from 'vue'
import { useStep } from '../step'
const props = withDefaults(defineProps<{ x: number | string; y: number | string; w?: number | string; at?: number | string; until?: number | string; size?: number | string; tone?: string; chip?: boolean; side?: boolean; d?: number | string }>(), { w: 300, at: 0, size: 26, tone: 'ink', d: 0 })
const { seen } = useStep()
const on = computed(() => seen(Number(props.at), props.until === undefined ? undefined : Number(props.until)))
const place = computed(() => ({ left: `${Number(props.x) - (props.side ? 0 : Number(props.w) / 2)}px`, top: `${props.y}px`, width: `${props.w}px`, fontSize: `${props.size}px`, '--d': `${props.d}s` }))
</script>

<template>
  <div class="sea-stage st-chrome"><div class="sea-label" :class="[`is-${tone}`, { 'is-chip': chip, 'is-side': side, on, off: !on }]" :style="place"><span><slot /></span></div></div>
</template>

<style>
div.sea-stage { position: absolute; inset: 0; z-index: 2; pointer-events: none; }
.sea-label { --ink: var(--sea-ink); --on: var(--sea-white); position: absolute; font-weight: 700; line-height: 1.36; letter-spacing: -0.03em; text-align: center; word-break: keep-all; color: var(--ink); }
.sea-label.is-side { text-align: left; }
.sea-label.is-white { --ink: var(--sea-white); --on: var(--sea-ink); }
.sea-label.is-route { --ink: var(--sea-route); }
.sea-label.is-sea { --ink: var(--sea-deep); }
.sea-label.is-muted { --ink: var(--sea-mute); }
.sea-label > span { display: inline-block; }
.sea-label.is-chip > span { padding: 6px 16px 8px; background: var(--ink); color: var(--on); }
.sea-label.on > span { animation: sea-label 0.6s cubic-bezier(0.16, 1, 0.3, 1) calc(var(--d) + 0.35s) backwards; }
@keyframes sea-label { from { opacity: 0; transform: translateY(18px); } }
:is(html.no-anim, .print-slide-container) .sea-label > span { animation: none !important; }
@media (prefers-reduced-motion: reduce), print { .sea-label > span { animation: none !important; } }
</style>
