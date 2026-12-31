<script setup lang="ts">
// 상자 컴포넌트. 콜아웃 · 프롬프트 · 출력 · 번호 머리띠를 한 컴포넌트가 그린다. Prompt · Output 은 이 컴포넌트의 짧은 이름이다.
//   kind:  eli5 | real | tip | warn | danger | ai | prompt | output | plain — 머리말 · 아이콘 · 색 · 바탕의 묶음(아래 PRESETS).
//          생략하면 eli5. 단, n 이나 color 만 주면 plain(아이콘 없는 민무늬 상자).
//   title: 머리말 글(묶음의 기본 머리말을 바꾼다). icon: 머리말 앞 아이콘(이모지 · 글자). "" 를 주면 아이콘을 뺀다.
//   color: 테두리 · 머리말 색. py | vi | ai | ok | yellow | warn | danger | muted | pastel-1 ~ 6 또는 CSS 색(#0a7fc2 · tomato …). 바탕은 그 색을 옅게 깐다.
//   본문(슬롯) 없이 title 만 주면 머리말 한 줄짜리 상자가 되고 위아래 여백이 같아진다.
//   n:     왼쪽에 붙는 번호 상자(템플릿 번호 · 단계 번호). tag: 머리말 오른쪽 작은 테두리 글(패턴 이름 · 분류).
//   copy:  오른쪽 위 복사 버튼(본문 글을 클립보드로). prompt 는 기본 켬. cols: 본문을 여러 단으로 이어 흘린다(긴 프롬프트).
//   class="small": 본문 글자를 0.82rem 로(프롬프트 · 출력 포함). 상자를 Grid 칸 같은 좁은 자리에 넣을 때.
//   프롬프트 글 안의 {...}(치환할 자리)는 노랑 굵은 글로 칠한다.
// 모양: 기본은 직각 상자, html.st-round 는 둥근 상자. lab 테마(_core/look.ts 의 useTint, lab/setup/main.ts)는 옅은 색 면 상자로,
//   아이콘을 왼쪽 칸에 두고 머리말 줄에 복사 버튼 · 프롬프트 점 세 개를 넣으며 바탕은 CSS 가 깐다(맨 아래 html.st-tint 규칙).
import { computed, onMounted, onUpdated, ref } from 'vue'
import { useTint } from '../look'

const props = withDefaults(defineProps<{
  kind?: string; title?: string; icon?: string; color?: string
  n?: string | number; tag?: string; copy?: boolean; cols?: number | string
}>(), { cols: 1 })
const tint = useTint()

// 묶음(preset): 아이콘 · 머리말 · 색 이름 · 바탕. bg 가 없으면 색을 옅게 깐다.
const PRESETS: Record<string, { icon: string; title: string; color: string; bg?: string }> = {
  eli5:   { icon: '💡', title: '풀이',          color: 'yellow' },
  real:   { icon: '🧭', title: '현업 사례',      color: 'py' },
  tip:    { icon: '✅', title: '막힐 때의 해결법', color: 'ok' },
  warn:   { icon: '⚠️', title: '주의',           color: 'warn',   bg: 'var(--surface)' },
  danger: { icon: '⛔', title: 'AI에게 주면 안 되는 것', color: 'danger' },
  ai:     { icon: '🤖', title: 'AI 활용',        color: 'ai' },
  prompt: { icon: '📋', title: '프롬프트 실습',  color: 'ai' },
  output: { icon: '',   title: '출력',           color: 'ok',     bg: '#0f1830' },
  plain:  { icon: '',   title: '',               color: 'py',     bg: 'var(--card)' },
}
// 테마 색 이름 → CSS 변수. 옅은 바탕(-soft)이 있는 색은 그것을, 없으면 색을 섞어 만든다.
const NAMED: Record<string, { c: string; soft?: string }> = {
  py: { c: 'var(--py)', soft: 'var(--py-soft)' }, ai: { c: 'var(--ai)', soft: 'var(--ai-soft)' }, ok: { c: 'var(--ok)', soft: 'var(--ok-soft)' },
  yellow: { c: 'var(--yellow)', soft: 'var(--yellow-soft)' }, warn: { c: 'var(--warn)' }, danger: { c: 'var(--danger)', soft: 'var(--danger-soft)' },
  muted: { c: 'var(--muted)' }, vi: { c: 'var(--vi)' },
  'pastel-1': { c: 'var(--pastel-1)' }, 'pastel-2': { c: 'var(--pastel-2)' }, 'pastel-3': { c: 'var(--pastel-3)' },
  'pastel-4': { c: 'var(--pastel-4)' }, 'pastel-5': { c: 'var(--pastel-5)' }, 'pastel-6': { c: 'var(--pastel-6)' },
}

