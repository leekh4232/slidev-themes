<script setup lang="ts">
// 본문 쪽의 바탕. Slidev 가 쪽마다 레이아웃 아래에 깐다: 옅은 해도와 쪽을 가로지르는 항로선. 표지 · 간지 · 지도 쪽은 자기 레이아웃이 그린다
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import SeaMap from '../_core/components/SeaMap.vue'
import { usePage } from '../_core/page'
import { FLAT, route, type Scene } from '../_core/sea'

const BAND = ['default', 'cards', 'infographic', 'blocks', 'magazine']
const plain: Scene = { bg: 'chart', art: [route(FLAT, 0, 0.3)] }
const { $page } = useSlideContext()
const { fm, onBoard } = usePage()
const layout = computed(() => fm.layout ?? (Number($page.value) === 1 ? 'cover' : 'default'))
const shown = computed(() => BAND.includes(layout.value) && !onBoard.value && !(layout.value === 'default' && (fm.scene || fm.paper)))
</script>

<template>
  <SeaMap v-if="shown" full :scene="plain" class="vy-back" />
</template>
