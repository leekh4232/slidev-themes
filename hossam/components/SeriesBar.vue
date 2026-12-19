<!-- onair 테마에서 가져옴(hossam 색 · 직각 규칙으로 다듬음). 레이아웃이 쓰는 상단 시리즈 바. 쪽 프런트매터 series · part · label · badge 가 하나도 없으면 그리지 않는다. 덱 본문에서 직접 쓰지 않는다 -->
<script setup>
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
const { $frontmatter: fm } = useSlideContext()
const bar = computed(() => fm.series || fm.part || fm.label || fm.badge)
const part = computed(() => fm.part === undefined ? '' : 'Part ' + String(fm.part).padStart(2, '0'))
</script>
<template>
  <div v-if="bar" class="oa-bar">
    <OnairChip v-if="fm.series" kind="grn">{{ fm.series }}</OnairChip>
    <span v-if="part" class="oa-part">{{ part }}</span>
    <span v-if="fm.label">{{ part ? '· ' : '' }}{{ fm.label }}</span>
    <span class="oa-sp" />
    <OnairChip v-if="fm.badge" kind="amb" dot>{{ fm.badge }}</OnairChip>
  </div>
</template>
