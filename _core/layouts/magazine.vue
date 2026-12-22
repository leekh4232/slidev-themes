<script setup lang="ts">
// 웹진형. 왼쪽은 큰 제목 + 리드문(제목 다음 문단) + 본문, 오른쪽은 ::right:: 슬롯(그림 · 콜아웃 · 카드)이 연한 바탕 칸에 놓인다. ::right:: 가 없으면 한 단.
// 상단 바 · 진행자 · 로봇 · head 는 모든 레이아웃이 같다(components/parts/PageChrome.vue · StepHead.vue 머리 주석)
import { useSlots } from 'vue'
import { useThemeDeck } from '../look'
import { usePage } from '../page'
import PageChrome from '../components/parts/PageChrome.vue'
import StepHead from '../components/StepHead.vue'
const slots = useSlots()
useThemeDeck()
const { cls } = usePage()
</script>

<template>
  <div class="slidev-layout magazine" :class="[cls, { 'no-side': !slots.right }]">
    <PageChrome />
    <div class="mag-main stagger"><StepHead /><slot /></div>
    <aside v-if="slots.right" class="mag-side stagger"><slot name="right" /></aside>
  </div>
</template>