const kind = computed(() => props.kind ?? ((props.n !== undefined || props.color) ? 'plain' : 'eli5'))
const preset = computed(() => tint && kind.value === 'prompt' ? { ...PRESETS.prompt, icon: '', title: '프롬프트' }   // lab 의 프롬프트 머리말
  : PRESETS[kind.value] ?? PRESETS.plain)
const colorKey = computed(() => props.color ?? preset.value.color)
const accent = computed(() => NAMED[colorKey.value]?.c ?? colorKey.value)
const bg = computed(() => {
  if (tint) return undefined                                              // lab 모양은 CSS 가 바탕을 깐다
  if (!props.color && preset.value.bg) return preset.value.bg            // 묶음이 바탕을 정해 둔 경우(warn · output · plain)
  if (props.color && kind.value === 'plain') return 'var(--card)'        // 색만 준 민무늬 상자는 카드 바탕
  return NAMED[colorKey.value]?.soft ?? `color-mix(in srgb, ${accent.value} 12%, transparent)`
})
const icon = computed(() => props.icon ?? (props.n !== undefined ? '' : preset.value.icon))
const title = computed(() => props.title ?? preset.value.title)
const showCopy = computed(() => props.copy ?? kind.value === 'prompt')
const headText = computed(() => icon.value ? `${icon.value} ${title.value}` : title.value)
const hasHead = computed(() => !!((tint ? title.value : headText.value) || props.tag))   // lab 모양은 아이콘을 머리말 밖에 둔다

const box = ref<HTMLElement | null>(null)
const done = ref(false)
async function copyText() {
  const text = box.value?.innerText ?? ''
  try { await navigator.clipboard.writeText(text) } catch { /* 클립보드 불가 환경 무시 */ }
  done.value = true; setTimeout(() => (done.value = false), 1500)
}

