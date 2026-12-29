<!-- 메모리 그림. 번호표가 붙은 사물함 칸으로 값과 주소를 나눠 보여 준다. 쪽 본문에 <Memory /> 로 놓고 내용은 steps 에 적는다.
  보라색은 모두 주소: 칸 위의 번호표, 귀퉁이가 접힌 쪽지(포인터에 담긴 값), 화살표. 나머지 색은 값의 종류
  크기는 저절로 맞춘다. 코드 창이 있으면 남은 높이에, 없으면 쪽을 채우도록 키운다
  steps[].mem: [[칸 묶음, 칸 묶음], …]   줄마다 묶음의 배열, null 은 빈자리. 다시 적을 때까지 이어진다
    { id: a, name: arr, type: int, v: [10, 20], addr: [1000, 1004], hot: [1] }   v 와 addr 는 하나만 적어도 된다
    v: 칸에 든 값, null 은 아직 값이 없는 칸(?) · addr: 번호표, null 은 번호표 없음 · split: 한 칸 안에 그을 바이트 수
    kind: int(기본) · real · char · str · addr(쪽지) · to: 화살표가 가리키는 묶음, 'a' 또는 두 번째 칸이면 'a.1' · bad: 끊긴 화살표
    hot: 강조할 칸 번호 배열 또는 true · tone: red(문제) · gone: 돌려준 칸(흐린 점선) -->
<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { lastWith, useStep } from '../step'

type One = string | number | null
type Block = { id?: string; name?: string; type?: string; v?: One | One[]; addr?: One | One[]; kind?: string; to?: string; bad?: boolean; hot?: boolean | number[]; tone?: string; gone?: boolean; split?: number }
const { $frontmatter: fm } = useSlideContext()
const click = useStep()
const PLATE = 25, CELL = 56, NAME = 30, GAP = 66, LANE = 14

const list = (x: One | One[] | undefined) => (Array.isArray(x) ? x : [x ?? null])
const wide = (s: One, size: number) => [...String(s ?? '')].reduce((w, c) => w + size * (c > '\u1100' ? 1 : 0.6), 0)

