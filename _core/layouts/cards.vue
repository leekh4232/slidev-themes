<script setup lang="ts">
// 카드형. 제목 아래의 칸(<div>)들을 카드 격자로 놓고 남은 높이를 나눠 채운다. cols: 열 수(기본 3). 칸에 py | ai | ok 클래스를 주면 윗선 색.
// 상단 바 · 진행자 · 로봇 · head 는 모든 레이아웃이 같다(components/parts/PageChrome.vue · StepHead.vue 머리 주석)
import { useThemeDeck } from '../look'
import { usePage } from '../page'
import PageChrome from '../components/parts/PageChrome.vue'
import StepHead from '../components/StepHead.vue'
withDefaults(defineProps<{ cols?: number | string }>(), { cols: 3 })
useThemeDeck()
const { cls } = usePage()
</script>

<template>
  <div class="slidev-layout cards" :class="cls" :style="{ '--cards-cols': cols }">
    <PageChrome />
    <StepHead />
    <slot />
  </div>
</template>
