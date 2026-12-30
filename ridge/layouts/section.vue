<script setup lang="ts">
// 간지. 쪽 전체가 풍경이다. 홀수 번째 간지는 능선 위로 달이 뜨고 글이 하늘에, 짝수 번째는 달이 높이 있고 글이 어두운 앞자락에 놓인다(../art/view.ts).
//   eyebrow: 제목 위 한 줄(적을 때만)
// head · 상단 바 · 진행자 · 로봇: _core/components/parts/PageChrome.vue 머리 주석
import { useThemeDeck } from '../../_core/look'
import PageChrome from '../../_core/components/parts/PageChrome.vue'
import StepHead from '../../_core/components/StepHead.vue'
defineProps<{ eyebrow?: string }>()
useThemeDeck()
</script>

<template>
  <div class="slidev-layout section">
    <PageChrome />
    <div class="section-title">
      <div v-if="eyebrow" class="eyebrow">{{ eyebrow }}</div>
      <StepHead />
      <slot />
    </div>
  </div>
</template>
