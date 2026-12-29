<!-- 배열을 번호가 붙은 사물함으로 보여 준다. 값이 칸을 옮겨 다니고, i 와 j 같은 화살표가 칸을 따라 움직인다. 쪽 본문에 <Lockers /> 로 놓고 내용은 steps 에 적는다.
  <Lockers :size="54" move />   size: 칸의 높이(기본은 남은 자리에 맞춰 34~80) · move: 같은 값을 같은 물건으로 보고 새 자리까지 미끄러뜨린다(겹치는 값이 없는 배열에서만)
  steps[].lockers: [{ name: arr, cells: [5, 2, 6], at: { i: 0, j: 1 }, on: [0, 1], done: [2], side: [{ name: tmp, value: 5 }] }]   다시 적을 때까지 이어진다. 항목 하나가 배열 하나
    cells: 칸마다 넣은 값. '' 는 빈칸. 2차 배열은 [[90, 72], [80, 82]]
    at: 아래에 붙는 화살표의 이름과 칸 번호 · row: 2차 배열에서 행을 가리키는 화살표
    on: 테를 두를 칸(2차 배열은 [행, 열], 숫자 하나면 그 행 전체) · tone: 테의 색 yellow(기본) · red · green
    done: 자리가 정해진 칸 · off: 흐리게 할 칸
    heads: 번호 대신 적을 칸 이름 · rows: 번호 대신 적을 행 이름 · w: 칸의 너비 · kind: int(기본) · real · char · str
    side: 옆에 따로 놓는 변수 [{ name, value, tone }] · note: 오른쪽 설명 -->
<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { inline, lastWith, useStep } from '../step'

type Value = string | number
type Spot = number | [number, number]
type Row = {
  name?: string; cells: Value[] | Value[][]; at?: Record<string, number>; row?: Record<string, number>
  on?: Spot[]; done?: Spot[]; off?: Spot[]; tone?: string; heads?: Value[]; rows?: Value[]; w?: number; kind?: string
  side?: { name: string; value?: Value; tone?: string }[]; note?: string
}
const props = defineProps<{ size?: number; move?: boolean }>()
const { $frontmatter: fm } = useSlideContext()
const click = useStep()
const all = computed<{ lockers?: Row[] }[]>(() => fm.steps ?? [])
// 화살표 자리는 그 쪽에서 한 번이라도 쓰면 처음부터 비워 두어 그림이 위아래로 움직이지 않게 한다
const uses = (key: 'at' | 'row') => all.value.some(s => s.lockers?.some(r => r[key]))
const GAP = 10
// 1차 배열도 한 줄짜리 2차 배열로 바꿔 똑같이 다룬다
const gridOf = (r: Row) => (Array.isArray(r.cells[0]) ? r.cells : [r.cells]) as Value[][]
// 화살표가 마지막 칸을 넘어가는 쪽은 옆의 변수를 한 칸 띄워, 화살표가 그 변수를 가리키는 것처럼 보이지 않게 한다
const past = computed(() => all.value.some(s => s.lockers?.some(r => Object.values(r.at ?? {}).some(x => x >= gridOf(r)[0].length))))
// 코드 창이 쓰고 남은 높이에 가장 많은 줄이 들어가도록 칸을 키우거나 줄인다. 359 는 내용 칸의 높이, 78 은 코드 창의 머리와 여백
const size = computed(() => {
  if (props.size) return props.size
  const lines = Math.max(0, ...[fm, ...all.value].map(s => s.code ? String(s.code).trimEnd().split('\n').length : 0))
  const code = lines ? Math.min(lines * 40, fm.room ?? 300) + 78 : 0
  const fits = all.value.filter(s => s.lockers).map(({ lockers = [] }) => {
    const grids = lockers.reduce((n, r) => n + gridOf(r).length, 0)
    const each = 26 + (uses('at') ? 42 : 0) - GAP // 배열마다 번호, 화살표가 차지하는 높이
    return (355 - code - lockers.length * each - (lockers.length - 1) * 16) / grids - GAP
  })
  return Math.floor(Math.min(80, Math.max(34, Math.min(...fits))))
})

