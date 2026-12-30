<script setup lang="ts">
// 간지. 왼쪽에 # 제목과 뒤 문단, 그 밑줄이 오른쪽 고양이의 꼬리다. 고양이는 간지 차례대로 기지개와 책 뒤에 숨은 모습이 번갈아 나온다.
//   eyebrow: 제목 위 한 줄(적을 때만)
// head · 상단 바 · 진행자 · 로봇: _core/components/parts/PageChrome.vue 머리 주석
import { useThemeDeck } from '../../_core/look'
import { usePart } from '../../_core/part'
import PageChrome from '../../_core/components/parts/PageChrome.vue'
import StepHead from '../../_core/components/StepHead.vue'
import Cat from '../art/Cat.vue'
defineProps<{ eyebrow?: string }>()
useThemeDeck()
const part = usePart()
</script>

<template>
  <div class="slidev-layout section">
    <PageChrome />
    <Cat :pose="part % 2 ? 'stretch' : 'hide'" />
    <div class="section-title">
      <div v-if="eyebrow" class="eyebrow">{{ eyebrow }}</div>
      <StepHead />
      <slot />
    </div>
  </div>
</template>
