<script setup lang="ts">
// 표지와 마무리. 바다 위의 섬과 항로선, 왼쪽에 # 제목과 뒤 문단.
//   scene: 장면 이름(적지 않으면 cover. 마무리는 end) · eyebrow: 제목 위 한 줄
//   pose · who · poseX · poseY · poseH: 서 있는 캐릭터(_core/components/Standee.vue 머리 주석)
// head · 상단 바 · 진행자 · 로봇: _core/components/parts/PageChrome.vue 머리 주석
import { useThemeDeck } from '../../_core/look'
import PageChrome from '../../_core/components/parts/PageChrome.vue'
import SeaMap from '../../_core/components/SeaMap.vue'
import StepHead from '../../_core/components/StepHead.vue'
import Cast from '../art/Cast.vue'
import { useScene } from '../art/scenes'
defineProps<{ eyebrow?: string }>()
useThemeDeck()
const spot = { x: 1000, y: 32, h: 370 }
const scene = useScene(() => 'cover', spot, 46)
</script>

<template>
  <div class="slidev-layout cover">
    <PageChrome />
    <SeaMap full :scene="scene" />
    <div v-if="eyebrow" class="eyebrow">{{ eyebrow }}</div>
    <StepHead />
    <slot />
    <Cast v-bind="spot" />
  </div>
</template>