const rows = computed(() => (lastWith(all.value, click.value, 'lockers')?.lockers ?? []).map((r) => {
  const two = Array.isArray(r.cells[0])
  const grid = gridOf(r)
  const w = Math.max(r.w ?? 0, size.value) + GAP
  const has = (list: Spot[] | undefined, y: number, x: number) => !!list?.some(p => Array.isArray(p) ? p[0] === y && p[1] === x : p === (two ? y : x))
  const seen: Record<string, number> = {}
  const cells = grid.flatMap((line, y) => line.map((value, x) => {
    const nth = seen[value] = (seen[value] ?? 0) + 1
    return { value, x: x * w, y: y * (size.value + GAP), key: props.move ? `${value}#${nth}` : `${y},${x},${value}`, on: has(r.on, y, x), done: has(r.done, y, x), off: has(r.off, y, x) }
  }))
  // 같은 칸을 가리키는 화살표는 나란히 세운다
  const arrows = (at: Record<string, number> = {}) => Object.entries(at).map(([name, to], _, list) => {
    const same = list.filter(e => e[1] === to).map(e => e[0])
    return { name, to, shift: (same.indexOf(name) - (same.length - 1) / 2) * 30 }
  })
  const cols = Math.max(...grid.map(l => l.length))
  return { ...r, two, w, cells, heads: r.heads ?? [...Array(cols).keys()], rows: r.rows ?? [...grid.keys()], cols: arrows(r.at), lines: arrows(r.row), width: cols * w - GAP, height: grid.length * (size.value + GAP) - GAP }
}))
</script>

<template>
  <div class="lockers" :style="{ '--s': `${size}px` }">
    <div v-for="(r, i) in rows" :key="i" class="lk" :class="[r.kind ?? 'int', r.tone]">
      <b v-if="r.name" class="lk-name">{{ r.name }}</b>
      <div class="lk-body" :class="{ two: r.two, 'has-at': uses('at'), 'has-row': uses('row') }" :style="{ width: `${r.width}px`, height: `${r.height}px`, marginRight: past ? `${r.w}px` : undefined }">
        <small v-for="(h, x) in r.heads" :key="`h${x}`" class="lk-head" :style="{ left: `${x * r.w}px`, width: `${r.w - GAP}px` }">{{ h }}</small>
        <template v-if="r.two"><small v-for="(h, y) in r.rows" :key="`r${y}`" class="lk-side" :style="{ top: `${y * (size + GAP)}px` }">{{ h }}</small></template>
        <span v-for="c in r.cells" :key="`f${c.x},${c.y}`" class="lk-frame" :class="{ on: c.on }" :style="{ left: `${c.x}px`, top: `${c.y}px`, width: `${r.w - GAP}px` }" />
        <template v-for="c in r.cells" :key="c.key"><i v-if="c.value !== ''" class="lk-tile" :class="{ done: c.done, off: c.off }" :style="{ left: `${c.x + 6}px`, top: `${c.y + 6}px`, width: `${r.w - GAP - 12}px` }">{{ c.value }}</i></template>
        <em v-for="a in r.cols" :key="`c${a.name}`" class="lk-at" :class="`v-${a.name}`" :style="{ left: `${a.to * r.w + (r.w - GAP) / 2 + a.shift}px` }">{{ a.name }}</em>
        <em v-for="a in r.lines" :key="`l${a.name}`" class="lk-at line" :class="`v-${a.name}`" :style="{ top: `${a.to * (size + GAP) + size / 2}px` }">{{ a.name }}</em>
      </div>
      <div v-for="v in r.side" :key="`${v.name}|${v.value}|${v.tone}`" class="lk-var" :class="v.tone">
        <small>{{ v.name }}</small><i>{{ v.value ?? '' }}</i>
      </div>
      <span v-if="r.note" :key="r.note" class="lk-note" v-html="inline(r.note)" />
    </div>
  </div>
