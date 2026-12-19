<!-- onair 테마에서 가져옴(hossam 색 · 직각 규칙으로 다듬음). 비스듬한 도장 딱지. 정한 단계에 튀어나온다.
  <Stamp :at="2" :x="700" :y="20">검증된 프로세스</Stamp>
  at: 나타나는 단계 · until: 사라지는 단계 · x · y: 보드 기준 px(왼쪽 위) · rot: 기울기(기본 -6) · kind: grn(기본) · red -->
<script setup>
import { computed } from 'vue'
import { useStep, at as px } from '../step'
const props = defineProps({ at: { type: Number, default: 0 }, until: Number, x: Number, y: Number, rot: { type: Number, default: -6 }, kind: { type: String, default: 'grn' } })
const { seen } = useStep()
const on = computed(() => seen(props.at, props.until))
</script>
<template>
  <span class="oa-stamp" :class="[kind, { on }]" :style="{ left: px(x), top: px(y), '--rot': rot + 'deg' }">
    <b>{{ kind === 'red' ? '✕' : '✓' }}</b><slot />
  </span>
</template>
