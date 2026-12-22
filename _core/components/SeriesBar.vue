<!-- 레이아웃이 쓰는 상단 시리즈 바. 쪽 프런트매터 series · part · label · badge 가 하나도 없거나 bar: false 면 그리지 않는다. 덱 본문에서 직접 쓰지 않는다 -->
<script setup>
import { computed } from 'vue'
import { usePage } from '../page'
import Pill from './Pill.vue'
const { fm, hasBar } = usePage()
const part = computed(() => fm.part === undefined ? '' : 'Part ' + String(fm.part).padStart(2, '0'))
</script>
<template>
  <div v-if="hasBar" class="oa-bar st-chrome">
    <Pill v-if="fm.series" kind="grn">{{ fm.series }}</Pill>
    <span v-if="part" class="oa-part">{{ part }}</span>
    <span v-if="fm.label">{{ part ? '· ' : '' }}{{ fm.label }}</span>
    <span class="oa-sp" />
    <Pill v-if="fm.badge" kind="amb" dot>{{ fm.badge }}</Pill>
  </div>
</template>
