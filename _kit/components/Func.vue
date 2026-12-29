<!-- 함수 기계. 왼쪽 깔때기로 값이 들어가고, 안에서 일을 하고, 오른쪽 출구로 결과가 나온다. 함수를 다루는 강에서 쓰고, 쪽 본문에 <Func /> 로 놓은 뒤 내용은 steps 에 적는다.
  값과 주소의 그림은 Memory.vue 와 같다. 하늘색 네모는 값, 보라색(번호표, 접힌 쪽지, 화살표)은 모두 주소
  steps[].func: { main: [칸], args: [칸], fn: { name: plus, params: [칸], run: 'a += 1', out: 11 } }   다시 적을 때까지 이어진다
    main: 왼쪽 main() 방에 놓인 변수 · args: 깔때기 앞에 놓인 값(main 과 함께 쓰지 않음)
    fn.params: 깔때기로 들어온 값이 담기는 칸. 빈 배열이면 깔때기가 없다 · fn.run: 하는 일(줄바꿈 가능) · fn.off: 아직 부르지 않은 기계
    fn.out: 출구로 나온 결과(값 또는 칸), null 은 아직 빈 출구, 빼면 출구가 없는 기계(void) · fn.back: 결과를 받는 main 변수의 이름
  칸: { name, type, v, addr, kind, hot, tone, gone }   v 가 null 이면 ?, 배열이면 이어진 칸
    heads: [name, price]   v 배열을 구조체로 그린다(Record.vue 처럼 멤버마다 이름을 붙이고 테두리로 묶음). kind 도 배열로 준다
    kind: int(기본) · real · char · str · addr(쪽지) · tone: red · green · gone: 사라진 칸
    params 의 from: x   main 의 x 에서 값을 복사해 온 점선 화살표 · to: x   main 의 x 를 가리키는 보라 화살표 -->
<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { lastWith, useStep } from '../step'

type One = string | number | null
type Cell = { name?: string; type?: string; v?: One | One[]; addr?: One; kind?: string | string[]; heads?: string[]; hot?: boolean; tone?: string; gone?: boolean; from?: string; to?: string }
type Fn = { name: string; params?: Cell[]; run?: string; off?: boolean; out?: One | Cell; back?: string }
type Scene = { main?: Cell[]; args?: Cell[]; fn: Fn }
const { $frontmatter: fm } = useSlideContext()
const click = useStep()
const PLATE = 25, CELL = 56, NAME = 28, GAP = 12, PAD = 20, RIM = 9, HEAD = 40, FUNNEL = 44, SPOUT = 34

const wide = (s: One | undefined, size: number) => [...String(s ?? '')].reduce((w, c) => w + size * (c > '\u1100' ? 1 : 0.6), 0)
const outCell = (fn: Fn): Cell | null => fn.out === undefined ? null : fn.out !== null && typeof fn.out === 'object' ? fn.out : { v: fn.out }

const tip = (x: number, y: number, dir: 1 | -1) => `M${x + 17 * dir} ${y - 10}L${x} ${y}L${x + 17 * dir} ${y + 10}Z`

function measure(c: Cell) {
  const parts = (Array.isArray(c.v) ? c.v : [c.v ?? null]).map((v, i) => ({ v, kind: (Array.isArray(c.kind) ? c.kind[i] : c.kind) ?? 'int', w: Math.max(56, wide(v, 24) + 26, wide(c.heads?.[i], 16) + 10) }))
  const label = Math.max(wide(c.name, 19) + (c.type ? 8 + wide(c.type, 16) : 0), wide(c.addr, 16) + 16)
  if (parts.length === 1) parts[0].w = Math.max(parts[0].w, 76, label)
  const rim = c.heads ? RIM : 0, body = c.heads ? CELL + RIM * 2 + 20 : CELL
  return { ...c, parts, rim, body, w: Math.max(label, parts.reduce((s, p) => s + p.w, rim * 2)), h: (c.addr !== undefined ? PLATE : 0) + body + (c.name ? NAME : 0) }
}
type Sized = ReturnType<typeof measure>
const tall = (list: Sized[]) => list.reduce((s, c) => s + c.h + GAP, -GAP)

