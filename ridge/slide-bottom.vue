<!-- 쪽마다 글 뒤에 깔리는 풍경. Slidev 가 모든 쪽의 레이아웃 앞에 그린다. 글의 자리는 styles/ridge.css 의 「창마다 글의 자리」가 같은 view 이름으로 맞춘다.
     쪽 프런트매터: view · time(art/view.ts 머리 주석) · scene: road | trails | way | meteor | plain(여럿이면 배열, 적지 않으면 자동) · orb: [x, y, 반지름](창 안의 px) 또는 false -->
<script setup lang="ts">
import { useNav, useSlideContext } from '@slidev/client'
import { usePart } from '../_core/part'
import Scene from './art/Scene.vue'
import { timeOf, viewOf } from './art/view'
import { useDeckOptions } from './deck'

type Window = { w: number; h: number; horizon: number; ground: number; orb?: number[] | null; near?: number; from?: number; quiet?: [number, number]; fade?: boolean; extra?: string[]; seed?: number }
const { $frontmatter: fm, $page } = useSlideContext()
const { total } = useNav()
const { sky } = useDeckOptions()
const part = usePart()
const page = Number($page.value)
const starry = sky.value === 'stars'
const view = viewOf(fm, part.value)
const time = timeOf(fm, page, total.value)

// 넓은 창에서 해나 달의 자리 [가로, 세로]: 지는 해 → 낮게 뜬 달 → 높은 달 → 낮은 아침 해
const [px, py] = { dusk: [0.82, 0.42], evening: [0.6, 0.34], night: [0.74, 0.3], dawn: [0.88, 0.46] }[time] ?? [0.8, 0.4]
const wide = (h: number, r: number) => [1280 * px, h * py, r]
const cols = Number(fm.cols ?? 3)
const cardWidth = (1136 - 28 * (cols - 1)) / cols

const windows: Record<string, Window[]> = {
  full: [fm.layout === 'cover'
    ? { w: 1280, h: 720, ...(/<br/.test(String(fm.book)) ? { horizon: 0.73, ground: 0.86 } : { horizon: 0.64, ground: 0.83 }), orb: [975, 268, 112], near: 19, quiet: [820, 500], extra: starry ? ['way'] : [] }
    : { w: 1280, h: 720, horizon: 0.74, ground: 0.86, orb: [1130, 140, 78], near: 17, quiet: [1040, 490], extra: starry ? ['trails'] : [] }],
  rise: [{ w: 1280, h: 720, horizon: 0.6, ground: 0.82, orb: [930, starry ? 325 : 400, 104], near: 15, quiet: [760, 330], extra: ['road'] }],
  valley: [{ w: 1280, h: 720, horizon: 0.4, ground: 0.6, orb: [905, 176, 112], near: 20, from: 740, extra: starry ? ['trails'] : [] }],
  top: [{ w: 1280, h: 232, horizon: 0.56, ground: 0.82, orb: wide(232, 44), near: 9, quiet: [480, 130] }],
  tall: [{ w: 1280, h: 560, horizon: 0.8, ground: 0.91, orb: [226, 446, 62], near: 11, quiet: [480, 118] }],
  bottom: [{ w: 1280, h: 210, horizon: 0.42, ground: 0.76, orb: [300, 78, 32], near: 10, fade: true }],
  left: [{ w: 330, h: 720, horizon: 0.52, ground: 0.78, orb: [196, 196, 62], near: 16, extra: starry ? ['trails'] : [] }],
  right: [{ w: 420, h: 720, horizon: 0.5, ground: 0.74, orb: [226, 262, 82], near: 18 }],
  split: [{ w: 512, h: 720, horizon: 0.7, ground: 0.84, orb: [396, 128, 50], near: 15, quiet: [420, 500] }],
  corner: [{ w: 520, h: 390, horizon: 0.54, ground: 0.76, orb: [276, 186, 72], near: 13 }],
  // 카드마다 장면을 바꾼다: 꽃밭 위의 달, 반쯤 숨은 달, 길
  cards: Array.from({ length: cols }, (_, i) => ({
    w: cardWidth, h: 196, seed: page * 31 + i * 7, near: [13, 8, 7][i % 3],
    ...[
      { horizon: 0.5, ground: 0.68, orb: [cardWidth * 0.7, 62, 32], extra: ['way'] },
      { horizon: 0.5, ground: 0.84, orb: [cardWidth * 0.42, 92, 44], extra: ['meteor'] },
      { horizon: 0.36, ground: 0.6, orb: [cardWidth * 0.26, 48, 24], extra: ['road'] },
    ][i % 3],
  })),
}
const own = {
  ...(fm.orb !== undefined ? { orb: fm.orb || null } : {}),
  ...(fm.scene !== undefined ? { extra: [fm.scene].flat() as string[] } : {}),
}
</script>

<template>
  <div v-if="windows[view]" class="rg" :class="[`v-${view}`, `t-${time}`]" :style="view === 'cards' ? { '--cards-cols': cols } : undefined">
    <Scene v-for="(win, i) in windows[view]" :key="i" :seed="page * 13 + 5" v-bind="{ ...win, ...own }" :time="time" :starry="starry" />
  </div>
</template>
