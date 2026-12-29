<!-- 빈칸이 있는 문장. 형식문자마다 모양과 색이 다른 빈칸을 뚫고, 아래에 놓인 값을 차례로 채운다.
  blank: { text: '나는 %d세 입니다.', vals: [{ name: myAge, value: 20 }] }   단계에 다시 적으면 그때부터 바뀐다
    show: 빈칸에 들어간 모습이 값과 다를 때 · kind: 빈칸과 모양이 다른 값(int · real · char · str) · tone: red(잘못 들어간 값)
    ask: true 면 문제가 된다. 빈칸을 ? 로 가렸다가 채울 때 값 대신 형식문자를 보여 준다
  steps[].put: 앞에서부터 채운 빈칸의 수(%% 도 하나로 센다) -->
<script setup lang="ts">
import { computed } from 'vue'
import { lastWith, useStep } from '../step'

type Val = { name?: string; value: string | number; show?: string; kind?: string; tone?: string }
type Blank = { text: string; vals: Val[]; ask?: boolean }
const props = defineProps<{ blank: Blank; steps: { blank?: Blank; put?: number }[] }>()
const KIND: Record<string, string> = { d: 'int', u: 'int', f: 'real', c: 'char', s: 'str', '%': 'pct' }

const click = useStep()
const blank = computed(() => lastWith(props.steps, click.value, 'blank')?.blank ?? props.blank)
const put = computed(() => lastWith(props.steps, click.value, 'put')?.put ?? 0)

// 글자와 빈칸을 차례대로 나눈다. 빈칸은 kind 가 있고, %% 는 값을 쓰지 않는 빈칸이다
const parts = computed(() => {
  const { text, vals, ask } = blank.value
  let hole = 0
  let val = 0
  return text.split(/(%[a-z%])/).filter(Boolean).map((text) => {
    const kind = text.length === 2 && text[0] === '%' ? KIND[text[1]] : undefined
    if (!kind) return { text }
    const v: Val = kind === 'pct' ? { value: '%' } : vals[val++]
    const full = hole++ < put.value
    if (ask) return { text: full ? text : '?', kind: full ? kind : 'ask', v, full }
    return { text: full ? v.show ?? v.value : text, kind, v, full }
  })
})
const vals = computed(() => parts.value.filter(p => p.v?.name))
</script>

<template>
  <div class="blanks">
    <p class="blank-text">
      <!-- 글자가 바뀐 빈칸은 새로 그려져, 채운 값이 말풍선과 함께 떠오른다 -->
      <template v-for="(p, i) in parts" :key="`${i}|${p.text}`">
        <i v-if="p.kind" class="hole" :class="[p.kind, { full: p.full, red: p.full && p.v.tone === 'red' }]">{{ p.text }}</i>
        <span v-else>{{ p.text }}</span>
      </template>
    </p>
    <div class="blank-vals">
      <div v-for="p in vals" :key="p.v.name" class="val" :class="p.v.kind ?? p.kind"><small>{{ p.v.name }}</small><b>{{ p.v.value }}</b></div>
    </div>
  </div>
</template>
