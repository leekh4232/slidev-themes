<!-- onair 테마에서 가져옴(hossam 색 · 직각 규칙으로 다듬음). 작은 창(카드). 보드 위에 떠 있는 패널 · 팝업.
  <Win title="새 프로젝트" sub="운동 기록 앱" :at="1" :x="300" :y="120" :w="380">본문</Win>
  title · sub: 머리 제목과 작은 설명 · dot: 제목 앞 초록 점 · right: 머리 오른쪽 작은 글
  at · until: 나타나고 사라지는 단계 · x · y · w: 보드 기준 px(x 를 주면 그 자리에 떠 있음, 안 주면 제자리에 놓임) · dark: 어두운 창 -->
<script setup>
import { computed } from 'vue'
import { useStep, at as px } from '../step'
const props = defineProps({ title: String, sub: String, right: String, dot: Boolean, at: { type: Number, default: 0 }, until: Number, x: Number, y: Number, w: Number, dark: Boolean })
const { seen } = useStep()
const on = computed(() => seen(props.at, props.until))
const pos = computed(() => props.x === undefined ? { width: props.w ? props.w + 'px' : undefined } : { position: 'absolute', left: px(props.x), top: px(props.y), width: props.w ? props.w + 'px' : undefined })
</script>
<template>
  <div class="oa-win" :class="{ on, dark }" :style="pos">
    <div v-if="title || right" class="win-head"><i v-if="dot" class="win-dot" /><b>{{ title }}</b><small v-if="sub">{{ sub }}</small><span class="sp" /><em v-if="right">{{ right }}</em></div>
    <div class="win-body"><slot /></div>
  </div>
</template>
