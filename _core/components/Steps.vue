<script setup lang="ts">
// 번호 목록 컴포넌트. 슬롯에 <li> 를 나열한다. Timeline 은 이 컴포넌트의 짧은 이름이다(hossam 은 Flow 도 가로 흐름도의 짧은 이름, onair 의 Flow 는 좌표로 놓는 흐름도 NodeFlow).
//   type:  list(기본) 번호 상자 세로 목록 | flow 가로 흐름도(번호 상자 + 꺾쇠 화살표, <li> 첫 <b> 가 상자 제목) | timeline 선 위의 점(기본 네모, html.st-round 는 동그라미)(<li> 첫 <b> 가 시점, <li class="now"> 는 지금 여기)
//   color: py | ai | ok | pastel(항목마다 파스텔 여섯 색을 돌아가며).  <li class="ai"> 처럼 항목에 색 이름을 주면 그 항목만 바뀐다(py · ai · ok · yellow · danger · pastel-1 ~ 6).
//   vertical: timeline 을 세로(왼쪽 선)로.  center: timeline 의 점과 글을 칸 가운데에(가운데 정렬 슬라이드 · 표지).  start: 첫 번호(기본 1, list · flow)
// lab 테마(html.st-tint)는 옅은 색 면 모양(맨 아래 규칙, 색 이름 vi 도 씀).
const props = withDefaults(defineProps<{ type?: 'list' | 'flow' | 'timeline'; color?: string; vertical?: boolean; center?: boolean; start?: number | string }>(), { type: 'list', color: 'py', vertical: false, center: false })
const cls = { list: 'steps', flow: 'flow', timeline: 'timeline' }[props.type] ?? 'steps'
const style = props.start !== undefined ? { counterReset: `step ${Number(props.start) - 1}` } : undefined
</script>

<template>
  <ol :class="[cls, color, { vertical, center }]" :style="style"><slot /></ol>
</template>

<style scoped>
:where(html:not(.st-tint)) .py { --c: var(--py); }
:where(html:not(.st-tint)) .ai { --c: var(--ai); }
:where(html:not(.st-tint)) .ok { --c: var(--ok); }
/* pastel: 항목마다 여섯 색을 돌아가며. :where() 로 우선순위를 낮춰 아래 항목별 색(<li class="ok">)이 이기게 한다 */
:where(html:not(.st-tint)) .pastel :deep(:where(li:nth-child(6n+1))) { --c: var(--pastel-1); }
:where(html:not(.st-tint)) .pastel :deep(:where(li:nth-child(6n+2))) { --c: var(--pastel-2); }
:where(html:not(.st-tint)) .pastel :deep(:where(li:nth-child(6n+3))) { --c: var(--pastel-3); }
:where(html:not(.st-tint)) .pastel :deep(:where(li:nth-child(6n+4))) { --c: var(--pastel-4); }
:where(html:not(.st-tint)) .pastel :deep(:where(li:nth-child(6n+5))) { --c: var(--pastel-5); }
:where(html:not(.st-tint)) .pastel :deep(:where(li:nth-child(6n+6))) { --c: var(--pastel-6); }
/* 항목별 색: <li class="ai"> 처럼 준다 */
:where(html:not(.st-tint)) ol :deep(li.py) { --c: var(--py); }
:where(html:not(.st-tint)) ol :deep(li.ai) { --c: var(--ai); }
:where(html:not(.st-tint)) ol :deep(li.ok) { --c: var(--ok); }
:where(html:not(.st-tint)) ol :deep(li.yellow) { --c: var(--yellow); }
:where(html:not(.st-tint)) ol :deep(li.danger) { --c: var(--danger); }
:where(html:not(.st-tint)) ol :deep(li.pastel-1) { --c: var(--pastel-1); }
:where(html:not(.st-tint)) ol :deep(li.pastel-2) { --c: var(--pastel-2); }
:where(html:not(.st-tint)) ol :deep(li.pastel-3) { --c: var(--pastel-3); }
:where(html:not(.st-tint)) ol :deep(li.pastel-4) { --c: var(--pastel-4); }
:where(html:not(.st-tint)) ol :deep(li.pastel-5) { --c: var(--pastel-5); }
:where(html:not(.st-tint)) ol :deep(li.pastel-6) { --c: var(--pastel-6); }

