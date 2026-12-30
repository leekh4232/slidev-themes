<script setup lang="ts">
// 간지. 색지 한 장에 왼쪽은 # 제목과 뒤 문단, 오른쪽은 큰 스티커(class: art-이름, 생략하면 펼친 책). 색지는 간지 차례대로 노랑 · 분홍 · 라임이 돌아간다.
//   eyebrow: 제목 위 딱지(적을 때만)
// head · 상단 바 · 진행자 · 로봇: _core/components/parts/PageChrome.vue 머리 주석
import { computed } from 'vue'
import { useThemeDeck } from '../../_core/look'
import { usePart } from '../../_core/part'
import PageChrome from '../../_core/components/parts/PageChrome.vue'
import StepHead from '../../_core/components/StepHead.vue'
defineProps<{ eyebrow?: string }>()
useThemeDeck()
const part = usePart()
const sheet = computed(() => `sheet-${(part.value - 1) % 3 + 1}`)
</script>

<template>
  <div class="slidev-layout section" :class="sheet">
    <PageChrome />
    <div class="section-main">
      <div v-if="eyebrow" class="eyebrow">{{ eyebrow }}</div>
      <StepHead />
      <slot />
    </div>
    <div class="big-art" aria-hidden="true" />
  </div>
</template>
