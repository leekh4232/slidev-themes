<!-- 목차 사이드바 · 원고 보기 · 넘침 표시 · 쪽 번호. 본체는 _core/global-top.vue(프롭과 CSS 변수는 그 파일 머리 주석) -->
<script setup lang="ts">
import Top from '../_core/global-top.vue'
import { useDeckOptions } from './deck'
const { pageNumber, talkBar } = useDeckOptions()
</script>

<template>
  <Top :deck="useDeckOptions" :page-number="pageNumber" :talk-bar="talkBar" />
</template>
