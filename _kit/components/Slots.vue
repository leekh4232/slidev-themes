<!-- 글자가 놓이는 칸. 한 칸에 한 글자씩 놓아 자리수, 채운 0, 키보드로 들어온 글자를 보여 준다. 쪽 본문에 <Slots /> 로 놓고 내용은 steps 에 적는다.
  steps[].slots: [{ name: '%5d', text: '  100', pad: 2, kind: int, note: '다섯 칸' }]   다시 적을 때까지 이어진다
    text: 글자마다 한 칸, 빈칸은 비어 있는 칸. 한 칸에 두 글자가 들어가면 배열로(['A', '\n'])
    pad: 앞에서부터 자리를 채우려고 넣은 칸의 수 · gone: 앞에서부터 이미 꺼내 간 칸의 수
    kind: int(기본) · real · char · str · tone: red(문제) -->
<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { inline, lastWith, useStep } from '../step'

type Row = { name?: string; text: string | string[]; pad?: number; gone?: number; kind?: string; tone?: string; note?: string }
const { $frontmatter: fm } = useSlideContext()
const click = useStep()
const rows = computed<Row[]>(() => lastWith<{ slots?: Row[] }>(fm.steps, click.value, 'slots')?.slots ?? [])
</script>

<template>
  <div class="slots">
    <!-- 내용이 바뀐 줄만 새로 그려져 말풍선과 함께 떠오른다 -->
    <div v-for="(r, i) in rows" :key="`${i}|${JSON.stringify(r)}`" class="slots-row" :class="[r.kind ?? 'int', r.tone]">
      <b v-if="r.name">{{ r.name }}</b>
      <div><i v-for="(c, j) in [...r.text]" :key="j" :class="{ 'is-empty': c === ' ', 'is-pad': j < (r.pad ?? 0), 'is-gone': j < (r.gone ?? 0) }">{{ c }}</i></div>
      <span v-if="r.note" v-html="inline(r.note)" />
    </div>
  </div>
</template>

<style>
.kit-main .ct + .slots { margin-top: 22px; }
.slots { display: grid; gap: 14px; justify-content: center; justify-items: start; }
.slots-row { --c: #7fd6ff; display: flex; align-items: center; gap: 18px; }
.slots-row.real { --c: #7df0b8; }
.slots-row.char { --c: var(--sun); }
.slots-row.str { --c: #ffa9cb; }
.slots-row.red { --c: #ff9aa8; }
.kit .slots-row b { min-width: 118px; text-align: right; font: 700 24px/1.2 var(--code); }
.slots-row div { display: flex; gap: 5px; }
.slots-row i { display: grid; place-items: center; width: 46px; height: 50px; border: 3px solid var(--ink); border-radius: 9px; background: var(--c); color: var(--ink); font: 700 26px/1 var(--code); }
.slots-row i.is-pad { background: #c9bcff; }
.slots-row i.is-empty { border: 3px dashed #8b93b3; background: none; }
.slots-row i.is-gone { opacity: 0.28; }
.slots-row span { min-width: 96px; font: 400 23px/1.25 var(--round); }
.kit .slots-row span code { padding: 0; border: 0; background: none; color: inherit; font-family: var(--code); }
.kit.moved .slots-row { animation: lecture-rise var(--beat) var(--ease) backwards; }
</style>
