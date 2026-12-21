<script setup lang="ts">
// 타일. 1px 가는 선과 4px 윗선이 있는 상자(기본 직각, html.st-round 는 둥근 모서리)에 tag(작은 라벨) → title(굵은 제목) → value(큰 숫자) → 본문(슬롯) 순서로 쌓는다.
// 여러 개는 Grid 로 나란히 두고, 카드형(cards) 레이아웃에서는 그 자체가 칸이 된다.
//   kind:  plain(기본, 카드 바탕) | surface(연한 회색 바탕, 선 없음) | soft(color 를 옅게 깐 바탕) | fill(반전: 밝은 테마에서 어두운 바탕에 밝은 글자, 어두운 테마에서는 그 반대)
//   color: 윗선 · 라벨 · 숫자 색. py(기본) | vi | ai | ok | yellow | warn | danger | muted | pastel-1 ~ 6 또는 CSS 색(#0a7fc2 · tomato …)
//   tag:   위 작은 라벨(분류 · 묶음 이름).  title: 굵은 제목.  value: 큰 숫자(글).  슬롯: 본문(작은 글, 마크다운은 여는 태그와 닫는 태그를 빈 줄로 띄운다)
// lab 테마(_core/look.ts 의 useTint)는 옅은 색 면 상자(맨 아래 html.st-tint 규칙)이고 색은 --c 하나만 쓴다.
import { computed } from 'vue'
import { useTint } from '../look'
const props = withDefaults(defineProps<{ kind?: 'plain' | 'surface' | 'soft' | 'fill'; color?: string; tag?: string; title?: string; value?: string | number }>(), { kind: 'plain', color: 'py' })
const tint = useTint()

// 테마 색 이름 → 색 · 옅은 바탕 · 반전 바탕용 색. 없는 이름은 CSS 색으로 그대로 쓴다
const NAMED: Record<string, { c: string; soft?: string; inv?: string }> = {
  py: { c: 'var(--py)', soft: 'var(--py-soft)', inv: 'var(--py-inv)' },
  ai: { c: 'var(--ai)', soft: 'var(--ai-soft)', inv: 'var(--ai-inv)' },
  ok: { c: 'var(--ok)', soft: 'var(--ok-soft)', inv: 'var(--ok-inv)' },
  yellow: { c: 'var(--yellow)', soft: 'var(--yellow-soft)', inv: 'var(--yellow-inv)' },
  warn: { c: 'var(--warn)', inv: 'var(--warn-inv)' },
  danger: { c: 'var(--danger)', soft: 'var(--danger-soft)', inv: 'var(--danger-inv)' },
  muted: { c: 'var(--muted)', inv: 'var(--muted-inv)' },
  vi: { c: 'var(--vi)' },
  'pastel-1': { c: 'var(--pastel-1)' }, 'pastel-2': { c: 'var(--pastel-2)' }, 'pastel-3': { c: 'var(--pastel-3)' },
  'pastel-4': { c: 'var(--pastel-4)' }, 'pastel-5': { c: 'var(--pastel-5)' }, 'pastel-6': { c: 'var(--pastel-6)' },
}
const named = computed(() => NAMED[props.color])
const accent = computed(() => named.value?.c ?? props.color)
// 반전 타일 위의 강조색: 이름 색은 반대 테마의 색, CSS 색은 그대로
const onFill = computed(() => named.value?.inv ?? props.color)
const soft = computed(() => named.value?.soft ?? `color-mix(in srgb, ${accent.value} 12%, transparent)`)
const style = computed(() => tint ? { '--c': accent.value } : ({
  '--c': props.kind === 'fill' ? onFill.value : accent.value,
  '--band': accent.value,
  '--soft': soft.value,
}))
</script>

<template>
  <div class="tile" :class="kind" :style="style">
    <div v-if="tag" class="tile-tag">{{ tag }}</div>
    <div v-if="title" class="tile-title">{{ title }}</div>
    <div v-if="value !== undefined && value !== ''" class="tile-value">{{ value }}</div>
    <div v-if="$slots.default" class="tile-body"><slot /></div>
  </div>
</template>

