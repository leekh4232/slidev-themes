<script setup lang="ts">
// 간지. 바다 위의 섬과 항로선, 왼쪽에 # 제목. 장면은 간지 차례대로 네 가지가 돌아가며 나온다.
//   scene: 장면 이름(section-1 ~ section-4 나 덱이 넘긴 장면) · eyebrow: 제목 위 한 줄
//   pose · who · poseX · poseY · poseH: 서 있는 캐릭터(_core/components/Standee.vue 머리 주석)
// head · 상단 바 · 진행자 · 로봇: _core/components/parts/PageChrome.vue 머리 주석
import { useThemeDeck } from '../../_core/look'
import { usePart } from '../../_core/part'
import PageChrome from '../../_core/components/parts/PageChrome.vue'
import SeaMap from '../../_core/components/SeaMap.vue'
import StepHead from '../../_core/components/StepHead.vue'
import Cast from '../art/Cast.vue'
import { useScene } from '../art/scenes'
defineProps<{ eyebrow?: string }>()
const part = usePart()
useThemeDeck()
const spot = { x: 660, y: 78 }
const scene = useScene(() => `section-${(part.value + 3) % 4 + 1}`, spot, 34)
</script>

<template>
  <div class="slidev-layout section">
    <PageChrome />
    <SeaMap full :scene="scene" />
    <div v-if="eyebrow" class="eyebrow">{{ eyebrow }}</div>
    <StepHead />
    <slot />
    <Cast v-bind="spot" />
  </div>
</template>
