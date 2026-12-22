<!-- 기본 쪽. 두 가지 모양이 있다.
  1) 카드 쪽: 상단 바 아래에 본문(카드 · 표 · 막대)을 그대로 흘린다
  2) 보드 쪽: 쪽 프런트매터에 head · camera · board 중 하나를 쓰면, 위에 단계별 제목을 두고 가운데 흰 보드(1000×500, 안의 좌표는 이 크기 기준 px)에 본문을 그린다
  공통 프런트매터(상단 바 · 진행자 · 로봇)는 _core/components/parts/PageChrome.vue, 보드(camera · board)는 _core/components/parts/Board.vue 머리 주석
    clicks: 이 쪽의 단계 수. 컴포넌트의 at · 배열 값은 이 단계 번호(0 = 쪽에 들어선 처음)로 움직인다
    head: 제목. 글 하나 또는 단계별 배열. **초록** · *주황* 강조 -->
<script setup>
import { computed } from 'vue'
import { useDeckOptions } from '../deck'
import { usePage } from '../../_core/page'
import PageChrome from '../../_core/components/parts/PageChrome.vue'
import Board from '../../_core/components/parts/Board.vue'
useDeckOptions()
const { fm, cls, onBoard } = usePage()
// 다른 테마와 달리 head 만 적어도 보드 쪽이다
const board = computed(() => onBoard.value || fm.head !== undefined)
</script>
<template>
  <div class="slidev-layout default" :class="[cls, { 'on-board': board }]">
    <PageChrome />
    <Board v-if="board"><slot /></Board>
    <div v-else class="oa-main"><div class="oa-body"><slot /></div></div>
  </div>
</template>
