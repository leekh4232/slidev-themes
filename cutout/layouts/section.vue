<script setup lang="ts">
// 간지. 왼쪽 위에 # 제목과 뒤 문단, 나머지는 slide-bottom.vue 가 까는 장면 그림. 그림은 간지 차례대로 section1 · section2 가 번갈아 나온다.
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
