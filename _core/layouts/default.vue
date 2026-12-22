<script setup lang="ts">
// 본문 슬라이드. Slidev 기본 본문.
//   head: 큰 제목(글 하나 또는 단계별 배열) · series · part · label · badge: 상단 바. 뜻은 onair 와 같다
import { useThemeDeck } from '../look'
import SeriesBar from '../components/SeriesBar.vue'
import StepHead from '../components/StepHead.vue'
useThemeDeck()
</script>

<template>
  <div class="slidev-layout default">
    <SeriesBar />
    <StepHead />
    <slot />
  </div>
</template>
