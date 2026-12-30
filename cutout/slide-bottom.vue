<!-- 모든 쪽의 글 뒤에 까는 바탕색과 색종이 그림(Slidev 의 slide-bottom 층). 표지 · 간지는 레이아웃에 따라 저절로, 본문은 쪽 프런트매터 art 로 고른다
  art: side(오른쪽 색 면, magazine) · road(아래 긴 풍경) · people(관계도) · quote(인용) · cards(칸 위 그림 셋) · duo(칸 위 그림 둘) · pair(전후 비교 두 장)
       say(한 줄 평) · chart(날리는 잎) · table(표 옆 집) · rating(큰 별 안의 별점) · finish(오른쪽 풍경). 적지 않으면 모서리에만 작은 그림
  덱 헤더 scene: buckwheat(기본) | stars. 그림은 art/scenes.ts -->
<script setup lang="ts">
import { computed } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
import { usePart } from '../_core/part'
import { findScene } from './art/scenes'
const { $frontmatter: fm, $page } = useSlideContext()
const { slides } = useNav()
const part = usePart()
const scene = computed(() => {
  const layout = fm.layout ?? (Number($page.value) === 1 ? 'cover' : 'default')
  const name = layout === 'cover' ? 'cover' : layout === 'section' ? `section${part.value % 2 ? 1 : 2}` : fm.art
  return findScene(String(slides.value[0]?.meta?.slide?.frontmatter?.scene ?? 'buckwheat'), name)
})
</script>

<template>
  <div class="scene" :data-art="scene.name" :data-bg="scene.bg" aria-hidden="true">
    <svg viewBox="0 0 1280 720">
      <g v-for="([from, svg], i) in scene.art" :key="i" :class="`from-${from}`" :style="{ '--i': i }" v-html="svg" />
    </svg>
  </div>
</template>
