<script setup lang="ts">
// 칩. 글 사이에 끼우는 작은 직각 라벨(분류 · 검색어 · 상태). 문단 안에 <Chip>…</Chip> 으로 쓴다.
// 줄 맨 앞에 오면 Slidev 가 그 줄을 HTML 블록으로 취급해 문단(<p>)을 만들지 않으므로, 그때는 줄 전체를 <p> 로 감싼다.
//   kind:  soft(기본, 1px 색 테두리에 옅은 바탕) | outline(2px 색 테두리만) | dashed(2px 점선 테두리) | fill(연한 회색 바탕, 테두리 없음)
//   color: py(기본) | vi | ai | ok | yellow | warn | danger | muted | ink(본문 글자색) 또는 CSS 색
// lab 테마(html.st-tint)는 옅은 색 면 라벨(맨 아래 규칙).
import { computed } from 'vue'
const props = withDefaults(defineProps<{ kind?: 'soft' | 'outline' | 'dashed' | 'fill'; color?: string }>(), { kind: 'soft', color: 'py' })
const NAMED: Record<string, { c: string; soft?: string }> = {
  py: { c: 'var(--py)', soft: 'var(--py-soft)' }, ai: { c: 'var(--ai)', soft: 'var(--ai-soft)' }, ok: { c: 'var(--ok)', soft: 'var(--ok-soft)' },
  yellow: { c: 'var(--yellow)', soft: 'var(--yellow-soft)' }, warn: { c: 'var(--warn)' }, danger: { c: 'var(--danger)', soft: 'var(--danger-soft)' },
  muted: { c: 'var(--muted)' }, ink: { c: 'var(--heading)' }, vi: { c: 'var(--vi)' },
}
const accent = computed(() => NAMED[props.color]?.c ?? props.color)
const soft = computed(() => NAMED[props.color]?.soft ?? `color-mix(in srgb, ${accent.value} 12%, transparent)`)
</script>

<template>
  <span class="chip" :class="kind" :style="{ '--c': accent, '--soft': soft }"><slot /></span>
</template>

<style scoped>
:where(html:not(.st-tint)) .chip { display: inline-block; vertical-align: 0.1em; margin: 0 0.15em; padding: 0.1em 0.6em; font-size: 0.8rem; font-weight: 700; line-height: 1.4; white-space: nowrap; color: var(--c); background: var(--soft); border: 1px solid var(--c); }
:where(html:not(.st-tint)) .chip.outline { background: transparent; border-width: 2px; }
:where(html:not(.st-tint)) .chip.dashed { background: transparent; border: 2px dashed var(--c); }
:where(html:not(.st-tint)) .chip.fill { color: var(--text); background: var(--surface-2); border-color: var(--surface-2); }
</style>

<style>
/* lab 모양(html.st-tint): 옅은 색 면 상자. 위 scoped 규칙은 이 모양에서 빠진다 */
html.st-tint .chip {
  display: inline-flex;
  align-items: center;
  gap: 0.3em;
  padding: 0.12em 0.7em;
  margin-right: 0.25em;
  font-size: 0.78rem;
  font-weight: 650;
  line-height: 1.6;
  white-space: nowrap;
  vertical-align: 0.08em;
  color: var(--c);
  background: color-mix(in srgb, var(--c) 13%, transparent);
  border: 1px solid transparent;
  border-radius: 0;
}
html.st-tint .chip.outline { background: none; border-color: color-mix(in srgb, var(--c) 55%, transparent); }
html.st-tint .chip.dashed { background: none; border: 1px dashed color-mix(in srgb, var(--c) 60%, transparent); }
html.st-tint .chip.fill { color: var(--bg); background: var(--c); }
</style>
