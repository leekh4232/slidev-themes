<!-- 구조체 그림. 멤버변수 칸을 테두리 하나로 묶어 보여 준다. 쪽 본문에 <Record /> 로 놓고 내용은 steps 에 적는다.
  색과 모양은 앞 단원과 같다: 정수 하늘색 네모, 실수 민트 알약, 글자 노란 동그라미, 문장 분홍 긴 막대, 주소 보라색(번호표, 접힌 쪽지, 화살표)
  크기는 저절로 맞춘다. 코드 창이 있으면 남은 높이에, 없으면 쪽을 채우도록 키운다
  steps[].rec: [[항목, 항목], …]   줄마다 항목의 배열. 다시 적을 때까지 이어진다. 항목은 세 가지
    칸      { name: hp, type: int, v: 100, kind: int }              v 를 빼면 아직 값이 없는 칸(?)
    구조체  { name: s1, type: struct Student, f: [칸, 칸, …] }      f 안에 다시 구조체를 넣을 수 있다
    표      { name: p, heads: [hp, name], kinds: [int, str], rows: [[100, 질럿], …], on: [0] }   구조체 배열. on 은 강조할 줄 번호나 [줄, 칸]
  모두 쓸 수 있는 것: id · hot(강조) · tone: red(문제) · gone(돌려준 칸) · addr(번호표, 표에서는 줄마다 하나씩 배열)
  w: 칸의 최소 너비(표에서는 칸마다 하나씩 배열). 값이 채워질 때 그림이 넓어지며 움직이지 않게 미리 비워 둔다
  화살표: kind: addr 인 칸에 to: 'a' 또는 표의 두 번째 줄이면 'a.1'. 가리키는 쪽을 늘 왼쪽에 둔다 -->
<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { lastWith, useStep } from '../step'

type Value = string | number | null
type Item = {
  id?: string; name?: string; type?: string; v?: Value; kind?: string; to?: string; hot?: boolean; tone?: string; gone?: boolean
  f?: Item[]; heads?: string[]; kinds?: string[]; rows?: Value[][]; on?: (number | [number, number])[]; addr?: Value | Value[]; w?: number | number[]
}
const { $frontmatter: fm } = useSlideContext()
const click = useStep()
const CELL = 54, NAME = 28, PAD = 12, GAP = 10, PLATE = 25, HEAD = 26, INDEX = 34, LINK = 70

const wide = (s: Value | undefined, size: number) => [...String(s ?? '')].reduce((w, c) => w + size * (c > '\u1100' ? 1 : 0.6), 0)
const sum = (list: number[]) => list.reduce((a, b) => a + b, 0)
const label = (it: Item) => wide(it.name, 19) + (it.type ? wide(it.type, 16) + 8 : 0) + 4
const below = (it: Item) => (it.name ? NAME : 0)
const cellW = (v: Value | undefined, min = 68) => Math.max(min, wide(v ?? '?', 24) + 28)
const plateW = (v: Value) => wide(v, 16) + 14
const columns = (it: Item) => it.heads!.map((h, c) => Math.max(wide(h, 17) + 8, (it.w as number[])?.[c] ?? 0, ...it.rows!.map(r => cellW(r[c]))))
const plates = (it: Item) => (Array.isArray(it.addr) ? Math.max(...it.addr.map(plateW)) + GAP : 0)

function size(it: Item): { w: number; h: number } {
  let w = cellW(it.v, it.w as number), h = CELL
  if (it.f) {
    const kids = it.f.map(size)
    w = sum(kids.map(k => k.w)) + GAP * (kids.length - 1) + PAD * 2
    h = Math.max(...kids.map(k => k.h)) + PAD * 2
  } else if (it.rows) {
    const cols = columns(it)
    w = plates(it) + INDEX + sum(cols) + GAP * (cols.length - 1) + PAD * 2
    h = HEAD + it.rows.length * (CELL + 6) - 6 + PAD * 2
  }
  return { w: Math.max(w, label(it), it.addr != null && !Array.isArray(it.addr) ? plateW(it.addr) : 0), h: h + below(it) }
}

