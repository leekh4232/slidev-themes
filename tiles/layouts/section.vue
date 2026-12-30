<script setup lang="ts">
// 간지. 바탕색과 큰 타일은 slide-bottom.vue 가 그리고, 간지 차례대로 타일이 오른쪽과 왼쪽에 번갈아 놓인다. 글은 # 제목과 뒤 문단.
// head · 상단 바 · 진행자 · 로봇: _core/components/parts/PageChrome.vue 머리 주석
import { useThemeDeck } from '../../_core/look'
import PageChrome from '../../_core/components/parts/PageChrome.vue'
import StepHead from '../../_core/components/StepHead.vue'
useThemeDeck()
</script>

<template>
  <div class="slidev-layout section">
    <PageChrome />
    <StepHead />
    <slot />
  </div>
</template>