// 단계가 바뀌어도 기계가 움직이지 않도록, 자리는 모든 단계에서 가장 큰 것에 맞춘다
const scenes = computed(() => (fm.steps ?? []).filter((s: { func?: Scene }) => s.func).map((s: { func: Scene }) => {
  const { fn } = s.func
  const [main, args, params] = [s.func.main, s.func.args, fn.params].map(l => (l ?? []).map(measure))
  const out = outCell(fn)
  return { func: s.func, main, args, params, out: out && measure(out), lines: fn.run?.split('\n') ?? [] }
}))
const box = computed(() => {
  const max = (f: (s: (typeof scenes.value)[number]) => number) => Math.max(0, ...scenes.value.map(f))
  const col = (key: 'main' | 'args' | 'params') => max(s => Math.max(0, ...s[key].map((c: Sized) => c.w)))
  const main = col('main'), args = col('args'), params = col('params'), run = max(s => Math.max(0, ...s.lines.map((l: string) => wide(l, 21))))
  const left = main ? main + PAD * 2 : args
  const inner = Math.max(params + run + (params && run ? 24 : 0), max(s => wide(s.func.fn.name, 24)) + 20, 130)
  const fnX = left + (main ? 104 : args ? 50 : 0) + (params ? FUNNEL : 0)
  const fnW = inner + PAD * 2
  const high = Math.max(max(s => tall(s.main)), max(s => tall(s.args)), max(s => tall(s.params)), max(s => s.lines.length * 30), 70)
  const out = max(s => s.out?.w ?? 0)
  const back = scenes.value.some(s => s.func.fn.back)
  return { main, left, params, fnX, fnW, outX: fnX + fnW + SPOUT + 26, high, h: HEAD + high + PAD * 2, w: fnX + fnW + (out ? SPOUT + 26 + out : 0) + 6, back }
})

const now = computed(() => {
  const func = lastWith<{ func?: Scene }>(fm.steps, click.value, 'func')?.func
  const s = scenes.value.find(x => x.func === func)
  if (!s) return null
  const b = box.value
  const stack = (list: Sized[], x: number) => {
    let y = HEAD + PAD + (b.high - tall(list)) / 2
    return list.map((c) => { const at = { ...c, x, y: y + (c.addr !== undefined ? PLATE : 0) }; y += c.h + GAP; return at })
  }
  const main = stack(s.main, PAD), params = stack(s.params, b.fnX + PAD), args = stack(s.args, 0)
  const out = s.out && s.func.fn.out !== null ? stack([s.out], b.outX) : []
  const mid = HEAD + PAD + b.high / 2
  const spot = (name?: string) => main.find(c => c.name === name)
  const links = params.flatMap((p) => {
    const m = spot(p.from ?? p.to)
    if (!m) return []
    const x1 = m.x + m.w, y1 = m.y + m.body / 2, x2 = p.x, y2 = p.y + p.body / 2, c = (x1 + x2) / 2
    if (p.to) return [{ kind: 'addr', d: `M${x2 + 2} ${y2}H${c}V${y1}H${x1 + 17}`, head: tip(x1 + 1, y1, 1), x: 0, y: 0 }]
    return [{ kind: 'copy', d: `M${x1 + 4} ${y1}H${c}V${y2}H${x2 - 16}`, head: tip(x2 - 1, y2, -1), x: b.left + 44, y: y2 }]
  })
  const m = spot(s.func.fn.back)
  if (m && out.length) {
    const o = out[0], x = o.x + o.w / 2, low = b.h + 16, y = m.y + m.body / 2
    links.push({ kind: 'back', d: `M${x} ${o.y + o.body + 4}V${low}H${b.left + 24}V${y}H${m.x + m.w + 17}`, head: tip(m.x + m.w + 1, y, 1), x: 0, y: 0 })
  }
  // 깔때기가 없는 단계에서는 칸 자리를 비우지 않고 글을 상자 한가운데에 둔다
  const runLeft = b.fnX + PAD + (params.length ? b.params + 24 : 0)
  return { fn: s.func.fn, main, params, args, out, links, mid, lines: s.lines, runX: (runLeft + b.fnX + b.fnW - PAD) / 2 }
})
const cells = computed(() => {
  if (!now.value) return []
  const { main, args, params, out } = now.value
  return Object.entries({ main, args, fn: params, out }).flatMap(([on, list]) => list.map(c => ({ ...c, on })))
})
const partX = (c: { x: number; rim: number; parts: { w: number }[] }, i: number) => c.x + c.rim + c.parts.slice(0, i).reduce((s, p) => s + p.w, 0)
const height = computed(() => box.value.h + (box.value.back ? 24 : 4))

