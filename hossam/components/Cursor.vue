<!-- onair 테마에서 가져옴(hossam 색 · 직각 규칙으로 다듬음). 마우스 커서. 단계마다 정한 자리로 미끄러져 가고, 세 번째 값이 true 면 그 자리에서 누르는 물결을 그린다.
  <Cursor :path="[[820, 420], [180, 150, true], [520, 160, true]]" />
  path: [x, y, 누름] 의 단계별 배열. 좌표는 보드(1000×500) 기준 px. 보드가 없는 쪽(카드 쪽 · cover · video)에서는 화면(1280×720) 기준
  hide: 이 단계부터 숨김 -->
<script setup>
import { computed } from 'vue'
import { useStep, at } from '../step'
const props = defineProps({ path: { type: Array, default: () => [] }, hide: Number })
const { step, pick } = useStep()
const p = computed(() => pick(props.path) ?? [0, 0])
const show = computed(() => props.hide === undefined || step.value < props.hide)
</script>
<template>
  <div v-show="show" class="oa-cursor" :style="{ left: at(p[0]), top: at(p[1]) }">
    <span v-if="p[2]" :key="'r' + step" class="cursor-ring" />
    <svg width="26" height="30" viewBox="0 0 26 30"><path d="M2 2 L2 24 L8 18.5 L12.5 28 L16.5 26.2 L12 17 L20 17 Z" fill="#111" stroke="#fff" stroke-width="2" stroke-linejoin="round" /></svg>
  </div>
</template>