const map = computed(() => {
  const rows = lastWith<{ mem?: (Block | null)[][] }>(fm.steps, click.value, 'mem')?.mem ?? []
  const colW: number[] = []
  const sized = rows.map(row => row.map((b, c) => {
    if (!b) return null
    const v = list(b.v), addr = list(b.addr)
    const min = b.kind === 'char' ? 48 : 76
    let w = Math.max(min, ...v.map(x => wide(x, 24) + 26), ...(addr.length > 1 && !b.split ? addr.map(x => wide(x, 16) + 16) : [0]))
    if (b.split) w = Math.max(w, b.split * 78)
    const total = Math.max(w * v.length, wide(b.name ?? '', 19) + wide(b.type ?? '', 16) + (b.type ? 10 : 0), wide(addr[0], 16) + 16)
    if (v.length === 1) w = total
    colW[c] = Math.max(colW[c] ?? 0, total)
    return { ...b, v, addr, w }
  }))
  const colX = colW.map((_, c) => 4 + colW.slice(0, c).reduce((s, w) => s + w + GAP, 0))

  // 칸 위를 돌아가는 화살표가 지날 길을 줄 위에 비워 둔다
  const find = (id: string) => {
    for (let r = 0; r < sized.length; r++) for (let c = 0; c < sized[r].length; c++) if (sized[r][c]?.id === id) return { r, c }
  }
  const links = sized.flatMap((row, r) => row.flatMap((b, c) => {
    if (!b?.to) return []
    const [id, i = '0'] = b.to.split('.')
    const at = find(id)
    return at ? [{ r, c, at, i: Number(i), bad: b.bad, over: Number(i) > 0 || at.c <= c }] : []
  }))
  const lanes = sized.map((_, r) => links.filter(l => l.over && l.at.r === r).length)
  let y = 4
  const rowY = sized.map((_, r) => { const top = y + (lanes[r] ? lanes[r] * LANE + 10 : 0); y = top + PLATE + CELL + NAME + 8; return top })

  const cells = sized.flatMap((row, r) => row.flatMap((b, c) => !b ? [] : b.v.map((v, i) => ({
    key: `${r}.${c}.${i}|${v}|${b.kind}|${b.tone}|${b.gone}|${b.hot}|${b.addr[i] ?? ''}`,
    x: colX[c] + i * b.w, y: rowY[r] + PLATE, w: b.w, v, addr: b.split ? null : b.addr[i] ?? null, kind: b.kind ?? 'int',
    split: b.split, plates: b.split ? b.addr : [],
    cls: [v === null ? 'empty' : b.kind ?? 'int', b.tone, { gone: b.gone, hot: b.hot === true || (Array.isArray(b.hot) && b.hot.includes(i)) }],
  }))))
  const names = sized.flatMap((row, r) => row.flatMap((b, c) => b?.name ? [{ x: colX[c] + 2, y: rowY[r] + PLATE + CELL + 21, name: b.name, type: b.type }] : []))
  const used: number[] = []
  const arrows = links.map(l => {
    const from = sized[l.r][l.c]!, to = sized[l.at.r][l.at.c]!
    const x1 = colX[l.c] + from.w * from.v.length - 6, y1 = rowY[l.r] + PLATE + CELL / 2
    const x2 = colX[l.at.c], y2 = rowY[l.at.r] + PLATE + CELL / 2
    if (!l.over) return { bad: l.bad, head: `M${x2 - 18} ${y2 - 10}L${x2 - 1} ${y2}L${x2 - 18} ${y2 + 10}Z`, d: `M${x1} ${y1}H${x2 - GAP / 2}V${y2}H${x2 - 16}` }
    const lane = used[l.at.r] = (used[l.at.r] ?? 0) + 1
    const top = rowY[l.at.r] - 4 - lane * LANE
    const x3 = x2 + (l.i + 0.5) * to.w, tip = rowY[l.at.r] + 1
    return { bad: l.bad, head: `M${x3 - 9} ${tip - 14}H${x3 + 9}L${x3} ${tip}Z`, d: `M${x1} ${y1}H${x1 + 22 + lane * 7}V${top}H${x3}V${tip - 13}` }
  })
  const width = colX.reduce((m, x, c) => Math.max(m, x + colW[c]), 0) + 4
  return { cells, names, arrows, width, height: y - 4 }
})
// 쪽 내용의 높이 336px 에서 코드 창(머리와 여백 58px, 아래 틈 18px)을 뺀 만큼 쓴다
const scale = computed(() => {
  const code = fm.code && String(lastWith<{ code?: string }>(fm.steps, click.value, 'code')?.code ?? fm.code).trimEnd()
  const rows = code ? code.split('\n').length : 0
  const room = code ? 336 - 76 - rows * Math.min(40, Math.floor((fm.room ?? 300) / rows)) : 300
  return Math.min(code ? 1.25 : 1.9, 980 / map.value.width, room / map.value.height)
})

const note = (c: { x: number; y: number; w: number }) => `M${c.x + 2} ${c.y + 2}H${c.x + c.w - 18}L${c.x + c.w - 2} ${c.y + 18}V${c.y + CELL - 2}H${c.x + 2}Z`
</script>

