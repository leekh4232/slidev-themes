<!-- 항해 지도 그림판(1280×720). 장면의 조각이 클릭 단계(at)마다 나타난다. 장면을 만드는 조각과 덱이 장면을 넘기는 법은 _core/sea.ts 머리 주석
  <SeaMap scene="departure" />                          덱의 setup/main.ts 가 넘긴 장면 이름
  <SeaMap :scene="myScene" :w="900">…</SeaMap>          장면을 바로 넘기기. 안에 MapLabel · Standee 를 같은 좌표로 얹는다
  w: 폭(px, 기본 900. 높이는 9/16) · full: 쪽 전체에 깔기(voyage 의 레이아웃이 쓴다) -->
<script setup lang="ts">
import { computed } from 'vue'
import { useStep } from '../step'
import { backdrop, useSea, type Scene } from '../sea'
const props = withDefaults(defineProps<{ scene: string | Scene; w?: number | string; full?: boolean }>(), { w: 900 })
const { seen } = useStep()
const { scenes } = useSea()
const shown = computed<Scene>(() => {
  if (typeof props.scene !== 'string') return props.scene
  if (!scenes[props.scene]) console.warn(`[SeaMap] 장면 '${props.scene}' 이 없습니다. 덱의 setup/main.ts 에서 seaSetup 으로 넘겨 주세요`)
  return scenes[props.scene] ?? { bg: 'chart', art: [] }
})
const size = computed(() => props.full ? undefined : { width: `${props.w}px`, height: `${Number(props.w) * 0.5625}px`, '--s': Number(props.w) / 1280 })
</script>

<template>
  <div class="sea-map" :class="{ full, 'st-chrome': full }" :data-bg="shown.bg" :style="size">
    <div class="sea-in">
      <svg viewBox="0 0 1280 720" aria-hidden="true">
        <g v-if="shown.bg === 'chart'" v-html="backdrop" />
        <g class="sea-stage">
          <g v-for="(q, i) in shown.art" :key="i" class="sea-q" :class="[`k-${q.k}`, seen(q.at, q.until) ? 'on' : 'off']" :style="{ '--d': `${q.d}s`, '--t': q.t ? `${q.t}s` : undefined }" v-html="q.b" />
        </g>
      </svg>
      <slot />
    </div>
  </div>
</template>

<style>
/* 색 기본값: 그 테마의 토큰에서 만든다. 특이도 0 이라 테마가 정하면 테마 값이 이긴다(voyage/styles/shared.css) */
:where(html) {
  --sea-ink: var(--text);
  --sea-white: var(--bg);
  --sea-route: var(--skin-accent-1);
  --sea-deep: var(--ai);
  --sea-1: color-mix(in srgb, var(--ai) 9%, var(--bg));
  --sea-2: color-mix(in srgb, var(--ai) 20%, var(--bg));
  --sea-3: color-mix(in srgb, var(--ai) 42%, var(--bg));
  --sea-shore: var(--sea-2);
  --sea-land: color-mix(in srgb, var(--yellow) 32%, var(--bg));
  --sea-land-2: color-mix(in srgb, var(--yellow) 70%, var(--bg));
  --sea-tan: var(--muted);
  --sea-paper: var(--surface);
  --sea-mute: var(--muted);
}
.sea-map { position: relative; flex: none; overflow: hidden; margin-inline: auto; background: var(--sea-paper) var(--sea-grain, none); color: var(--sea-ink); }
.sea-map[data-bg='blue'] { background: var(--sea-3); }
.sea-map[data-bg='ink'] { background: var(--sea-ink); }
.sea-in { position: absolute; left: 0; top: 0; width: 1280px; height: 720px; transform: scale(var(--s, 1)); transform-origin: 0 0; }
.sea-in > svg { display: block; width: 100%; height: 100%; overflow: hidden; }
.sea-map.full { position: absolute; inset: 0; }
/* 그림판과 그 위의 글을 줄이는 배율. 기준점이 항로선 위라 선 높이는 그대로다 */
.sea-stage { transform: scale(var(--sea-fit, 1)); transform-origin: 0 640px; }

