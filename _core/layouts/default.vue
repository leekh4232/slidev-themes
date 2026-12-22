<script setup lang="ts">
// 본문 슬라이드. Slidev 기본 본문.
//   head: 큰 제목(글 하나 또는 단계별 배열). board · camera 를 적으면 보드 쪽(components/parts/Board.vue)이 되고 head 는 보드 위 제목이 된다
//   상단 바 · 진행자 · 로봇: components/parts/PageChrome.vue 머리 주석
import { useThemeDeck } from '../look'
import { usePage } from '../page'
import PageChrome from '../components/parts/PageChrome.vue'
import Board from '../components/parts/Board.vue'
import StepHead from '../components/StepHead.vue'
useThemeDeck()
const { cls, onBoard } = usePage()
</script>

<template>
  <div class="slidev-layout default" :class="[cls, { 'on-board': onBoard }]">
    <PageChrome />
    <Board v-if="onBoard"><slot /></Board>
    <template v-else>
      <StepHead />
      <slot />
    </template>
  </div>
</template>
