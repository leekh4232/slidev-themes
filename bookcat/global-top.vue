<!-- 목차 사이드바 · 원고 보기 · 넘침 표시 · 쪽 번호. 본체는 _core/global-top.vue(프롭과 CSS 변수는 그 파일 머리 주석) -->
<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import Top from '../_core/global-top.vue'
import { useDeckOptions } from './deck'
// 표지 · 간지는 고양이 그림이 쪽을 채우므로 쪽 번호를 그리지 않는다
const { $slidev } = useSlideContext()
const pageNumber = computed(() => !['cover', 'section'].includes($slidev.nav.currentLayout))
</script>

<template>
  <Top :deck="useDeckOptions" :page-number="pageNumber" />
</template>