/* 번호 글자는 칸의 색(--c)이 어두우면 흰색, 밝으면 검정(계산은 _core/styles/on-accent.css 와 같음) */
/* list: 번호 상자 세로 목록 */
:where(html:not(.st-tint)) .steps { list-style: none; padding: 0; margin: 0.4rem 0; counter-reset: step; }
:where(html:not(.st-tint)) .steps :deep(li) { counter-increment: step; position: relative; padding-left: 2.6rem; margin: 0.5rem 0; min-height: 2.1rem; font-size: 1rem; }
:where(html:not(.st-tint)) .steps :deep(li)::before { content: counter(step); position: absolute; left: 0; top: 0; width: 2.1rem; height: 2.1rem; color: lab(from var(--c) calc((49.5 - l) * 1e5) 0 0); font-weight: 800; display: grid; place-items: center; font-size: 1rem; background: var(--c); }

/* flow: 가로 흐름도. 번호 상자가 나란히 놓이고 사이에 꺾쇠 화살표가 붙는다 */
:where(html:not(.st-tint)) .flow { --flow-gap: 2.4rem; list-style: none; margin: 0.4rem 0; padding: 0; display: flex; flex-wrap: wrap; align-items: stretch; row-gap: 1.2rem; counter-reset: step; }
:where(html:not(.st-tint)) .flow :deep(li) {
  counter-increment: step; position: relative; flex: 1 1 0; min-width: 0;
  display: flex; flex-direction: column; align-items: center; gap: 0.25rem; text-align: center;
  padding: 1rem 0.9rem 1.1rem; font-size: 0.95rem; line-height: 1.4;
  background: var(--card); color: var(--fg); border: 1px solid var(--line); border-top: 4px solid var(--c);
}
:where(html:not(.st-tint)) .flow :deep(li:not(:last-child)) { margin-right: var(--flow-gap); }
:where(html:not(.st-tint)) .flow :deep(li)::before { content: counter(step); width: 1.9rem; height: 1.9rem; display: grid; place-items: center; font-size: 0.9rem; font-weight: 800; color: lab(from var(--c) calc((49.5 - l) * 1e5) 0 0); background: var(--c); margin-bottom: 0.3rem; }
/* 상자 사이 꺾쇠 화살표 (줄이 바뀌면 그 줄 마지막 상자에도 붙는다) */
:where(html:not(.st-tint)) .flow :deep(li:not(:last-child))::after { content: ''; position: absolute; top: 50%; right: calc(var(--flow-gap) * -0.5); width: 0.75rem; height: 0.75rem; border-top: 3px solid var(--c); border-right: 3px solid var(--c); transform: translate(50%, -50%) rotate(45deg); opacity: 0.8; }
:where(html:not(.st-tint)) .flow :deep(li > b) { display: block; font-size: 1.1rem; font-weight: 800; color: var(--heading); }
:where(html:not(.st-tint)) .flow :deep(li > img) { max-height: 6rem; }

