<!-- 코드 창. 클릭할 때마다 설명하는 줄이나 낱말에 형광펜을 켠다. 보통은 layout: kit 의 프런트매터로 쓴다(KIT.md).
  file: 창 위의 파일 이름 · code: C 코드
  steps: 단계 배열(0번이 클릭 전). 항목은 모두 생략 가능
    line: 5 · '4-9' · [1, 2]   칠할 줄. 앞뒤 빈칸은 빼고 칠한다
    part: 'printf'             그 줄에서 이 글자만 칠한다
    tone: yellow(기본) · red(문제) · green(정상 · 새 내용)
    code: 이 단계부터 바뀌는 코드
    out: 이 단계부터 보이는 결과('' 는 빈 창) · outTitle: 결과 창 이름(기본 「실행 결과」) -->
<script setup lang="ts">
import { computed } from 'vue'
import { lastWith, useStep } from '../step'

type Step = { line?: number | string | number[]; part?: string | string[]; tone?: string; code?: string; out?: string; outTitle?: string }
type Token = { text: string; kind: string }
const props = defineProps<{ file?: string; code: string; steps?: Step[]; room?: number }>()

const click = useStep()
const now = computed<Step>(() => props.steps?.[click.value] ?? {})
const outStep = computed(() => lastWith(props.steps, click.value, 'out'))

const RULES: [string, RegExp][] = [
  ['comment', /^\/\/.*/],
  ['comment', /^\/\*[^]*?(\*\/|$)/],
  ['string', /^"(\\.|[^"\\\n])*"?/],
  ['string', /^'(\\.|[^'\\\n])*'?/],
  ['string', /^<[\w.]+>/],
  ['pre', /^#\w+/],
  ['type', /^(int|char|void|const|short|long|float|double|signed|unsigned|struct|union|enum|static|typedef)\b/],
  ['key', /^(return|if|else|for|while|do|switch|case|default|break|continue|goto|sizeof)\b/],
  ['num', /^\d[\w.]*/],
  ['fn', /^\w+(?=\()/],
  ['plain', /^(\w+|\s+|[^])/],
]

function tokenize(code: string) {
  const lines: Token[][] = [[]]
  while (code) {
    const [kind, re] = RULES.find(([, r]) => r.test(code))!
    const token = code.match(re)![0]
    code = code.slice(token.length)
    token.split('\n').forEach((line, i) => {
      if (i) lines.push([])
      // 문자열 안의 \n 같은 글자는 따로 칠한다
      const parts = kind === 'string' ? line.split(/(\\.)/) : [line]
      for (const text of parts) if (text) lines[lines.length - 1].push({ text, kind: kind === 'string' && text[0] === '\\' ? 'esc' : kind })
    })
  }
  return lines
}

const source = computed(() => String(lastWith(props.steps, click.value, 'code')?.code ?? props.code).replace(/\n+$/, ''))
const texts = computed(() => source.value.split('\n'))
const lines = computed(() => tokenize(source.value))

const marked = computed(() => {
  const { line } = now.value
  if (line === undefined) return []
  if (Array.isArray(line)) return line
  const [a, b = a] = String(line).split('-').map(Number)
  return Array.from({ length: b - a + 1 }, (_, i) => a + i)
})

// i 번째 줄에서 칠할 글자의 [시작, 끝]. 칠하지 않는 줄은 줄 끝의 빈 구간이다
function range(i: number): [number, number] {
  const text = texts.value[i]
  const none: [number, number] = [text.length, text.length]
  if (!marked.value.includes(i + 1)) return none
  const word = [now.value.part ?? text.trim()].flat().find(w => text.includes(w))
  if (word === undefined) return none
  const from = text.indexOf(word)
  return [from, from + word.length]
}

function slice(tokens: Token[], from: number, to = Infinity) {
  let pos = 0
  return tokens.map(({ text, kind }) => {
    const start = pos
    pos += text.length
    return { kind, text: text.slice(Math.max(from - start, 0), Math.max(to - start, 0)) }
  }).filter(t => t.text)
}

const rows = computed(() => lines.value.map((tokens, i) => {
  const [from, to] = range(i)
  return { before: slice(tokens, 0, from), mark: texts.value[i].slice(from, to), after: slice(tokens, to) }
}))

// 줄 수에 맞춰 글자를 키우거나 줄인다. room 은 코드에 줄 높이이고, 기본 300px 은 fontScale 1.2 에서 제목과 말풍선을 뺀 높이다
const lineHeight = computed(() => Math.min(40, Math.floor((props.room ?? 300) / rows.value.length)))
</script>

<template>
  <div class="ct" :class="{ 'with-out': outStep }" :style="{ '--lh': `${lineHeight}px` }">
    <div class="ct-bar"><i /><i /><i /><span v-if="file">{{ file }}</span></div>
    <div class="ct-code">
      <div v-for="(row, i) in rows" :key="i" class="ct-line">
        <span class="ct-no">{{ i + 1 }}</span>
        <span class="ct-text"><span v-for="(t, j) in row.before" :key="j" :class="`t-${t.kind}`">{{ t.text }}</span><mark v-if="row.mark" :key="`${row.mark}|${now.tone}`" :class="[now.tone ?? 'yellow', { part: now.part }]">{{ row.mark }}</mark><span v-for="(t, j) in row.after" :key="j" :class="`t-${t.kind}`">{{ t.text }}</span></span>
      </div>
    </div>
    <div v-if="outStep" :key="outStep.out" class="ct-out" :class="outStep.tone">
      <b>{{ outStep.outTitle ?? '실행 결과' }}</b>
      <pre>{{ outStep.out }}<i class="ct-caret" /></pre>
    </div>
  </div>
</template>
