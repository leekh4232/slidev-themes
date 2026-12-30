<script setup lang="ts">
// 간지. 표지와 같은 구도에 파트마다 다른 색과 장면. 왼쪽에 # 제목과 뒤 문단.
//   eyebrow: 제목 위 한 줄(적을 때만) · pal: 장면 이름(기본은 간지 차례대로 walk · think · stargaze) · tone: 색(기본은 간지 차례대로)
// head · 상단 바 · 진행자 · 로봇: _core/components/parts/PageChrome.vue 머리 주석
import { useThemeDeck } from '../../_core/look'
import { usePart } from '../../_core/part'
import PageChrome from '../../_core/components/parts/PageChrome.vue'
import StepHead from '../../_core/components/StepHead.vue'
import Scene from '../art/Scene.vue'
import { SECTION_SCENES, toneOf } from '../art/scenes'
defineProps<{ eyebrow?: string; pal?: string; tone?: string }>()
useThemeDeck()
const part = usePart()
</script>

<template>
  <div class="slidev-layout section" :data-tone="tone ?? toneOf(part)">
    <PageChrome />
    <Scene :name="pal ?? SECTION_SCENES[(part - 1) % SECTION_SCENES.length]" />
    <div class="bp-title">
      <div v-if="eyebrow" class="eyebrow">{{ eyebrow }}</div>
      <StepHead />
      <slot />
    </div>
  </div>
</template>
