<!-- onair 테마에서 가져옴(hossam 색 · 직각 규칙으로 다듬음). 가로 막대. 쪽이 열리면 차례로 차오른다.
  <Bars :max="80" :rows="[['우리 모델', 78.2, '78.2', 'on', '$1.20'], ['비교 A', 61, '61.0', '', '$3.00']]" />
  rows: [이름, 값, 막대 안 글, 강조, 오른쪽 메모]
    강조: on(밝은 초록 · 이름 굵게) · amb · blu · gray · 빈 글(기본 초록)
  max: 막대가 끝까지 찼을 때의 값(생략하면 가장 큰 값) -->
<script setup>
import { computed } from 'vue'
const props = defineProps({ rows: Array, max: Number })
const top = computed(() => props.max ?? Math.max(...props.rows.map(r => r[1])))
</script>
<template>
  <div class="oa-bars">
    <div v-for="(r, i) in rows" :key="i" class="bar" :class="r[3]">
      <div class="t">{{ r[0] }}</div>
      <div class="track"><div class="f" :style="{ width: (r[1] / top) * 100 + '%', animationDelay: i * 0.12 + 's' }">{{ r[2] }}</div></div>
      <div class="v">{{ r[4] }}</div>
    </div>
  </div>
</template>