<style scoped>
:where(html:not(.st-tint)) .tile { display: flex; flex-direction: column; gap: 0.3rem; min-width: 0; padding: 0.75rem 0.95rem; margin: 0.4rem 0; background: var(--card); color: var(--fg); border: 1px solid var(--line); border-top: 4px solid var(--band); }
:where(html:not(.st-tint)) .tile.surface { background: var(--surface); border-color: var(--surface); border-top-color: var(--band); }
:where(html:not(.st-tint)) .tile.soft { background: var(--soft); border-color: transparent; border-top-color: var(--band); }
:where(html:not(.st-tint)) .tile.fill { background: var(--inv); color: var(--on-inv); border-color: var(--inv); border-top-color: var(--inv); }
:where(html:not(.st-tint)) .tile-tag { font-size: 0.8rem; font-weight: 700; letter-spacing: 0.02em; color: var(--c); }
:where(html:not(.st-tint)) .tile-title { font-size: 1.05rem; font-weight: 800; line-height: 1.3; color: var(--heading); }
:where(html:not(.st-tint)) .tile-value { font-size: 1.6rem; font-weight: 800; line-height: 1.15; letter-spacing: -0.02em; color: var(--c); font-variant-numeric: tabular-nums; }
:where(html:not(.st-tint)) .tile-body { font-size: 0.9rem; line-height: 1.45; color: var(--fg-2); }
:where(html:not(.st-tint)) .tile .tile-body :deep(p) { margin: 0; font-size: 0.9rem; }
:where(html:not(.st-tint)) .tile .tile-body :deep(ul), :where(html:not(.st-tint)) .tile .tile-body :deep(ol) { margin: 0; padding-left: 1.1em; }
:where(html:not(.st-tint)) .tile .tile-body :deep(li) { font-size: 0.9rem; line-height: 1.45; }
:where(html:not(.st-tint)) .tile.fill .tile-title { color: var(--on-inv); }
:where(html:not(.st-tint)) .tile.fill .tile-body { color: var(--on-inv-2); }
:where(html:not(.st-tint)) .tile.fill .tile-body :deep(strong), :where(html:not(.st-tint)) .tile.fill .tile-body :deep(b) { color: var(--on-inv); }

/* 둥근 모양(html.st-round): 모서리는 --r-box, 윗선은 모서리를 따라 휘도록 안쪽 그림자로(그만큼 위 여백을 늘린다) */
:where(html.st-round) .tile { padding-top: calc(0.75rem + 3px); border-top: 1px solid var(--line); border-radius: var(--r-box); box-shadow: inset 0 4px 0 var(--band); }
:where(html.st-round) .tile.surface { border-top-color: var(--surface); }
:where(html.st-round) .tile.soft { border-top-color: transparent; }
:where(html.st-round) .tile.fill { box-shadow: none; }
</style>

<style>
/* lab 모양(html.st-tint): 옅은 색 면 상자. 위 scoped 규칙은 이 모양에서 빠진다 */
html.st-tint .tile {
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 16px 18px;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: var(--r-lg);
  box-shadow: var(--sh);
  line-height: 1.45;
}
html.st-tint .tile.surface { background: var(--surface-2); border-color: transparent; box-shadow: none; }
html.st-tint .tile.soft {
  background: color-mix(in srgb, var(--c) 9%, var(--card));
  border-color: color-mix(in srgb, var(--c) 22%, transparent);
  box-shadow: none;
}
html.st-tint .tile.fill { background: color-mix(in srgb, var(--c) 18%, var(--card)); border-color: color-mix(in srgb, var(--c) 45%, transparent); box-shadow: none; }
html.st-tint .tile-tag {
  padding: 0.1em 0.65em;
  margin-bottom: 0.55rem;
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--c);
  background: color-mix(in srgb, var(--c) 15%, transparent);
  border-radius: 0;
}
html.st-tint .tile-title { font-size: 1.05rem; font-weight: 750; color: var(--heading); letter-spacing: -0.02em; line-height: 1.3; }
html.st-tint .tile-value { margin-top: 0.2rem; font-size: 2rem; font-weight: 800; color: var(--c); letter-spacing: -0.03em; line-height: 1.1; }
html.st-tint .tile-body { margin-top: 0.45rem; font-size: 0.9rem; color: var(--fg-2); }
html.st-tint .tile-body > :first-child { margin-top: 0; }
html.st-tint .tile-body > :last-child { margin-bottom: 0; }
html.st-tint .slidev-layout .tile-body p, html.st-tint .slidev-layout .tile-body li { font-size: 0.9rem; }
html.st-tint .tile-title:last-child, html.st-tint .tile-tag:last-child { margin-bottom: 0; }
</style>