const map = computed(() => {
  const lines = lastWith<{ rec?: Item[][] }>(fm.steps, click.value, 'rec')?.rec ?? []
  const cells: any[] = [], frames: any[] = [], texts: any[] = [], tags: any[] = [], links: any[] = []
  const ports: Record<string, { x: number; y: number }> = {}

  const cell = (x: number, y: number, w: number, v: Value | undefined, kind: string | undefined, it: Item, hot?: boolean) =>
    cells.push({ x, y, w, v: v ?? '?', note: kind === 'addr' && v != null, round: kind === 'real' || kind === 'char', cls: [v == null ? 'empty' : kind ?? 'int', it.tone, { hot, gone: it.gone }] })
  const tag = (x: number, y: number, v: Value) => tags.push({ x, y, w: plateW(v), v })

  function place(it: Item, x: number, y: number) {
    const { w, h } = size(it)
    const body = h - below(it)
    if (it.id) ports[it.id] = { x, y: y + body / 2 }
    if (it.addr != null && !Array.isArray(it.addr)) tag(x, y - PLATE + 2, it.addr)
    if (it.name) texts.push({ x: x + 2, y: y + body + 20, name: it.name, type: it.type })
    if (it.f || it.rows) frames.push({ x, y, w, h: body, cls: [it.tone, { hot: it.hot, gone: it.gone }] })
    if (it.f) {
      let at = x + PAD
      for (const kid of it.f) {
        const k = size(kid)
        place({ ...kid, tone: kid.tone ?? it.tone, gone: kid.gone ?? it.gone }, at, y + PAD + (body - PAD * 2 - k.h) / 2)
        at += k.w + GAP
      }
    } else if (it.rows) {
      const cols = columns(it), left = x + PAD + plates(it) + INDEX
      const colX = cols.map((_, c) => left + sum(cols.slice(0, c)) + GAP * c)
      it.heads!.forEach((t, c) => texts.push({ x: colX[c] + 2, y: y + PAD + 17, head: t }))
      it.rows.forEach((row, r) => {
        const top = y + PAD + HEAD + r * (CELL + 6)
        if (it.id) ports[`${it.id}.${r}`] = { x, y: top + CELL / 2 }
        if (Array.isArray(it.addr)) tag(x + PAD, top + CELL / 2 - 10, it.addr[r])
        texts.push({ x: left - INDEX + 8, y: top + CELL / 2 + 7, head: r })
        row.forEach((v, c) => cell(colX[c], top, cols[c], v, it.kinds?.[c], it, it.on?.some(o => (Array.isArray(o) ? o[0] === r && o[1] === c : o === r))))
      })
    } else {
      cell(x, y, w, it.v, it.kind, it, it.hot)
      if (it.to) links.push({ to: it.to, x: x + w - 4, y: y + CELL / 2 })
    }
  }

  const colW: number[] = []
  lines.forEach(line => line.forEach((it, c) => { colW[c] = Math.max(colW[c] ?? 0, size(it).w) }))
  let y = 4
  for (const line of lines) {
    if (line.some(it => it.addr != null && !Array.isArray(it.addr))) y += PLATE
    const h = Math.max(...line.map(it => size(it).h))
    line.forEach((it, c) => place(it, 4 + sum(colW.slice(0, c)) + LINK * c, y + (h - size(it).h) / 2))
    y += h + 12
  }
  const arrows = links.filter(l => ports[l.to]).map(({ to, x, y: y1 }) => {
    const { x: x2, y: y2 } = ports[to]
    return { d: `M${x} ${y1}H${x2 - LINK / 2}V${y2}H${x2 - 16}`, head: `M${x2 - 18} ${y2 - 10}L${x2 - 1} ${y2}L${x2 - 18} ${y2 + 10}Z` }
  })
  return { cells, frames, texts, tags, arrows, width: sum(colW) + LINK * (colW.length - 1) + 8, height: y - 8 }
})

