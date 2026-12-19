<!-- onair 테마에서 가져옴(hossam 색 · 직각 규칙으로 다듬음). 흐름도 · 조직도. 노드가 정한 단계에 나타나고, 선은 두 노드가 다 보이면 그어지며, 단계마다 켜지는(초록) 노드가 바뀐다.
  <OnairFlow :nodes="[
      { id: 'po', x: 120, y: 250, label: 'PO', sub: '무엇을 만들지' },
      { id: 'de', x: 330, y: 250, label: '디자이너', at: 1 },
      { id: 'fe', x: 560, y: 150, label: '프론트엔드', at: 2, icon: 'bot' },
    ]"
    :edges="[['po', 'de'], ['de', 'fe']]"
    :active="['po', 'de', 'fe']"
    :pops="[{ near: 'po', at: 0, until: 1, kind: 'doc', text: '기획서' }]" />
  nodes: 노드 목록. x · y 는 노드 가운데(보드 1000×500 기준 px)
    id · label · sub · at(나타나는 단계) · icon: user(기본) · bot · none · tag: 오른쪽 위 노란 딱지 · w · h: 크기(기본 170 × 72)
    ghost: true 면 나타나기 전에 점선 빈칸을 그려 둔다(자리 채우기 연출)
  edges: [시작 id, 끝 id, 모양, 나타나는 단계]. 모양 h(기본, 옆으로 굽은 선) · v(위에서 아래로 꺾인 선, 조직도) · line(곧은 선) · both(양쪽 화살표, 세로)
    나타나는 단계를 안 주면 두 노드가 모두 보일 때
  active: 단계별로 켤 노드 id. 글 하나에 쉼표로 여러 개('fe,be')
  pops: 노드 옆에 튀어나오는 작은 그림. { near: id, at, until, kind: doc · code · check · ui · text, text, dx, dy } -->
<script setup>
import { computed } from 'vue'
import { useStep } from '../step'
const props = defineProps({ nodes: { type: Array, default: () => [] }, edges: { type: Array, default: () => [] }, active: [String, Array], pops: { type: Array, default: () => [] }, width: { type: Number, default: 1000 }, height: { type: Number, default: 500 } })
const { step, pick, seen } = useStep()
const N = computed(() => Object.fromEntries(props.nodes.map(n => [n.id, { w: 170, h: 72, at: 0, icon: 'user', ...n }])))
const on = computed(() => new Set(String(pick(props.active) ?? '').split(',').map(s => s.trim()).filter(Boolean)))
function edgePath(a, b, kind) {
  if (kind === 'v') {
    const y1 = a.y + a.h / 2, y2 = b.y - b.h / 2, ym = (y1 + y2) / 2
    return `M${a.x} ${y1} V${ym} H${b.x} V${y2}`
  }
  if (kind === 'both') {
    const [t, u] = a.y < b.y ? [a, b] : [b, a]
    return `M${t.x} ${t.y + t.h / 2 + 4} V${u.y - u.h / 2 - 4}`
  }
  const dir = b.x >= a.x ? 1 : -1
  const x1 = a.x + dir * a.w / 2, x2 = b.x - dir * b.w / 2
  if (kind === 'line') return `M${x1} ${a.y} L${x2} ${b.y}`
  const mx = (x1 + x2) / 2
  return `M${x1} ${a.y} C${mx} ${a.y}, ${mx} ${b.y}, ${x2} ${b.y}`
}
const E = computed(() => props.edges.map(([f, t, kind = 'h', at], i) => {
  const a = N.value[f], b = N.value[t]
  if (!a || !b) return null
  const when = at ?? Math.max(a.at, b.at)
  return { i, d: edgePath(a, b, kind), on: step.value >= when, kind }
}).filter(Boolean))
const P = computed(() => props.pops.map((p, i) => {
  const n = N.value[p.near] ?? { x: 0, y: 0, w: 0, h: 0 }
  return { i, ...p, left: n.x + (p.dx ?? 10), top: n.y + n.h / 2 + (p.dy ?? 14), on: seen(p.at, p.until) }
}))
</script>
<template>
  <div class="oa-flow" :style="{ width: width + 'px', height: height + 'px' }">
    <svg class="flow-lines" :viewBox="`0 0 ${width} ${height}`" :width="width" :height="height">
      <defs>
        <marker id="flow-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" class="flow-arrow" /></marker>
      </defs>
      <path v-for="e in E" :key="e.i" :d="e.d" pathLength="1" class="flow-edge" :class="[e.kind, { on: e.on }]"
        :marker-start="e.kind === 'both' ? 'url(#flow-arrow)' : undefined" :marker-end="e.kind === 'both' ? 'url(#flow-arrow)' : undefined" />
    </svg>
    <template v-for="n in N" :key="n.id">
      <div v-if="n.ghost" class="flow-ghost" :style="{ left: n.x - n.w / 2 + 'px', top: n.y - n.h / 2 + 'px', width: n.w + 'px', height: n.h + 'px' }" />
      <div class="flow-node" :class="{ seen: step >= n.at, hi: on.has(n.id) }"
        :style="{ left: n.x - n.w / 2 + 'px', top: n.y - n.h / 2 + 'px', width: n.w + 'px', minHeight: n.h + 'px' }">
        <svg v-if="n.icon === 'bot'" class="flow-ico" viewBox="0 0 12 12" shape-rendering="crispEdges"><path fill="currentColor" d="M5 0h2v2H5zM1 2h10v8H1zM0 5h1v3H0zM11 5h1v3h-1z" /><path class="eye" d="M3 4h2v2H3zM7 4h2v2H7z" /></svg>
        <svg v-else-if="n.icon !== 'none'" class="flow-ico" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="7.5" r="4.5" /><path d="M3 22c0-5 4-8.5 9-8.5s9 3.5 9 8.5z" /></svg>
        <span class="flow-txt"><b>{{ n.label }}</b><small v-if="n.sub">{{ n.sub }}</small></span>
        <em v-if="n.tag" class="flow-tag">{{ n.tag }}</em>
      </div>
    </template>
    <div v-for="p in P" :key="'p' + p.i" class="flow-pop" :class="[p.kind ?? 'text', { on: p.on }]" :style="{ left: p.left + 'px', top: p.top + 'px' }">
      <template v-if="p.kind === 'doc'"><small>{{ p.text ?? '문서' }}</small><i /><i /><i class="s" /><span class="chips"><u class="r" /><u class="g" /></span></template>
      <template v-else-if="p.kind === 'code'"><i class="c1" /><i class="c2" /><i class="c3" /><i class="c1 s" /></template>
      <template v-else-if="p.kind === 'check'"><span v-for="k in 3" :key="k" class="ck" :class="{ done: k === 1 }"><u /><i /></span></template>
      <template v-else-if="p.kind === 'ui'"><span v-for="k in 3" :key="k" class="ph"><i /><i /><i /></span></template>
      <template v-else>{{ p.text }}</template>
    </div>
  </div>
</template>