// 쪽 내용의 높이 336px 에서 코드 창(머리와 여백 58px, 아래 틈 18px)을 뺀 만큼 쓴다
const scale = computed(() => {
  const code = fm.code && String(lastWith<{ code?: string }>(fm.steps, click.value, 'code')?.code ?? fm.code).trimEnd()
  const rows = code ? code.split('\n').length : 0
  const room = code ? 336 - 76 - rows * Math.min(40, Math.floor((fm.room ?? 300) / rows)) : 310
  return Math.min(code ? 1.25 : 1.6, 980 / box.value.w, room / height.value)
})
const note = (x: number, y: number, w: number) => `M${x + 2} ${y + 2}H${x + w - 18}L${x + w - 2} ${y + 18}V${y + CELL - 2}H${x + 2}Z`
</script>

<template>
  <svg v-if="now" class="func" :viewBox="`0 0 ${box.w} ${height}`" :width="box.w * scale" :height="height * scale">
    <g v-if="box.main">
      <rect class="room" x="2" :y="HEAD - 6" :width="box.left - 4" :height="box.h - HEAD + 4" rx="16" />
      <text class="room-name" :x="box.left / 2" y="17">main()</text>
    </g>
    <g class="machine-body" :class="{ off: now.fn.off }">
      <path v-if="now.params.length" class="metal" :d="`M${box.fnX + 4} ${now.mid - 26}L${box.fnX - FUNNEL} ${now.mid - 50}V${now.mid + 50}L${box.fnX + 4} ${now.mid + 26}Z`" />
      <path v-if="now.fn.out !== undefined" class="metal" :d="`M${box.fnX + box.fnW - 4} ${now.mid - 24}H${box.fnX + box.fnW + SPOUT}V${now.mid + 24}H${box.fnX + box.fnW - 4}Z`" />
      <rect class="shell" :x="box.fnX" :y="HEAD - 14" :width="box.fnW" :height="box.h - HEAD + 12" rx="22" />
      <rect class="sign" :x="box.fnX + box.fnW / 2 - wide(now.fn.name, 24) / 2 - 18" y="4" :width="wide(now.fn.name, 24) + 36" height="38" rx="12" />
      <text class="sign-name" :x="box.fnX + box.fnW / 2" y="24">{{ now.fn.name }}</text>
      <text v-if="now.lines.length" :key="now.fn.run" class="run" :y="now.mid - (now.lines.length - 1) * 15"><tspan v-for="(l, i) in now.lines" :key="i" :x="now.runX" :dy="i ? 30 : 0">{{ l }}</tspan></text>
    </g>
    <g v-for="(c, n) in cells" :key="`${n}|${JSON.stringify(c)}`" class="fcell" :class="[c.on, c.tone, { hot: c.hot, gone: c.gone }]">
      <rect v-if="c.heads" class="frame" :x="c.x + 2" :y="c.y + 2" :width="c.w - 4" :height="c.body - 4" rx="14" />
      <g v-for="(p, i) in c.parts" :key="i" :class="p.v === null ? 'empty' : p.kind">
        <path v-if="p.kind === 'addr' && p.v !== null" class="body" :d="note(partX(c, i), c.y + c.rim, p.w)" />
        <rect v-else class="body" :x="partX(c, i) + 2" :y="c.y + c.rim + 2" :width="p.w - 4" :height="CELL - 4" :rx="p.kind === 'real' || p.kind === 'char' ? 26 : 8" />
        <path v-if="p.kind === 'addr' && p.v !== null" class="fold" :d="`M${partX(c, i) + p.w - 18} ${c.y + c.rim + 2}V${c.y + c.rim + 18}H${partX(c, i) + p.w - 2}`" />
        <text class="val" :x="partX(c, i) + p.w / 2" :y="c.y + c.rim + CELL / 2 + 1">{{ p.v ?? '?' }}</text>
        <text v-if="c.heads" class="head-name" :x="partX(c, i) + p.w / 2" :y="c.y + c.rim + CELL + 11">{{ c.heads[i] }}</text>
      </g>
      <template v-if="c.addr !== undefined">
        <rect class="plate" :x="c.x + 2" :y="c.y - 23" :width="wide(c.addr, 16) + 12" height="21" rx="6" />
        <text class="no" :x="c.x + 8 + wide(c.addr, 16) / 2" :y="c.y - 12">{{ c.addr }}</text>
      </template>
      <text v-if="c.name" class="name" :x="c.x + 2" :y="c.y + c.body + 20">{{ c.name }}<tspan v-if="c.type" class="kind" dx="8">{{ c.type }}</tspan></text>
    </g>
    <g v-for="l in now.links" :key="l.kind + l.d" class="link" :class="l.kind">
      <path :d="l.d" /><path class="head" :d="l.head" />
      <template v-if="l.kind === 'copy'"><rect class="pill" :x="l.x - 30" :y="l.y - 15" width="60" height="30" rx="15" /><text class="pill-name" :x="l.x" :y="l.y + 1">사본</text></template>
    </g>
    <path v-if="now.args.length" class="feed" :d="`M${box.left + 8} ${now.mid - 11}L${box.left + 26} ${now.mid}L${box.left + 8} ${now.mid + 11}Z`" />
  </svg>