// 쪽 내용의 높이 336px 에서 코드 창(머리와 여백 58px, 아래 틈 18px)을 뺀 만큼 쓴다
const scale = computed(() => {
  const code = fm.code && String(lastWith<{ code?: string }>(fm.steps, click.value, 'code')?.code ?? fm.code).trimEnd()
  const rows = code ? code.split('\n').length : 0
  const room = code ? 336 - 76 - rows * Math.min(40, Math.floor((fm.room ?? 300) / rows)) : 310
  return Math.min(code ? 1.25 : 1.6, 980 / map.value.width, room / map.value.height)
})
const note = (c: { x: number; y: number; w: number }) => `M${c.x + 2} ${c.y + 2}H${c.x + c.w - 18}L${c.x + c.w - 2} ${c.y + 18}V${c.y + CELL - 2}H${c.x + 2}Z`
</script>

<template>
  <svg class="record" :viewBox="`0 0 ${map.width} ${map.height}`" :width="map.width * scale" :height="map.height * scale">
    <rect v-for="f in map.frames" :key="JSON.stringify(f)" class="frame" :class="f.cls" :x="f.x + 2" :y="f.y + 2" :width="f.w - 4" :height="f.h - 4" rx="14" />
    <g v-for="c in map.cells" :key="JSON.stringify(c)" class="rec-cell" :class="c.cls">
      <template v-if="c.note"><path class="body" :d="note(c)" /><path class="fold" :d="`M${c.x + c.w - 18} ${c.y + 2}V${c.y + 18}H${c.x + c.w - 2}`" /></template>
      <rect v-else class="body" :x="c.x + 2" :y="c.y + 2" :width="c.w - 4" :height="CELL - 4" :rx="c.round ? 25 : 8" />
      <text class="val" :x="c.x + c.w / 2" :y="c.y + CELL / 2 + 1">{{ c.v }}</text>
    </g>
    <g v-for="t in map.tags" :key="JSON.stringify(t)"><rect class="plate" :x="t.x + 2" :y="t.y" :width="t.w - 2" height="21" rx="6" /><text class="no" :x="t.x + 1 + t.w / 2" :y="t.y + 11">{{ t.v }}</text></g>
    <text v-for="(t, i) in map.texts" :key="`t${i}`" :class="t.name ? 'name' : 'head-text'" :x="t.x" :y="t.y">{{ t.name ?? t.head }}<tspan v-if="t.type" class="kind" dx="8">{{ t.type }}</tspan></text>
    <g v-for="a in map.arrows" :key="a.d" class="link"><path :d="a.d" /><path class="tip" :d="a.head" /></g>
  </svg>
</template>

<style>
.record { display: block; flex: none; max-width: 100%; }
.kit-main .ct + .record { margin-top: 18px; }
.record .frame { fill: rgba(255, 255, 255, 0.07); stroke: #7d88ad; stroke-width: 3; }
.record .rec-cell { --c: #7fd6ff; }
.record .rec-cell.real { --c: #7df0b8; }
.record .rec-cell.char { --c: var(--sun); }
.record .rec-cell.str { --c: #ffa9cb; }
.record .rec-cell.addr { --c: #c9bcff; }
.record .rec-cell.empty { --c: #e9e8e3; }
.record .rec-cell.red { --c: #ff9aa8; }
.record .body { fill: var(--c); stroke: var(--ink); stroke-width: 3; }
.record .frame.hot, .record .hot .body { stroke: #ff9f43; stroke-width: 6; }
.record .frame.red { stroke: #ff5c72; }
.record .gone { opacity: 0.42; stroke-dasharray: 7 6; }
.record .fold { fill: #8f7bea; stroke: var(--ink); stroke-width: 2; }
.record .plate { fill: #8f7bea; }
.record text { font: 700 24px var(--code); }
.record :is(.val, .no) { text-anchor: middle; dominant-baseline: central; }
.record .val { fill: var(--ink); }
.record .empty .val { fill: #8a8ea8; }
.record .no { fill: #fff; font-size: 16px; }
.record .name { fill: #f2f4ff; font-size: 19px; }
.record .head-text { fill: #a7aec4; font-size: 17px; }
.record .kind { fill: #a7aec4; font-size: 16px; font-weight: 500; }
.record .link path { fill: none; stroke: #ab98ff; stroke-width: 5; stroke-linejoin: round; }
.record .link .tip { fill: #ab98ff; stroke: none; }
.kit.moved .record :is(.rec-cell, .frame, .link) { animation: lecture-rise var(--beat) var(--ease) backwards; }
</style>
