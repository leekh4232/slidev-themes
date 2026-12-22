<!-- 레이아웃이 쓰는 상단 시리즈 바. 쪽 프런트매터 series · part · label · badge 가 하나도 없으면 그리지 않는다.
  jussam 계열은 part 가 파트 색이라 part 만으로는 그리지 않는다. 덱 본문에서 직접 쓰지 않는다 -->
<script setup>
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { useLook } from '../look'
import Pill from './Pill.vue'
const { $frontmatter: fm } = useSlideContext()
const partIsColor = useLook() === 'st-jussam'
const bar = computed(() => fm.series || fm.label || fm.badge || (!partIsColor && fm.part))
const part = computed(() => fm.part === undefined ? '' : 'Part ' + String(fm.part).padStart(2, '0'))
</script>
<template>
  <div v-if="bar" class="oa-bar">
    <Pill v-if="fm.series" kind="grn">{{ fm.series }}</Pill>
    <span v-if="part" class="oa-part">{{ part }}</span>
    <span v-if="fm.label">{{ part ? '· ' : '' }}{{ fm.label }}</span>
    <span class="oa-sp" />
    <Pill v-if="fm.badge" kind="amb" dot>{{ fm.badge }}</Pill>
  </div>
</template>