<template>
  <svg class="memory" :viewBox="`0 0 ${map.width} ${map.height}`" :width="map.width * scale" :height="map.height * scale">
    <g v-for="c in map.cells" :key="c.key" class="mem-cell" :class="c.cls">
      <path v-if="c.kind === 'addr' && c.v !== null" class="body" :d="note(c)" />
      <rect v-else class="body" :x="c.x + 2" :y="c.y + 2" :width="c.w - 4" :height="CELL - 4" :rx="c.kind === 'real' || c.kind === 'char' ? 26 : 8" />
      <path v-if="c.kind === 'addr' && c.v !== null" class="fold" :d="`M${c.x + c.w - 18} ${c.y + 2}V${c.y + 18}H${c.x + c.w - 2}`" />
      <template v-if="c.split">
        <line v-for="n in c.split - 1" :key="n" class="cut" :x1="c.x + (c.w / c.split) * n" :x2="c.x + (c.w / c.split) * n" :y1="c.y + 4" :y2="c.y + CELL - 4" />
        <template v-for="(p, n) in c.plates" :key="`p${n}`"><rect class="plate" :x="c.x + (c.w / c.split) * n + 3" :y="c.y - 23" :width="c.w / c.split - 6" height="21" rx="6" /><text class="no" :x="c.x + (c.w / c.split) * (n + 0.5)" :y="c.y - 12">{{ p }}</text></template>
      </template>
      <template v-if="c.addr !== null">
        <rect class="plate" :x="c.x + 2" :y="c.y - 23" :width="wide(c.addr, 16) + 12" height="21" rx="6" />
        <text class="no" :x="c.x + 8 + wide(c.addr, 16) / 2" :y="c.y - 12">{{ c.addr }}</text>
      </template>
      <text class="val" :x="c.x + c.w / 2" :y="c.y + CELL / 2 + 1">{{ c.v ?? '?' }}</text>
    </g>
    <text v-for="n in map.names" :key="`${n.name}${n.x}${n.y}`" class="name" :x="n.x" :y="n.y">{{ n.name }}<tspan v-if="n.type" class="kind" dx="8">{{ n.type }}</tspan></text>
    <g v-for="a in map.arrows" :key="a.d" class="link" :class="{ bad: a.bad }"><path :d="a.d" /><path class="head" :d="a.head" /></g>
  </svg>
</template>

<style>
.memory { display: block; flex: none; max-width: 100%; }
.kit-main .ct + .memory { margin-top: 18px; }
.memory .mem-cell { --c: #7fd6ff; }
.memory .mem-cell.real { --c: #7df0b8; }
.memory .mem-cell.char { --c: var(--sun); }
.memory .mem-cell.str { --c: #ffa9cb; }
.memory .mem-cell.addr { --c: #c9bcff; }
.memory .mem-cell.empty { --c: #e9e8e3; }
.memory .mem-cell.red { --c: #ff9aa8; }
.memory .body { fill: var(--c); stroke: var(--ink); stroke-width: 3; }
.memory .hot .body { stroke: #ff9f43; stroke-width: 6; }
.memory .gone { opacity: 0.42; }
.memory .gone .body { stroke: #fff; stroke-dasharray: 7 6; }
.memory .fold { fill: #8f7bea; stroke: var(--ink); stroke-width: 2; }
.memory .cut { stroke: var(--ink); stroke-width: 2; stroke-dasharray: 5 5; opacity: 0.5; }
.memory .plate { fill: #8f7bea; }
.memory text { font: 700 24px var(--code); dominant-baseline: central; }
.memory .val { fill: var(--ink); text-anchor: middle; }
.memory .empty .val { fill: #8a8ea8; }
.memory .no { fill: #fff; font-size: 16px; text-anchor: middle; }
.memory .name { fill: #f2f4ff; font-size: 19px; dominant-baseline: auto; }
.memory .kind { fill: #a7aec4; font-size: 16px; font-weight: 500; }
.memory .link { --c: #ab98ff; }
.memory .link.bad { --c: #ff5c72; }
.memory .link path { fill: none; stroke: var(--c); stroke-width: 5; stroke-linejoin: round; }
.memory .link.bad path { stroke-dasharray: 9 8; }
.memory .link .head { fill: var(--c); stroke: none; }
.kit.moved .memory :is(.mem-cell, .link) { animation: lecture-rise var(--beat) var(--ease) backwards; }
</style>