/* 움직임: 단계가 되면 켜진다. 멈춤 상태가 완성된 모습이라 PDF 에서는 끝 모습이 나온다. 글(MapLabel)도 같은 off 를 쓴다 */
.sea-stage .off { visibility: hidden; }
.sea-q { --t: 0.8s; }
.sea-q.k-draw .l { stroke-dasharray: 1 2; }
.sea-q.k-draw.on .l { animation: sea-draw var(--t) cubic-bezier(0.5, 0.05, 0.2, 1) var(--d) backwards; }
.sea-q:not(.k-draw, .k-still) { transform-box: fill-box; transform-origin: center; }
.sea-q.k-pop.on { animation: sea-pop var(--t) cubic-bezier(0.2, 0.9, 0.25, 1) var(--d) backwards; }
.sea-q.k-rise.on { animation: sea-rise var(--t) cubic-bezier(0.16, 1, 0.3, 1) var(--d) backwards; }
.sea-q.k-fade.on { animation: sea-fade var(--t) ease var(--d) backwards; }
.sea-q.k-left.on { animation: sea-left var(--t) cubic-bezier(0.16, 1, 0.3, 1) var(--d) backwards; }
.sea-q.k-right.on { animation: sea-right var(--t) cubic-bezier(0.16, 1, 0.3, 1) var(--d) backwards; }
.sea-q.k-drop.on { animation: sea-drop var(--t) cubic-bezier(0.3, 0, 0.3, 1) var(--d) backwards; }
@keyframes sea-draw { from { stroke-dashoffset: 1.01; } }
@keyframes sea-pop { from { opacity: 0; transform: scale(0.4); } }
@keyframes sea-rise { from { opacity: 0; transform: translateY(60px); } }
@keyframes sea-fade { from { opacity: 0; } }
@keyframes sea-left { from { opacity: 0; transform: translateX(-160px); } }
@keyframes sea-right { from { opacity: 0; transform: translateX(160px); } }
@keyframes sea-drop { from { opacity: 0; transform: translateY(-180px); } }
/* 되풀이. 조각에 클래스로 붙인다: bob 배 · spin 돌기 · pulse 퍼지는 고리 · drift 물결 · sway 흔들리는 풀 · orbit 오가는 점 · rider 항로 위를 가는 점 */
.sea-q .orbit { animation: sea-ride var(--loop, 6s) ease-in-out infinite alternate; }
.sea-q .rider { animation: sea-ride var(--loop, 8s) linear infinite; }
.sea-q .bob { animation: sea-bob 4s ease-in-out infinite alternate; }
.sea-q .spin { animation: sea-spin 24s linear infinite; }
.sea-q .pulse { transform-box: fill-box; transform-origin: center; animation: sea-pulse 3s ease-out infinite; }
.sea-q .drift { animation: sea-drift 9s linear infinite; }
.sea-q .sway { transform-box: fill-box; transform-origin: bottom; animation: sea-sway 5s ease-in-out infinite alternate; }
@keyframes sea-ride { from { offset-distance: 0%; } to { offset-distance: 100%; } }
@keyframes sea-bob { from { transform: translateY(-5px) rotate(-1.2deg); } to { transform: translateY(5px) rotate(1.2deg); } }
@keyframes sea-spin { to { transform: rotate(360deg); } }
@keyframes sea-pulse { from { transform: scale(0.6); opacity: 0.9; } to { transform: scale(1.7); opacity: 0; } }
@keyframes sea-drift { to { transform: translateX(-160px); } }
@keyframes sea-sway { from { transform: rotate(-3deg); } to { transform: rotate(3deg); } }
:is(html.no-anim, .print-slide-container) :is(.sea-q, .sea-q *) { animation: none !important; }
:is(html.no-anim, .print-slide-container) .sea-q :is(.pulse, .rider, .orbit) { display: none; }
@media (prefers-reduced-motion: reduce), print { :is(.sea-q, .sea-q *) { animation: none !important; } .sea-q :is(.pulse, .rider, .orbit) { display: none; } }
</style>
