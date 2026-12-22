<script setup lang="ts">
// 본문 슬라이드. 내용은 세로 가운데.
//   eyebrow: 제목 위 작은 머리말(파트 색), part: 1~4 파트 시그니처 색(제목의 **굵게** · 번호 · 카드 선), source: 아래 출처 각주.
//   head: 큰 제목(글 하나 또는 단계별 배열). board · camera 를 적으면 보드 쪽 · 상단 바 · 진행자 · 로봇: 공용 default.vue 와 같다. part 를 색으로만 쓰려면 bar: false
import { useThemeDeck } from '../look'
import { usePage } from '../page'
import PageChrome from '../components/parts/PageChrome.vue'
import Board from '../components/parts/Board.vue'
import StepHead from '../components/StepHead.vue'
defineProps<{ eyebrow?: string; part?: number | string; source?: string }>()
useThemeDeck()
const { onBoard } = usePage()
</script>

<template>
  <div class="slidev-layout default" :class="[part ? `part-${part}` : '', { 'on-board': onBoard }]">
    <PageChrome />
    <Board v-if="onBoard"><slot /></Board>
    <template v-else>
      <div v-if="eyebrow" class="eyebrow acc">{{ eyebrow }}</div>
      <StepHead />
      <slot />
    </template>
    <div v-if="source" class="src">출처 · {{ source }}</div>
  </div>
</template>