// 프롬프트의 치환 자리 {...} 를 span.ph 로 감싼다. Shiki 가 한 자리를 여러 span 으로 쪼갤 수 있어 줄(.line) 단위로 글자 위치를 모아 감싼다.
// 글은 그대로라 복사 결과는 같다. 이미 감싼 글은 건너뛰므로 다시 불려도 안전하다.
const PH = /\{[^{}\n]+\}/g
function markPlaceholders() {
  if (kind.value !== 'prompt' || !box.value) return
  const lines = box.value.querySelectorAll('.line')
  for (const line of lines.length ? lines : [box.value]) {
    const nodes: Text[] = []
    const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT)
    while (walker.nextNode()) nodes.push(walker.currentNode as Text)
    const ranges = [...nodes.map(n => n.data).join('').matchAll(PH)].map(m => [m.index!, m.index! + m[0].length])
    if (!ranges.length) continue
    let pos = 0
    for (const node of nodes) {
      const start = pos
      pos += node.data.length
      if (node.parentElement?.closest('.ph')) continue
      const cuts = ranges.map(([a, b]) => [Math.max(a, start), Math.min(b, pos)]).filter(([a, b]) => a < b)
      for (const [a, b] of cuts.reverse()) {   // 뒤에서부터 잘라야 앞쪽 위치가 그대로다
        const mid = node.splitText(a - start)
        mid.splitText(b - a)
        const span = document.createElement('span')
        span.className = 'ph'
        mid.replaceWith(span)
        span.append(mid)
      }
    }
  }
}
// 프롬프트 안에 붙여 넣은 터미널 표(+---+ · | … | 로 시작하고 끝나는 줄)는 칸이 맞도록 고정폭 글꼴로 그린다.
// "| 순서 | 절 | 표로" 같은 출력 형식 줄은 | 로 끝나지 않아 대상이 아니다.
// 표 줄은 블록으로 그려 줄 간격을 좁힌다. 블록 뒤의 줄바꿈 글자는 빈 줄이 되므로 지운다(innerText 가 블록 사이에 줄바꿈을 넣어 복사 결과는 같다).
const TERM = /^\s*[+|].*[+|]\s*$/
function markTerminal() {
  if (kind.value !== 'prompt' || !box.value) return
  for (const line of box.value.querySelectorAll('.line')) {
    if (!TERM.test(line.textContent ?? '')) continue
    line.classList.add('term')
    const next = line.nextSibling
    if (next?.nodeType === Node.TEXT_NODE && next.textContent === '\n') next.remove()
  }
}
// lab 모양: 프롬프트의 섹션 이름 줄(## 맥락 · ## 상황 …)에 표시를 붙여 색으로 구분한다
function markSections() {
  if (!tint || kind.value !== 'prompt' || !box.value) return
  for (const line of box.value.querySelectorAll('.line')) {
    if (!line.classList.contains('code') && /^\s*#{1,3}\s/.test(line.textContent ?? '')) line.classList.add('sec')
  }
}
// 프롬프트 안의 코드 펜스(``` … ```) 줄에 표시를 붙이고, 펜스 안의 코드 줄을 한 상자(span.codebox)로 묶는다.
// 배경을 줄마다가 아니라 상자 하나로 칠해 줄 사이에 틈이 생기지 않게 한다.
// 상자는 블록이라 앞뒤의 줄바꿈 글자가 빈 줄이 되므로 지운다(innerText 가 블록 앞뒤에 줄바꿈을 넣어 복사 결과는 같다).
function markCode() {
  if (kind.value !== 'prompt' || !box.value) return
  let inside = false
  let run: Element[] = []
  const wrap = () => {
    const [first, last] = [run[0], run[run.length - 1]]
    run = []
    if (!first || first.parentElement?.classList.contains('codebox')) return
    const isNl = (n: Node | null) => n?.nodeType === Node.TEXT_NODE && n.textContent === '\n'
    if (isNl(first.previousSibling)) first.previousSibling!.remove()
    if (isNl(last.nextSibling)) last.nextSibling!.remove()
    const cb = document.createElement('span')
    cb.className = 'codebox'
    first.before(cb)
    for (let n: Node | null = first; n;) {
      const next: Node | null = n === last ? null : n.nextSibling
      cb.append(n)
      n = next
    }
  }
  for (const line of box.value.querySelectorAll('.line')) {
    const fence = /^\s*```/.test(line.textContent ?? '')
    line.classList.toggle('fence', fence)
    line.classList.toggle('code', inside && !fence)
    if (inside && !fence) run.push(line)
    if (fence) { wrap(); inside = !inside }
  }
  wrap()
}
function markAll() { markCode(); markPlaceholders(); markTerminal(); markSections() }
onMounted(markAll)
onUpdated(markAll)
</script>

<template>
  <div class="callout" :class="[kind, { 'has-n': n !== undefined, 'head-only': !$slots.default }]" :style="{ '--c': accent, background: bg }">
    <div v-if="n !== undefined" class="callout-n">{{ n }}</div>
    <div v-else-if="tint && icon" class="callout-icon" aria-hidden="true">{{ icon }}</div>
    <div class="callout-main">
      <div v-if="tint && (hasHead || showCopy)" class="callout-head">
        <span v-if="kind === 'prompt'" class="dots" aria-hidden="true"><i /><i /><i /></span>
        <span class="callout-title">{{ title }}</span>
        <span v-if="tag" class="callout-tag">{{ tag }}</span>
        <button v-if="showCopy" class="copy" @click="copyText">{{ done ? '복사됨 ✓' : '복사' }}</button>
      </div>
      <div v-else-if="!tint && hasHead" class="callout-head" :class="{ 'prompt-head': kind === 'prompt', 'output-label': kind === 'output' }">
{{ headText }}<span v-if="tag" class="callout-tag">{{ tag }}</span>
      </div>
      <button v-if="!tint && showCopy" class="copy" @click="copyText">{{ done ? '복사됨 ✓' : '복사' }}</button>
      <div v-if="$slots.default" ref="box" class="callout-body" :class="{ 'prompt-body': kind === 'prompt', 'output-pre': kind === 'output' }" :style="{ '--prompt-cols': cols }"><slot /></div>
    </div>
  </div>
</template>

<style scoped>
:where(html:not(.st-tint)) .callout { position: relative; display: flex; align-items: center; gap: 1rem; border: 1px solid var(--line); border-left: 5px solid var(--c); padding: 0.7rem 1rem; margin: 0.6rem 0; }   /* 기본은 직각 상자. 둥근 모양은 맨 아래 html.st-round */
:where(html:not(.st-tint)) .callout-main { min-width: 0; flex: 1 1 auto; }
:where(html:not(.st-tint)) .callout-head { font-size: 1.1rem; font-weight: 800; letter-spacing: 0.02em; margin-bottom: 0.2rem; color: var(--c); }   /* 본문(1rem)보다 크게 */
:where(html:not(.st-tint)) .callout.head-only .callout-head { margin-bottom: 0; }   /* 제목만 있는 상자: 위아래 여백을 같게 */
:where(html:not(.st-tint)) .callout-body { font-size: 1rem; }
:where(html:not(.st-tint)) .callout-body :deep(p) { margin: 0; }
/* 상자 안 목록은 카드 안 목록과 같게: 줄 간격 1.3, 항목 사이 0.3rem (테마의 본문 목록 규칙보다 우선하도록 .callout 을 앞에 붙인다) */
:where(html:not(.st-tint)) .callout .callout-body :deep(li) { line-height: 1.3; }
:where(html:not(.st-tint)) .callout .callout-body :deep(:is(ul, ol) > li + li) { margin-top: 0.3rem; }
/* class="small": 좁은 자리용. 본문 · 프롬프트 글 · 출력 글을 작게 */
:where(html:not(.st-tint)) .callout.small .callout-body, :where(html:not(.st-tint)) .callout.small .prompt-body :deep(code), :where(html:not(.st-tint)) .callout.small .prompt-body :deep(.line) { font-size: 0.82rem; }
:where(html:not(.st-tint)) .callout.small .prompt-body :deep(.line) { vertical-align: top; }   /* inline-block 줄의 기준선 여백을 없애 줄 간격을 줄인다 */
:where(html:not(.st-tint)) .callout.small .output-pre, :where(html:not(.st-tint)) .callout.small .output-pre :deep(pre) { font-size: 0.95rem; }
/* 분류(tag): 머리말 옆, 테두리만 색 */
:where(html:not(.st-tint)) .callout-tag { margin-left: 0.6rem; vertical-align: 0.15em; font-size: 0.8rem; font-weight: 700; color: var(--c); border: 1px solid var(--c); padding: 0.05em 0.6em; white-space: nowrap; }

/* 번호 머리띠(n): 왼쪽 번호 상자, 머리말은 제목색, 본문은 작게 */
:where(html:not(.st-tint)) .callout.has-n { padding: 0.4rem 1rem; margin: 0.3rem 0; border-left-width: 6px; }
:where(html:not(.st-tint)) .callout-n { flex: none; width: 2.6rem; height: 2.6rem; display: grid; place-items: center; font-size: 1.45rem; font-weight: 900; color: lab(from var(--c) calc((49.5 - l) * 1e5) 0 0); background: var(--c); font-variant-numeric: tabular-nums; }
:where(html:not(.st-tint)) .callout.has-n .callout-head { font-size: 1.2rem; color: var(--heading); line-height: 1.2; margin-bottom: 0.15rem; }
:where(html:not(.st-tint)) .callout.has-n .callout-body { font-size: 0.9rem; color: var(--fg-2); line-height: 1.4; }
:where(html:not(.st-tint)) .callout.has-n .callout-body :deep(b:first-child) { color: var(--c); margin-right: 0.4em; }

/* 프롬프트(kind="prompt"): 복사 버튼, 다단 본문, 코드 펜스를 본문 글꼴로 */
:where(html:not(.st-tint)) .copy { position: absolute; top: 0.5rem; right: 0.6rem; font-size: 0.85rem; font-weight: 700; color: var(--muted); background: var(--surface-2); border: 1px solid var(--line); padding: 0.2em 0.65em; cursor: pointer; }
:where(html:not(.st-tint)) .copy:hover { color: var(--text); }
:where(html:not(.st-tint)) .callout.prompt { padding-bottom: 0.5rem; margin: 0.5rem 0; }
:where(html:not(.st-tint)) .prompt-body :deep(pre), :where(html:not(.st-tint)) .prompt-body :deep(.slidev-code) { background: transparent !important; border: none !important; padding: 0 !important; margin: 0 !important; font-family: inherit !important; }
:where(html:not(.st-tint)) .prompt-body :deep(pre) { column-count: var(--prompt-cols, 1); column-gap: 2rem; column-rule: 1px solid var(--line); }   /* cols 가 2 이상이면 다단 */
:where(html:not(.st-tint)) .prompt-body :deep(code), :where(html:not(.st-tint)) .prompt-body :deep(.line) { font-family: "Pretendard Variable", Pretendard, sans-serif !important; font-size: 1rem; line-height: 1.6; color: var(--text) !important; white-space: pre-wrap; word-break: keep-all; overflow-wrap: anywhere; }
:where(html:not(.st-tint)) .prompt-body :deep(span) { color: var(--text) !important; }
:where(html:not(.st-tint)) .prompt-body :deep(.ph) { color: var(--yellow) !important; font-weight: 800; }   /* 치환 자리 {...} */
:where(html:not(.st-tint)) .prompt-body :deep(.line.term) { font-family: "JetBrains Mono", Consolas, "Apple SD Gothic Neo", monospace !important; font-size: 0.66rem; line-height: 1.3; white-space: pre; display: block; font-variant-ligatures: none; }   /* 터미널 표 줄 */
/* 상자 바탕이 밝은 테마에서도 밝으므로 Shiki 색(어두운 바탕용)을 테마 색으로 바꿔 강조한다: 제목·함수 / 연산자·키워드 / 문자열 / 목록 기호 / 주석 */
:where(html:not(.st-tint)) .prompt-body :deep(span[style*="#91CBFF" i]) { color: var(--py) !important; }
:where(html:not(.st-tint)) .prompt-body :deep(span[style*="#FF9492" i]) { color: var(--danger) !important; }
:where(html:not(.st-tint)) .prompt-body :deep(span[style*="#ADDCFF" i]) { color: var(--ok) !important; }
:where(html:not(.st-tint)) .prompt-body :deep(span[style*="#FFB757" i]) { color: var(--warn) !important; }
:where(html:not(.st-tint)) .prompt-body :deep(span[style*="#BDC4CC" i]) { color: var(--muted) !important; }
/* 프롬프트 안의 소스코드: 어두운 상자 하나 위에 고정폭 글꼴과 문법 강조 색(Shiki 의 어두운 바탕용 색 그대로) */
:where(html:not(.st-tint)) .prompt-body :deep(.codebox) { display: block; padding: 0 0.7em; background: #0f1830; orphans: 1; widows: 1; }
:where(html:not(.st-tint)) .prompt-body :deep(.codebox .line) { font-family: "JetBrains Mono", Consolas, "Apple SD Gothic Neo", monospace !important; font-size: 0.86rem; line-height: 1.5; color: #e6edf3 !important; font-variant-ligatures: none; }
:where(html:not(.st-tint)) .callout.small .prompt-body :deep(.codebox .line) { font-size: 0.74rem; }
:where(html:not(.st-tint)) .prompt-body :deep(.codebox .line span) { color: var(--shiki-dark, #e6edf3) !important; }
:where(html:not(.st-tint)) .prompt-body :deep(.codebox .line span.ph) { color: #ffd866 !important; }

/* 출력(kind="output"): 어두운 바탕, 왼쪽 위에 떠 있는 라벨, 고정폭 글꼴 */
:where(html:not(.st-tint)) .callout.output { border-left-width: 4px; padding: 1.5rem 1rem 0.8rem; margin: 0.4rem 0; }
:where(html:not(.st-tint)) .output-label { position: absolute; top: 0; left: 1rem; margin: 0; font-size: 0.8rem; font-weight: 700; letter-spacing: 0.06em; color: var(--c); background: var(--surface-2); padding: 0.15em 0.6em; }
:where(html:not(.st-tint)) .output-pre, :where(html:not(.st-tint)) .output-pre :deep(pre) { margin: 0; padding: 0; background: none; font-family: "JetBrains Mono", Consolas, "Apple SD Gothic Neo", "Malgun Gothic", monospace; font-size: 1.1rem; line-height: 1.55; white-space: pre-wrap; color: #dbe4f3; font-variant-ligatures: none; }

/* 둥근 모양(html.st-round): 모서리는 --r-box, 왼쪽 색 막대는 모서리를 따라 휘도록 안쪽 그림자(--bar 폭)로 그린다 */
:where(html.st-round) .callout { --bar: 5px; border-left: 1px solid var(--line); border-radius: var(--r-box); box-shadow: inset var(--bar) 0 0 var(--c); padding: 0.7rem 1rem 0.7rem calc(1rem + var(--bar)); }
:where(html.st-round) .callout.has-n { --bar: 6px; border-left-width: 1px; padding: 0.4rem 1rem 0.4rem calc(1rem + var(--bar)); }
:where(html.st-round) .callout.output { --bar: 4px; border-left-width: 1px; padding: 1.5rem 1rem 0.8rem calc(1rem + var(--bar)); }
:where(html.st-round) .callout-n { color: var(--cx-ink); border-radius: 8px; }
:where(html.st-round) .callout-tag, :where(html.st-round) .copy { border-radius: 6px; }
:where(html.st-round) .prompt-body :deep(.codebox) { border-radius: 8px; }
:where(html.st-round) .output-label { border-radius: 0 0 6px 6px; }
</style>

<style>
/* lab 모양(html.st-tint): 옅은 색 면 상자. 위 scoped 규칙은 이 모양에서 빠진다 */
/* 콜아웃: 옅은 색 면의 직각 상자. 왼쪽에 아이콘(또는 번호) 칸 */
html.st-tint .callout {
  display: flex;
  gap: 0.85rem;
  padding: 0.85rem 1.1rem;
  background: color-mix(in srgb, var(--c) 8%, var(--card));
  border: 1px solid color-mix(in srgb, var(--c) 22%, transparent);
  border-radius: var(--r);
  line-height: 1.5;
}
html.st-tint .callout.plain { background: var(--card); border-color: var(--line); box-shadow: var(--sh); }
html.st-tint .callout-icon, html.st-tint .callout-n {
  flex: none;
  width: 2rem;
  height: 2rem;
  display: grid;
  place-items: center;
  font-size: 1rem;
  background: color-mix(in srgb, var(--c) 16%, transparent);
  border-radius: var(--r-sm);
}
html.st-tint .callout-n { font-size: 0.9rem; font-weight: 800; color: var(--c); }
html.st-tint .callout-main { flex: 1; min-width: 0; }
html.st-tint .callout-head {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  min-height: 2rem;
  font-size: 0.98rem;
  font-weight: 750;
  color: var(--c);
  letter-spacing: -0.01em;
}
html.st-tint .callout.plain .callout-head { color: var(--heading); }
html.st-tint .callout-tag {
  padding: 0.05em 0.65em;
  font-size: 0.72rem;
  font-weight: 650;
  color: var(--c);
  border: 1px solid color-mix(in srgb, var(--c) 40%, transparent);
  border-radius: 0;
  white-space: nowrap;
}
html.st-tint .callout-body { font-size: 0.95rem; color: var(--fg); }
html.st-tint .callout-head + .callout-body { margin-top: 0.15rem; }
html.st-tint .callout-body > :first-child { margin-top: 0; }
html.st-tint .callout-body > :last-child { margin-bottom: 0; }
html.st-tint .slidev-layout .callout-body p, html.st-tint .slidev-layout .callout-body li { font-size: 0.95rem; }
/* class="small": 좁은 자리에 넣는 작은 상자. 글자와 아이콘, 위아래 여백을 모두 줄인다 */
html.st-tint .callout.small { padding: 0.45rem 0.8rem 0.5rem; gap: 0.6rem; }
html.st-tint .callout.small .callout-icon, html.st-tint .callout.small .callout-n { width: 1.45rem; height: 1.45rem; font-size: 0.75rem; }
html.st-tint .callout.small .callout-head { min-height: 1.45rem; font-size: 0.84rem; }
html.st-tint .callout.small .callout-head + .callout-body { margin-top: 0; }
html.st-tint .slidev-layout .callout.small .callout-body :is(p, li, td, th) { font-size: 0.8rem; line-height: 1.45; }
html.st-tint .slidev-layout .callout.small .callout-body :is(ul, ol) { margin: 0.1rem 0 0; }
html.st-tint .slidev-layout .callout.small .callout-body li + li { margin-top: 0.05rem; }
html.st-tint .slidev-layout .callout-body table { margin: 0.5rem 0; }
/* 상자 안 목록은 들여쓰지 않는다: 글머리가 상자 글의 왼쪽 끝에 맞는다 */
html.st-tint .slidev-layout .callout-body :is(ul, ol) { margin: 0.2rem 0; padding-left: 1.05em; }
html.st-tint .slidev-layout .callout-body li { margin-left: 0; padding-left: 0.1em; }
html.st-tint .slidev-layout .callout-body li + li { margin-top: 0.15rem; }
html.st-tint .slidev-layout .callout-body li::marker { color: var(--c); }
html.st-tint .callout .copy {
  margin-left: auto;
  padding: 0.15em 0.75em;
  font-size: 0.72rem;
  font-weight: 650;
  color: var(--fg-2);
  background: var(--surface-2);
  border: 1px solid var(--line);
  border-radius: 0;
  cursor: pointer;
}
html.st-tint .callout .copy:hover { color: var(--heading); border-color: var(--line-2); }

/* 프롬프트: 머리띠가 있는 창 모양. 본문은 고정폭이 아닌 본문 글꼴로, 치환 자리 {…} 는 노랑 */
html.st-tint .callout.prompt {
  display: block;
  padding: 0;
  background: var(--card);
  border: 1px solid var(--line-2);
  border-radius: var(--r-lg);
  box-shadow: var(--sh);
  overflow: hidden;
}
html.st-tint .callout.prompt .callout-head {
  min-height: 0;
  padding: 0.5rem 0.9rem;
  font-size: 0.82rem;
  color: var(--fg-2);
  background: var(--surface);
  border-bottom: 1px solid var(--line);
}
html.st-tint .callout.prompt .dots { display: inline-flex; gap: 0.3rem; margin-right: 0.2rem; }
html.st-tint .callout.prompt .dots i { width: 0.55rem; height: 0.55rem; border-radius: 0; background: var(--line-2); }
html.st-tint .callout.prompt .dots i:first-child { background: var(--ai); }
html.st-tint .callout.prompt .callout-tag { color: var(--muted); border-color: var(--line-2); }
html.st-tint .prompt-body { margin: 0; padding: 0.75rem 1rem 0.85rem; column-count: var(--prompt-cols, 1); column-gap: 2rem; column-rule: 1px solid var(--line); }
html.st-tint .slidev-layout .prompt-body .slidev-code, html.st-tint .slidev-layout .prompt-body pre.shiki {
  background: none !important;
  border: 0;
  border-radius: 0 !important;
  margin: 0;
  padding: 0 !important;
}
html.st-tint .slidev-layout .prompt-body .slidev-code code, html.st-tint .slidev-layout .prompt-body .slidev-code .line {
  font-family: "Pretendard Variable", Pretendard, sans-serif;
  font-size: 0.86rem;
  line-height: 1.5;
  color: var(--text) !important;
}
html.st-tint .slidev-layout .callout.small .prompt-body .slidev-code :is(code, .line) { font-size: 0.78rem; }
html.st-tint .slidev-layout .prompt-body .slidev-code .line:not(.code) span { color: inherit !important; font-weight: inherit; font-style: inherit; }
/* 프롬프트 안의 소스코드: 어두운 상자 하나 위에 고정폭 글꼴과 문법 강조 색 */
html.st-tint .slidev-layout .prompt-body .slidev-code .codebox {
  display: block;
  padding: 0 0.7em;
  background: var(--code-bg);
  orphans: 1;
  widows: 1;
}
/* palette: teal 은 상자 위아래에 여백을 둔다 */
html.st-tint.palette-teal .slidev-layout .prompt-body .slidev-code .codebox { padding: 0.3em 0.7em; }
html.st-tint .slidev-layout .prompt-body .slidev-code .line.code {
  font-family: var(--mono);
  font-size: 0.8rem;
  color: #e6edf3 !important;
}
html.st-tint .slidev-layout .prompt-body .slidev-code .line.fence { color: var(--muted) !important; font-family: var(--mono); font-size: 0.74rem; }
/* ## 로 시작하는 줄(섹션 이름)은 색과 굵기로 구분한다 */
html.st-tint .slidev-layout .prompt-body .slidev-code .line.sec { color: var(--py) !important; font-weight: 750; }
html.st-tint .slidev-layout .prompt-body .ph,
html.st-tint .slidev-layout .prompt-body .slidev-code .line:not(.code) span.ph { color: var(--yellow) !important; font-weight: 700; }   /* 둘째 선택자: 위의 color: inherit !important 보다 특이도를 높인다 */
html.st-tint .slidev-layout .prompt-body .line.term {
  display: block;
  font-family: var(--mono) !important;
  font-size: 0.7rem !important;
  line-height: 1.25 !important;
  white-space: pre;
  color: var(--fg-2) !important;
}

/* 출력: 어두운 터미널 상자 */
html.st-tint .callout.output {
  display: block;
  padding: 0.7rem 1rem 0.8rem;
  background: var(--code-bg);
  border: 1px solid var(--code-line);
  border-radius: var(--r);
}
html.st-tint .callout.output .callout-head { min-height: 0; margin-bottom: 0.3rem; font-size: 0.72rem; font-weight: 700; color: var(--ok); letter-spacing: 0.04em; }
html.st-tint .slidev-layout .output-pre, html.st-tint .slidev-layout .output-pre p {
  font-family: var(--mono);
  font-size: 0.86rem;
  line-height: 1.5;
  color: #d7deeb;
  white-space: pre-wrap;
  margin: 0;
}
html.st-tint .slidev-layout .output .slidev-code, html.st-tint .slidev-layout .output pre.shiki {
  background: none !important;
  border: none !important;
  border-radius: 0 !important;
  margin: 0 !important;
  padding: 0 !important;
}
</style>
