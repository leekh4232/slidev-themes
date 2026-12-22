<script setup lang="ts">
// 사진 모음. 사진 3~6장을 벽에 붙인 사진처럼 늘어놓고, 장마다 왼쪽 아래에 설명 딱지를 단다. 제목과 출처 줄은 슬롯으로 받는다.
//   photos: [{ src: 경로, cap: 설명 }] — 6장 3×2, 5장은 첫 장을 크게, 4장 2×2
// 상단 바 · 진행자 · 로봇 · head 는 모든 레이아웃이 같다(components/parts/PageChrome.vue · StepHead.vue 머리 주석)
import { useThemeDeck } from '../look'
import { usePage } from '../page'
import PageChrome from '../components/parts/PageChrome.vue'
import StepHead from '../components/StepHead.vue'
defineProps<{ photos?: { src: string; cap?: string }[] }>()
useThemeDeck()
const { cls } = usePage()
</script>

<template>
  <div class="slidev-layout photos" :class="cls">
    <PageChrome />
    <StepHead />
    <slot />
    <div v-if="photos?.length" class="ph-wall" :class="`n${photos.length}`">
      <figure v-for="(p, i) in photos" :key="p.src" :class="`t${i % 4}`">
        <img :src="p.src" :alt="p.cap ?? ''" />
        <figcaption v-if="p.cap">{{ p.cap }}</figcaption>
      </figure>
    </div>
  </div>
</template>
