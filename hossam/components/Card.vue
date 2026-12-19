<!-- onair 테마에서 가져옴(hossam 색 · 직각 규칙으로 다듬음). 카드(직각).
  <Card num="1" label="Part 01" title="제목" kind="amb" glow>본문(마크다운 가능)</Card>
  num: 큰 번호(01 꼴로 보임) · label: 작은 머리말 · title: 강조색 제목
  kind: grn(기본) · amb · blu · red · gray · glow: 굵은 강조색 테두리 -->
<script setup>
defineProps({ num: [String, Number], label: String, title: String, kind: String, glow: Boolean })
</script>
<template>
  <div class="oa-card" :class="[kind, { glow }]">
    <div v-if="num !== undefined" class="card-num">{{ String(num).padStart(2, '0') }}</div>
    <div v-if="label" class="card-label">{{ label }}</div>
    <div v-if="title" class="card-title">{{ title }}</div>
    <div v-if="$slots.default" class="card-body"><slot /></div>
  </div>
</template>
