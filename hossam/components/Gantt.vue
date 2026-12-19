<!-- onair 테마에서 가져옴(hossam 색 · 직각 규칙으로 다듬음). 일정 막대. 막대가 정한 단계에 왼쪽부터 자라난다.
  <Gantt title="프로젝트 일정" :now="72" :rows="[
    ['PO · 디자인', [[2, 28, 'A 기획', 'soft', 0], [40, 75, 'B 준비', 'red', 2]]],
    ['개발', [[25, 58, 'A 개발', 'grn', 1]]],
  ]" />
  rows: [줄 이름, 막대 목록]. 막대: [시작 %, 끝 %, 글, 색, 나타나는 단계]. 색 grn(기본) · soft(옅은 초록) · red · gray
  title: 왼쪽 위 제목 · legend: 제목 옆 딱지 [[글, 색], …] · now: 세로 기준선(%), 단계별 배열 가능 -->
<script setup>
import { computed } from 'vue'
import { useStep } from '../step'
const props = defineProps({ rows: { type: Array, default: () => [] }, title: String, legend: Array, now: [Number, Array] })
const { pick, seen } = useStep()
const nowAt = computed(() => pick(props.now))
</script>
<template>
  <div class="oa-gantt">
    <div v-if="title || legend" class="gantt-head"><b>{{ title }}</b><span v-for="(l, i) in legend ?? []" :key="i" class="lg" :class="l[1]">{{ l[0] }}</span></div>
    <div class="gantt-rows">
      <div v-for="(r, i) in rows" :key="i" class="gantt-row">
        <div class="gantt-name">{{ r[0] }}</div>
        <div class="gantt-track">
          <div v-for="(b, k) in r[1]" :key="k" class="gantt-bar" :class="[b[3] ?? 'grn', { on: seen(b[4] ?? 0) }]" :style="{ left: b[0] + '%', width: (b[1] - b[0]) + '%' }"><span>{{ b[2] }}</span></div>
        </div>
      </div>
      <div v-if="nowAt !== undefined" class="gantt-now" :style="{ '--now': nowAt }" />
    </div>
  </div>
</template>
