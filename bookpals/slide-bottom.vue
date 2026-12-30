<script setup lang="ts">
// 본문 쪽의 바탕. Slidev 가 쪽마다 레이아웃 아래에 깐다: 색 바탕 → 책 친구 → 흰 종이(.bp-sheet) → 레이아웃의 글.
// 종이가 친구의 아랫몸을 가려 종이 뒤에서 고개를 내민 모습이 된다. 자리는 styles/bookpals.css. 표지 · 간지는 자기 레이아웃이 그린다.
// 쪽 프런트매터
//   pal: 장면 이름(art/scenes.ts). 카드 쪽(cards)에서는 [장면, 장면, …] 으로 칸마다 하나씩. false 면 친구 없이. 적지 않으면 쪽 번호대로 돌아가며 나온다
//   tone: lilac · sky · pink · lime · peach · yellow. 적지 않으면 앞 간지의 색. 인용 쪽은 늘 노랑
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { usePart } from '../_core/part'
import { DEFAULT_SCENES, toneOf } from './art/scenes'
import Scene from './art/Scene.vue'

const BAND = ['default', 'cards', 'infographic', 'blocks', 'magazine']
const { $frontmatter: fm, $page } = useSlideContext()
const part = usePart()
const layout = computed(() => fm.layout ?? (Number($page.value) === 1 ? 'cover' : 'default'))
const shown = computed(() => BAND.includes(layout.value) && fm.board === undefined && fm.camera === undefined)
const scenes = computed<string[]>(() => fm.pal === false ? [] : [fm.pal ?? DEFAULT_SCENES[Number($page.value) % DEFAULT_SCENES.length]].flat())
</script>

<template>
  <div v-if="shown" class="bp-back" :class="layout" :data-tone="fm.tone ?? toneOf(part)">
    <div class="bp-cast" :style="{ '--n': scenes.length }"><Scene v-for="(name, i) in scenes" :key="i" :name="name" /></div>
    <div class="bp-sheet" />
  </div>
</template>
