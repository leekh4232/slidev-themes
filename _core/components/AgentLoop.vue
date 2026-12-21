<!-- 에이전트의 반복 도식(직접 그린 SVG): 목표 → 계획 → 실행 → 확인 → 완성, 확인에서 부족하면 계획으로 돌아간다.
  상자 색은 테마 변수(--yellow · --py · --ok), 글자는 --cx-ink 라 밝은 · 어두운 화면 모두에서 읽힌다. <AgentLoop /> -->
<script setup>
const BOX = [
  { x: 20, t: '목표', c: 'var(--yellow)' }, { x: 260, t: '계획', c: 'var(--py)' }, { x: 500, t: '실행', c: 'var(--py)' },
  { x: 740, t: '확인', c: 'var(--py)' }, { x: 980, t: '완성', c: 'var(--ok)', w: 200 },
]
// 앞 네 개는 상자 사이 화살표, 마지막은 확인 → 계획으로 돌아가는 화살표
const ARROWS = ['M206 115 H248', 'M446 115 H488', 'M686 115 H728', 'M926 115 H968', 'M830 176 V290 H350 V184']
</script>

<template>
  <svg class="agent-loop" viewBox="0 0 1200 400" role="img" aria-label="목표에서 계획, 실행, 확인으로 이어지고, 부족하면 계획으로 돌아가며, 다 되면 완성으로 가는 도식">
    <defs><marker id="agent-loop-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path class="al-head" d="M0 0 L10 5 L0 10 Z" /></marker></defs>
    <g v-for="b in BOX" :key="b.t">
      <rect :x="b.x" y="60" :width="b.w ?? 180" height="110" :style="{ fill: b.c }" />
      <text class="al-box" :x="b.x + (b.w ?? 180) / 2" y="132">{{ b.t }}</text>
    </g>
    <path v-for="d in ARROWS" :key="d" class="al-arrow" marker-end="url(#agent-loop-arrow)" :d="d" />
    <text class="al-note" x="590" y="350">부족하면 다시</text>
  </svg>
</template>

<style scoped>
/* 글자 · 선 색은 테마 CSS(.agent-loop …)가 정한다. 둥근 모양(html.st-round)에서만 상자 모서리를 둥글게 */
:where(html.st-round) .agent-loop rect { rx: 18px; }
</style>