/* timeline: 선 위의 점. 점은 바탕색으로 속을 비우고 테두리만 칠한다 */
:where(html:not(.st-tint)) .timeline { --dot: 1.2rem; list-style: none; margin: 0.6rem 0; padding: 0; display: flex; }
:where(html:not(.st-tint)) .timeline :deep(li) { position: relative; flex: 1 1 0; min-width: 0; margin: 0; padding: calc(var(--dot) + 0.8rem) 1rem 0 0; font-size: 0.95rem; line-height: 1.45; color: var(--text); }
:where(html:not(.st-tint)) .timeline :deep(li)::before { content: ''; position: absolute; top: 0; left: 0; z-index: 1; box-sizing: border-box; width: var(--dot); height: var(--dot); background: var(--bg); border: 3px solid var(--c); }
/* 선: 이 점의 가운데에서 다음 점의 가운데까지. 마지막 점 뒤로는 끝까지 옅어지며 이어진다(끝이 비어 보이지 않게). center 는 대칭이라 꼬리를 그리지 않는다 */
:where(html:not(.st-tint)) .timeline :deep(li:not(:last-child))::after { content: ''; position: absolute; top: calc(var(--dot) / 2 - 1.5px); left: calc(var(--dot) / 2); width: 100%; height: 3px; background: var(--c); opacity: 0.4; }
:where(html:not(.st-tint)) .timeline:not(.center) :deep(li:last-child)::after { content: ''; position: absolute; top: calc(var(--dot) / 2 - 1.5px); left: calc(var(--dot) / 2); right: 0; height: 3px; background: linear-gradient(90deg, var(--c), transparent); opacity: 0.4; }
:where(html:not(.st-tint)) .timeline :deep(li.now)::before { background: var(--c); box-shadow: 0 0 0 5px color-mix(in srgb, var(--c) 28%, transparent); }
:where(html:not(.st-tint)) .timeline :deep(li > b:first-child) { display: block; margin-bottom: 0.2rem; font-size: 1.05rem; font-weight: 800; color: var(--c); }
:where(html:not(.st-tint)) .timeline :deep(li.now > b:first-child) { color: var(--heading); }
/* center: 점을 칸 가운데에, 글은 가운데 정렬. 선은 이 점의 가운데에서 다음 점의 가운데까지 → 양 끝이 대칭이 된다 */
:where(html:not(.st-tint)) .timeline.center :deep(li) { text-align: center; padding-right: 0.5rem; padding-left: 0.5rem; }
:where(html:not(.st-tint)) .timeline.center :deep(li)::before { left: calc(50% - var(--dot) / 2); }
:where(html:not(.st-tint)) .timeline.center :deep(li:not(:last-child))::after { left: 50%; }
:where(html:not(.st-tint)) .timeline.vertical { flex-direction: column; }
:where(html:not(.st-tint)) .timeline.vertical :deep(li) { padding: 0 0 1rem calc(var(--dot) + 0.9rem); }
:where(html:not(.st-tint)) .timeline.vertical :deep(li)::before { top: 0.18rem; }   /* 점을 첫 줄(시점) 글자 가운데에 맞춘다 */
:where(html:not(.st-tint)) .timeline.vertical :deep(li:not(:last-child))::after { top: calc(var(--dot) / 2); left: calc(var(--dot) / 2 - 1.5px); width: 3px; height: 100%; }
:where(html:not(.st-tint)) .timeline.vertical:not(.center) :deep(li:last-child)::after { top: calc(var(--dot) / 2); left: calc(var(--dot) / 2 - 1.5px); right: auto; width: 3px; height: calc(100% - var(--dot) / 2); background: linear-gradient(180deg, var(--c), transparent); }

/* 둥근 모양(html.st-round): 번호 상자 · 점을 둥글게, flow 상자 윗선은 모서리를 따라 휘도록 안쪽 그림자로, 번호 글자는 --cx-ink */
:where(html.st-round) .steps :deep(li)::before { border-radius: 8px; color: var(--cx-ink); }
:where(html.st-round) .flow :deep(li) { padding-top: calc(1rem + 3px); border-top: 1px solid var(--line); border-radius: var(--r-box); box-shadow: inset 0 4px 0 var(--c); }
:where(html.st-round) .flow :deep(li)::before { border-radius: 50%; color: var(--cx-ink); }
:where(html.st-round) .timeline :deep(li)::before { border-radius: 50%; }
</style>

<style>
/* lab 모양(html.st-tint): 옅은 색 면 상자. 위 scoped 규칙은 이 모양에서 빠진다 */
/* 공통: 색 */
html.st-tint :is(.steps, .flow, .timeline) { --c: var(--py); list-style: none; padding: 0; margin: 0; counter-reset: step; }
html.st-tint :is(.steps, .flow, .timeline).vi { --c: var(--vi); }
html.st-tint :is(.steps, .flow, .timeline).ai { --c: var(--ai); }
html.st-tint :is(.steps, .flow, .timeline).ok { --c: var(--ok); }
html.st-tint :is(.steps, .flow, .timeline).pastel > li:nth-child(6n + 1) { --c: var(--pastel-5); }
html.st-tint :is(.steps, .flow, .timeline).pastel > li:nth-child(6n + 2) { --c: var(--pastel-6); }
html.st-tint :is(.steps, .flow, .timeline).pastel > li:nth-child(6n + 3) { --c: var(--pastel-1); }
html.st-tint :is(.steps, .flow, .timeline).pastel > li:nth-child(6n + 4) { --c: var(--pastel-2); }
html.st-tint :is(.steps, .flow, .timeline).pastel > li:nth-child(6n + 5) { --c: var(--pastel-4); }
html.st-tint :is(.steps, .flow, .timeline).pastel > li:nth-child(6n + 6) { --c: var(--pastel-3); }
html.st-tint :is(.steps, .flow, .timeline) > li.py { --c: var(--py); }
html.st-tint :is(.steps, .flow, .timeline) > li.ai { --c: var(--ai); }
html.st-tint :is(.steps, .flow, .timeline) > li.ok { --c: var(--ok); }
html.st-tint :is(.steps, .flow, .timeline) > li.danger { --c: var(--danger); }

