<script setup lang="ts">
// 길이 비교. 두세 가지를 아주 굵은 막대로 맞대어 차이를 한눈에 보인다. 줄마다 클릭할 때 막대가 왼쪽부터 자라며 나온다.
//   rows:  [{ label: '예전', value: 100, text: '몇 달 ~ 몇 년', color: 'muted' }, …]. value 는 가장 큰 값에 대한 비율로 그린다
//          color 는 py(기본) | ai | ok | yellow | warn | danger | muted 또는 CSS 색. text 는 막대가 절반 이상이면 막대 안, 짧으면 막대 오른쪽에 크게 둔다
//   title: 위의 작은 줄(무엇을 비교하는지)
import { computed } from 'vue'
import { accent } from '../accent'
type Row = { label: string; value: number; text?: string; color?: string }
const props = defineProps<{ rows: Row[]; title?: string }>()
const max = computed(() => Math.max(...props.rows.map(r => Number(r.value) || 0), 1))
const bars = computed(() => props.rows.map(r => {
  const ratio = (Number(r.value) || 0) / max.value
  return { ...r, width: `${Math.max(ratio * 100, 2)}%`, inside: ratio >= 0.5, c: accent(r.color ?? 'py') }
}))
</script>

<template>
  <div class="versus cx">
    <div v-if="title" class="cx-lead">{{ title }}</div>
    <div v-for="(b, i) in bars" :key="i" v-click class="versus-row" :style="{ '--c': b.c }">
      <div class="versus-label">{{ b.label }}</div>
      <div class="versus-track">
        <div class="versus-bar" :style="{ width: b.width }"><span v-if="b.inside">{{ b.text }}</span></div>
        <span v-if="!b.inside && b.text" class="versus-text">{{ b.text }}</span>
      </div>
    </div>
  </div>
</template>
