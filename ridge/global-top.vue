<!-- 목차 사이드바 · 원고 보기 · 넘침 표시 · 쪽 번호. 본체는 _core/global-top.vue(프롭과 CSS 변수는 그 파일 머리 주석) -->
<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import Top from '../_core/global-top.vue'
import { viewOf } from './art/view'
import { useDeckOptions } from './deck'
// 오른쪽 아래까지 풍경이 닿는 쪽에는 쪽 번호를 그리지 않는다
const { $slidev } = useSlideContext()
const pageNumber = computed(() => !['full', 'rise', 'valley', 'bottom', 'right'].includes(viewOf($slidev.nav.currentSlideRoute?.meta?.slide?.frontmatter ?? {})))
</script>

<template>
  <Top :deck="useDeckOptions" :page-number="pageNumber" />
</template>
