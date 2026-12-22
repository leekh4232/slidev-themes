<script setup lang="ts">
// 인포그래픽. 제목은 위, 나머지는 연한 점 무늬 위에 가운데 정렬된 무대. Flow · Stat · Grid · 카드를 올려 놓는다.
// 상단 바 · 진행자 · 로봇 · head 는 모든 레이아웃이 같다(components/parts/PageChrome.vue · StepHead.vue 머리 주석)
import { useThemeDeck } from '../look'
import { usePage } from '../page'
import PageChrome from '../components/parts/PageChrome.vue'
import StepHead from '../components/StepHead.vue'
useThemeDeck()
const { cls } = usePage()
</script>

<template>
  <div class="slidev-layout infographic" :class="cls">
    <PageChrome />
    <StepHead />
    <slot />
  </div>
</template>