</template>

<style>
.func { display: block; flex: none; max-width: 100%; }
.kit-main .ct + .func { margin-top: 18px; }
.func text { font: 700 24px var(--code); dominant-baseline: central; }
.func .room { fill: rgba(255, 255, 255, 0.06); stroke: #8b93b3; stroke-width: 3; }
.func .room-name { fill: #f2f4ff; font-size: 22px; text-anchor: middle; }
.func .shell { fill: #fff1a8; stroke: var(--ink); stroke-width: 4; }
.func .metal { fill: #d9dbe8; stroke: var(--ink); stroke-width: 4; }
.func .sign { fill: var(--ink); stroke: #fff1a8; stroke-width: 3; }
.func .sign-name { fill: #fff; text-anchor: middle; }
.func .run { fill: var(--ink); font-size: 21px; text-anchor: middle; }
.func .off { opacity: 0.45; }
.func .fcell { --c: #7fd6ff; }
.func .real { --c: #7df0b8; }
.func .char { --c: var(--sun); }
.func .str { --c: #ffa9cb; }
.func .addr { --c: #c9bcff; }
.func .fcell .empty { --c: #e9e8e3; }
.func .fcell.red g { --c: #ff9aa8; }
.func .frame { fill: rgba(255, 255, 255, 0.07); stroke: #a7aec4; stroke-width: 3; }
.func .fn .frame { fill: rgba(255, 255, 255, 0.55); stroke: var(--ink); }
.func .hot .frame { stroke: #ff9f43; stroke-width: 6; }
.func .head-name { fill: #dfe4f7; font-size: 16px; font-weight: 500; text-anchor: middle; }
.func .fn .head-name { fill: var(--ink); }
.func .body { fill: var(--c); stroke: var(--ink); stroke-width: 3; }
.func .hot:not(:has(.frame)) .body { stroke: #ff9f43; stroke-width: 6; }
.func .gone { opacity: 0.42; }
.func .gone .body { stroke-dasharray: 7 6; }
.func .fold { fill: #8f7bea; stroke: var(--ink); stroke-width: 2; }
.func .plate { fill: #8f7bea; }
.func .val { fill: var(--ink); text-anchor: middle; }
.func .empty .val { fill: #8a8ea8; }
.func .no { fill: #fff; font-size: 16px; text-anchor: middle; }
.func .name { fill: #f2f4ff; font-size: 19px; dominant-baseline: auto; }
.func .kind { fill: #a7aec4; font-size: 16px; font-weight: 500; }
.func .fn .name { fill: var(--ink); }
.func .fn .kind { fill: #5b5f80; }
.func .link { --c: #7fd6ff; }
.func .link.addr { --c: #ab98ff; }
.func .link.back { --c: #35d28a; }
.func .link path { fill: none; stroke: var(--c); stroke-width: 5; stroke-linejoin: round; }
.func .link.copy path:first-child { stroke-dasharray: 9 8; }
.func .link .head { fill: var(--c); stroke: none; }
.func .pill { fill: var(--paper); stroke: var(--ink); stroke-width: 2; }
.func .pill-name { fill: var(--ink); font: 400 18px var(--round); text-anchor: middle; }
.func .feed { fill: #f2f4ff; }
.kit.moved .func :is(.fcell, .link, .run) { animation: lecture-rise var(--beat) var(--ease) backwards; }
</style>
