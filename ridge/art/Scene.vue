<script setup lang="ts">
// 능선 풍경 한 장(하늘 · 별 · 해나 달 · 겹친 산 · 앞자락). 자리마다 다른 값은 slide-bottom.vue 가 넘긴다.
//   w · h: 그림의 크기(px). horizon · ground: 가장 먼 산과 앞자락이 시작하는 높이(0~1). seed: 능선 모양
//   orb: 해나 달의 [가운데 x, y, 반지름], 없으면 그리지 않는다. near: 맨 앞 꽃 크기(px)
//   from: 앞자락을 채우기 시작하는 x(왼쪽에 글이 놓일 때). quiet: 왼쪽 위의 글 자리 [폭, 높이]. 별을 줄이고 하늘을 어둡게 눌러 흰 글이 읽히게 한다
//   fade: 하늘 위쪽을 쪽 바탕으로 녹인다(달무리도 작게). extra: road(길) · trails(별이 도는 자국) · way(은하수) · meteor(별똥별)
import { useId } from 'vue'
import { area, buckwheat, grass, milkyWay, random, ridge, road, stars, trails } from './land'
const props = withDefaults(defineProps<{
  w: number; h: number; seed: number; horizon: number; ground: number; orb?: number[] | null; near?: number
  from?: number; quiet?: [number, number]; fade?: boolean; extra?: string[]; time: string; starry: boolean
}>(), { near: 12, from: -200, quiet: () => [0, 0], extra: () => [] })

const { w: W, h: H } = props
const id = useId()
const rand = random(props.seed)
const has = (name: string) => props.extra.includes(name)
const gap = (props.ground - props.horizon) * H
const LAYERS = 5
const crests = Array.from({ length: LAYERS }, (_, i) => {
  const far = 1 - i / (LAYERS - 1)
  return ridge(rand, W, props.horizon * H + gap * (1 - far) ** 0.9, gap * (0.13 + 0.12 * far), far * 0.55, gap * 0.55 * far)
})
const hills = crests.map(f => area(f, W, H))
const front = crests[LAYERS - 1]
const sky = props.horizon * H + gap * 0.4
const path = has('road') ? road(front, W, H) : null
const onRoad = (x: number, y: number) => !!path?.covers(x, y)
const [ox, oy, or] = props.orb ?? [W * 0.72, H * 0.36, 0]
// 별을 두지 않을 자리: 글 자리와 달 둘레(초승달의 어두운 쪽에 별이 비치면 어색하다)
const noStar = (x: number, y: number) => (x < props.quiet[0] && y < props.quiet[1]) || Math.hypot(x - ox, y - oy) < or * 1.25
const meadow = props.starry
  ? { grass: grass(rand, front, W, H, props.from, props.near, onRoad) }
  : { bloom: buckwheat(rand, front, W, H, props.from, props.near, onRoad) }
const amount = { dusk: props.starry ? 0.13 : 0, evening: props.starry ? 0.2 : 0.05, night: props.starry ? 0.3 : 0.14, dawn: props.starry ? 0.04 : 0 }[props.time] ?? 0
const starfield = stars(rand, W, sky, amount * W * Math.min(1, sky / 420), noStar)
const way = has('way') ? milkyWay(rand, W, sky, noStar) : []
const arcs = has('trails') ? trails(rand, ox, oy, W * 0.62, noStar) : []
const crescent = props.starry && props.time !== 'dawn'
</script>

