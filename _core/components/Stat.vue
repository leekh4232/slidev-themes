<script setup lang="ts">
// 큰 숫자. 받은 프롭으로 모양을 고른다(_core/look.ts 의 usePick).
//  - value · n · unit · label · fill → 숫자 타일 · 큰 숫자 카드(parts/StatBase), v · top · sub → 숫자 칸(Metric). 프롭 설명은 고른 파일
//  - 둘 다 없으면 onair 테마는 숫자 칸, 그 밖은 숫자 타일
import Metric from './Metric.vue'
import StatBase from './parts/StatBase.vue'
import { usePick } from '../look'
defineOptions({ inheritAttrs: false })
const Render = usePick((has, _, look) =>
  has('v', 'top', 'sub') || (!has('value', 'n', 'unit', 'label', 'fill') && look === 'st-round') ? Metric : StatBase)
</script>

<template><Render /></template>