/* 세로 번호 목록: 번호 상자와 그 사이를 잇는 가는 선 */
html.st-tint .slidev-layout .steps > li {
  position: relative;
  counter-increment: step;
  padding: 0.1rem 0 0.75rem 2.6rem;
  margin: 0;
  font-size: 1rem;
  line-height: 1.5;
}
html.st-tint .slidev-layout .steps > li::before {
  content: counter(step);
  position: absolute;
  left: 0;
  top: 0;
  width: 1.75rem;
  height: 1.75rem;
  display: grid;
  place-items: center;
  font-size: 0.82rem;
  font-weight: 750;
  color: var(--c);
  background: color-mix(in srgb, var(--c) 15%, transparent);
  border: 1px solid color-mix(in srgb, var(--c) 35%, transparent);
  border-radius: 0;
}
html.st-tint .slidev-layout .steps > li:not(:last-child)::after {
  content: "";
  position: absolute;
  left: calc(0.875rem - 0.5px);
  top: 1.95rem;
  bottom: 0.1rem;
  width: 1px;
  background: var(--line-2);
}
html.st-tint .slidev-layout .steps > li:last-child { padding-bottom: 0; }

/* 가로 흐름도: 직각 상자가 화살표로 이어진다 */
html.st-tint .slidev-layout .flow {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  gap: 1.5rem;
}
html.st-tint .slidev-layout .flow > li {
  position: relative;
  counter-increment: step;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  margin: 0;
  padding: 0.85rem 0.9rem 0.9rem;
  background: var(--card);
  border: 1px solid var(--line);
  border-top: 3px solid var(--c);
  border-radius: var(--r);
  box-shadow: var(--sh);
  line-height: 1.35;
}
html.st-tint .slidev-layout .flow > li:not(:last-child)::after {
  content: "";
  position: absolute;
  right: -1.05rem;
  top: 50%;
  width: 0.5rem;
  height: 0.5rem;
  border-top: 2px solid var(--muted);
  border-right: 2px solid var(--muted);
  transform: translateY(-50%) rotate(45deg);
}
html.st-tint .slidev-layout .flow > li > .slidev-icon { font-size: 1.35rem; color: var(--c); }
html.st-tint .slidev-layout .flow > li > b { font-size: 0.98rem; font-weight: 750; color: var(--heading); }
html.st-tint .slidev-layout .flow > li > span { font-size: 0.8rem; color: var(--fg-2); }

/* 타임라인: 선 위의 점. <li class="now"> 는 지금 여기 */
html.st-tint .slidev-layout .timeline {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  gap: 1rem;
  position: relative;
  padding-top: 1.3rem;
}
html.st-tint .slidev-layout .timeline::before {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 0.35rem;
  height: 2px;
  border-radius: 0;
  background: var(--line-2);
}
html.st-tint .slidev-layout .timeline > li { position: relative; margin: 0; font-size: 0.92rem; color: var(--fg-2); line-height: 1.45; }
html.st-tint .slidev-layout .timeline > li::before {
  content: "";
  position: absolute;
  left: 0;
  top: -1.3rem;
  width: 0.8rem;
  height: 0.8rem;
  border-radius: 0;
  background: var(--bg);
  border: 2px solid var(--c);
}
html.st-tint .slidev-layout .timeline > li.now::before { background: var(--c); box-shadow: 0 0 0 5px color-mix(in srgb, var(--c) 22%, transparent); }
html.st-tint .slidev-layout .timeline > li > b { display: block; font-size: 0.82rem; font-weight: 750; color: var(--c); margin-bottom: 0.15rem; }
html.st-tint .slidev-layout .timeline > li.now { color: var(--text); }
html.st-tint .slidev-layout .timeline.vertical { grid-auto-flow: row; padding: 0 0 0 1.6rem; gap: 0.8rem; }
html.st-tint .slidev-layout .timeline.vertical::before { left: 0.35rem; right: auto; top: 0.3rem; bottom: 0.3rem; width: 2px; height: auto; }
html.st-tint .slidev-layout .timeline.vertical > li::before { left: -1.6rem; top: 0.3rem; }
</style>