<template>
  <svg class="scene" :viewBox="`0 0 ${W} ${H}`" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient :id="`${id}s`" x1="0" y1="0" x2="0" :y2="Math.min(1, horizon + (ground - horizon) * 0.55)">
        <stop offset="0" :style="{ stopColor: `var(--sky-${fade ? 3 : 1})` }" :stop-opacity="fade ? 0 : 1" />
        <stop offset=".45" :style="{ stopColor: `var(--sky-${fade ? 3 : 2})` }" :stop-opacity="fade ? 0.4 : 1" />
        <stop offset=".76" style="stop-color: var(--sky-3)" />
        <stop offset="1" style="stop-color: var(--sky-4)" />
      </linearGradient>
      <linearGradient :id="`${id}v`"><stop offset="0" class="veil" /><stop offset=".55" class="veil" /><stop offset="1" class="veil" style="stop-opacity: 0" /></linearGradient>
      <radialGradient :id="`${id}g`"><stop offset="0" style="stop-color: var(--glow)" stop-opacity=".8" /><stop offset="1" style="stop-color: var(--glow)" stop-opacity="0" /></radialGradient>
      <radialGradient :id="`${id}h`"><stop offset=".3" style="stop-color: var(--glow)" stop-opacity=".85" /><stop offset="1" style="stop-color: var(--glow)" stop-opacity="0" /></radialGradient>
      <!-- 산은 봉우리에서 골짜기로 갈수록 안개 색이 섞인다 -->
      <linearGradient v-for="(_, i) in hills" :id="`${id}r${i}`" :key="i" gradientUnits="userSpaceOnUse" x1="0" x2="0" :y1="crests[i](W / 2) - gap * 0.2" :y2="crests[i](W / 2) + gap * 0.75">
        <stop offset="0" :style="{ stopColor: `var(--hill-${i + 1})` }" />
        <stop offset="1" :style="{ stopColor: `color-mix(in oklab, var(--hill-${i + 1}) ${i === LAYERS - 1 ? 100 : 62}%, var(--haze))` }" />
      </linearGradient>
      <linearGradient :id="`${id}m`" x1="1" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color: var(--bloom)" stop-opacity="0" /><stop offset="1" style="stop-color: var(--bloom)" /></linearGradient>
    </defs>

    <rect :width="W" :height="H" :fill="`url(#${id}s)`" />
    <rect v-if="quiet[0]" :width="quiet[0]" :height="H" :fill="`url(#${id}v)`" />
    <g class="stars">
      <path v-for="(p, i) in [...way, ...starfield.dots]" :key="i" :d="p.d" :stroke-width="p.w" />
      <path v-if="starfield.sparks" class="spark" :d="starfield.sparks" />
      <path v-for="(d, i) in arcs" :key="i" :d="d" :class="`arc-${i}`" :stroke-width="1.2 + i * 0.9" />
      <template v-if="has('meteor')">
        <path :fill="`url(#${id}m)`" :d="`M${W * 0.86} ${H * 0.1}L${W * 0.6} ${H * 0.34}l-5 -1l1 -5z`" />
        <path :fill="`url(#${id}m)`" :d="`M${W * 0.97} ${H * 0.26}L${W * 0.8} ${H * 0.42}l-4 -1l1 -4z`" />
      </template>
    </g>

    <g v-if="orb" class="orb">
      <circle v-if="!fade" :cx="ox" :cy="oy" :r="or * 5" :fill="`url(#${id}g)`" />
      <circle :cx="ox" :cy="oy" :r="or * 2.3" :fill="`url(#${id}h)`" />
      <path v-if="crescent" class="disc" :transform="`translate(${ox} ${oy}) rotate(-28) scale(${or})`" d="M0-1A1 1 0 0 0 0 1A1.3 1.3 0 0 1 0-1z" />
      <circle v-else class="disc" :cx="ox" :cy="oy" :r="or" />
    </g>

    <path v-for="(d, i) in hills" :key="i" :d="d" :fill="`url(#${id}r${i})`" />
    <path v-if="path" class="road" :d="path.d" />
    <g v-if="meadow.bloom" class="bloom">
      <path class="stem" :d="meadow.bloom.stems" />
      <path class="leaf" :d="meadow.bloom.leaves" />
      <path v-for="p in meadow.bloom.petals" :key="p.w" :d="p.d" :stroke-width="p.w" />
      <path v-for="p in meadow.bloom.hearts" :key="p.w" class="heart" :d="p.d" :stroke-width="p.w" />
    </g>
    <g v-if="meadow.grass">
      <path v-for="(d, i) in meadow.grass.blades" :key="i" :class="`blade-${i}`" :d="d" />
      <g class="bloom"><path v-for="p in meadow.grass.lights" :key="p.w" :d="p.d" :stroke-width="p.w" /></g>
    </g>
  </svg>
</template>
