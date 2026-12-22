<script setup lang="ts">
// 본문 슬라이드. 내용은 세로 가운데.
//   eyebrow: 제목 위 작은 머리말(파트 색), part: 1~4 파트 시그니처 색(제목의 **굵게** · 번호 · 카드 선), source: 아래 출처 각주.
//   head: 큰 제목(글 하나 또는 단계별 배열) · series · part · label · badge: 상단 바. 뜻은 onair 와 같다
import { useThemeDeck } from '../look'
import SeriesBar from '../components/SeriesBar.vue'
import StepHead from '../components/StepHead.vue'
defineProps<{ eyebrow?: string; part?: number | string; source?: string }>()
useThemeDeck()
</script>

<template>
  <div class="slidev-layout default" :class="part ? `part-${part}` : ''">
    <SeriesBar />
    <div v-if="eyebrow" class="eyebrow acc">{{ eyebrow }}</div>
    <StepHead />
    <slot />
    <div v-if="source" class="src">출처 · {{ source }}</div>
  </div>
</template>
