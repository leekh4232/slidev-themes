<!-- 쪽마다 글 뒤에 까는 바탕색과 도형 타일. Slidev 가 레이아웃 바로 앞에 그리므로 styles/tiles.css 가 .ground 의 클래스로 쪽의 글자색과 여백을 정한다.
  쪽 프런트매터 tiles: 타일 자리(art/tiles.ts 의 PLACES). 적지 않으면 레이아웃에 맞춰 고른다. 숫자가 필요한 자리는 이름 뒤에 적는다(steps 5 · rating 4.5) -->
<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { usePart } from '../_core/part'
import { hasPlace, hues, mosaic, PATHS } from './art/tiles'
import { useDeckOptions } from './deck'

const { $frontmatter: fm, $page } = useSlideContext()
const { seed } = useDeckOptions()
const part = usePart()

const byLayout = () => {
  if (fm.layout === 'cover') return 'cover'
  if (fm.layout === 'section') return part.value % 2 ? 'right' : 'left'
  if (fm.layout === 'cards') return `panels ${fm.cols ?? 3}`
  if (['stage', 'photos', 'place', 'video'].includes(fm.layout) || fm.board !== undefined || fm.camera !== undefined) return 'none'
  if (fm.class === 'finish') return 'stairs'
  return ['pillar', 'hem'][Number($page.value) % 2]
}
// 바탕색의 색 차례(art/tiles.ts 의 hues). 없는 자리는 흰 바탕, middle 은 왼쪽 반만 칠한다
const GROUNDS: Record<string, number> = { right: 1, left: 2, floor: 0, wall: 4, stairs: 3, middle: 4 }

const page = computed(() => {
  const [name, n] = String(fm.tiles ?? byLayout()).split(' ')
  const place = hasPlace(name) ? name : 'none'
  const ground = GROUNDS[place]
  const color = ground === undefined ? undefined : hues(seed.value)[ground]
  return { place, ground, tiles: mosaic({ place, n: Number(n) || 5, seed: seed.value, page: Number($page.value), ground: color }) }
})
</script>

<template>
  <svg class="ground" :class="[page.place, page.ground === undefined ? '' : `g${page.ground}`]" viewBox="0 0 1280 720" aria-hidden="true">
    <rect class="ground-fill" :width="page.place === 'middle' ? 580 : 1280" height="720" />
    <!-- 칸 사이에 바탕이 비치지 않게 색 면을 0.5px 씩 넓혀 먼저 깐다 -->
    <rect v-for="(t, i) in page.tiles" :key="i" :x="t.x - 0.5" :y="t.y - 0.5" :width="t.s + 1" :height="t.s + 1" :fill="`var(--t-${t.bg})`" />
    <!-- 안쪽 svg 가 칸 밖을 잘라, 돌아가는 동안에도 도형이 옆 칸으로 나가지 않는다 -->
    <svg v-for="(t, i) in page.tiles" :key="i" :x="t.x" :y="t.y" :width="t.s" :height="t.s" viewBox="-50 -50 100 100">
      <g :transform="`rotate(${t.rot})`"><path class="turn" :style="{ '--step': t.step }" :d="PATHS[t.shape]" :fill="`var(--t-${t.fg})`" /></g>
    </svg>
  </svg>
</template>
