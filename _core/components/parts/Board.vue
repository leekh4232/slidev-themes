<!-- 보드 쪽: 위에 단계별 제목(head), 가운데 보드(1000×500, 안의 좌표는 이 크기 기준 px). default 레이아웃이 쓴다. 색 · 모서리는 _core/styles/pages.css. 쪽 프런트매터
  camera: 보드 안 화면의 확대. '배율 x y' 글 하나 또는 단계별 배열(예: ['1', '1.5 20% 40%'])
  board: true 면 보드를 그린다 · false 면 판 없이 같은 자리(1000×500)에 바탕 위로 바로 그린다 -->
<script setup>
import { computed } from 'vue'
import { usePage } from '../../page'
import { useStep } from '../../step'
import StepHead from '../StepHead.vue'
const { fm, hasBar } = usePage()
const { pick } = useStep()
const cam = computed(() => {
  const c = pick(fm.camera)
  if (!c) return { transform: 'scale(1)' }
  const [s, x = '50%', y = '50%'] = String(c).trim().split(/\s+/)
  return { transform: `scale(${s})`, transformOrigin: `${x} ${y}` }
})
// 보드 자리. 바 · 제목 · 진행자 · 로봇을 뺀 빈칸에 1000×500 을 통째로 맞춘다. 통째로 늘고 줄어서 안의 좌표(커서 · 노드)는 어떤 배율에서도 어긋나지 않는다.
// 본문 확대(--zoom)는 빈칸을 넘지 않는 데까지만 따라간다
const area = computed(() => {
  const left = fm.host === 'left', right = fm.host && !left
  const L = left ? 366 : fm.bot ? 180 : right ? 44 : 20
  const R = right ? 914 : left && fm.bot ? 1100 : left ? 1236 : 1260
  const T = fm.head !== undefined ? (hasBar.value ? 136 : 120) : (hasBar.value ? 88 : 60), B = 694
  const fit = Math.min(1, (R - L) / 1000, (B - T) / 500)
  const top = fit < 1 || fm.head === undefined ? T + (B - T - 500 * fit) / 2 : T
  return { L, R, top, fit, cap: Math.max(fit, Math.min((R - L) / 1000, (B - top) / 500)) }
})
const boardPos = computed(() => {
  const { L, R, top, fit, cap } = area.value
  return { left: (L + R) / 2 - 500 + 'px', top: top + 'px', transform: `scale(min(var(--zoom, 1) * ${fit}, ${cap}))` }
})
const headPos = computed(() => fm.host ? { left: area.value.L + 'px', right: 1280 - area.value.R + 'px' } : {})
</script>
<template>
  <div class="oa-head-wrap" :style="headPos"><StepHead /></div>
  <div class="oa-board" :class="{ bare: fm.board === false }" :style="boardPos"><div class="oa-cam" :style="cam"><slot /></div></div>
</template>