</template>

<style>
.kit-main .ct + .lockers { margin-top: 20px; }
.lockers { display: grid; gap: 16px; justify-content: center; justify-items: start; }
.lk { --c: #7fd6ff; display: flex; align-items: center; gap: 22px; }
.lk.real { --c: #7df0b8; }
.lk.char { --c: var(--sun); }
.lk.str { --c: #ffa9cb; }
.lk-name { min-width: 84px; padding-top: 24px; text-align: right; font: 700 24px/1.2 var(--code); }
.lk-body { position: relative; margin-top: 26px; }
.lk-body.two { margin-left: 34px; }
.lk-body.two.has-row { margin-left: 84px; }
.lk-body.has-at { margin-bottom: 42px; }
.lk small { font: 500 17px/22px var(--code); color: #a7aec4; }
.lk-head { position: absolute; top: -25px; text-align: center; white-space: nowrap; }
.lk-side { position: absolute; right: calc(100% + 12px); height: var(--s); line-height: var(--s) !important; white-space: nowrap; }
.lk-frame { position: absolute; height: var(--s); border: 3px solid #626b8a; border-radius: 11px; background: rgba(255, 255, 255, 0.05); }
.lk-frame.on { border-color: var(--sun); box-shadow: 0 0 0 3px var(--sun); }
.lk.red .lk-frame.on { border-color: #ff5c72; box-shadow: 0 0 0 3px #ff5c72; }
.lk.green .lk-frame.on { border-color: #35d28a; box-shadow: 0 0 0 3px #35d28a; }
:is(.lk-tile, .lk-var i) { display: grid; place-items: center; height: calc(var(--s) - 12px); border-radius: 7px; background: var(--c); color: var(--ink); font: 700 calc(var(--s) * 0.42)/1 var(--code); }
.lk-tile { position: absolute; }
.lk.char .lk-tile { border-radius: 50%; }
.lk-tile.done { background: #7df0b8; }
.lk-tile.off { opacity: 0.3; }
.lk-at { position: absolute; top: calc(100% + 10px); translate: -50% 0; min-width: 26px; padding: 0 6px; border-radius: 8px; background: #c9bcff; color: var(--ink); text-align: center; font: 700 20px/28px var(--code); white-space: nowrap; }
.lk-at::before { content: ""; position: absolute; left: 50%; top: -7px; translate: -50% 0; border: 7px solid transparent; border-top: 0; border-bottom-color: #c9bcff; }
.lk-at.v-i { background: #ffa9cb; }
.lk-at.v-i::before { border-bottom-color: #ffa9cb; }
.lk-at.line { left: -48px; top: auto; translate: -100% -50%; }
.lk-at.line::before { left: 100%; top: 50%; translate: 0 -50%; border: 7px solid transparent; border-right: 0; border-left-color: #c9bcff; }
.lk-at.line.v-i::before { border-left-color: #ffa9cb; }
.lk-var { display: grid; justify-items: stretch; gap: 3px; }
.lk:has(.has-at) :is(.lk-var, .lk-name, .lk-note) { margin-bottom: 42px; }
.lk-var small { text-align: center; }
.lk-var i { min-width: var(--s); height: var(--s); padding: 0 12px; background: var(--paper); font-style: normal; }
.lk-var.green i { background: #7df0b8; }
.lk-var.red i { background: #ff9aa8; }
.lk-note { min-width: 170px; padding-top: 24px; font: 400 23px/1.25 var(--round); }
.kit .lk-note code { padding: 0; border: 0; background: none; color: inherit; font-family: var(--code); }
.kit.moved :is(.lk-tile, .lk-var, .lk-note) { animation: lecture-rise var(--beat) var(--ease) backwards; }
.kit.moved :is(.lk-tile, .lk-at) { transition: left var(--beat) var(--ease), top var(--beat) var(--ease); }
</style>
