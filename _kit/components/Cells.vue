<!-- 크기를 칸 수로 견준다. 첫 줄은 처음부터 보이고, 클릭할 때마다 한 줄씩 더 나타난다.
  rows: [{ name: int, cells: 4, note: 4바이트 }]   cells 는 칸 수, 또는 칸마다 적을 글자 배열 -->
<script setup lang="ts">
import { computed } from 'vue'
import { inline, useStep } from '../step'

const props = defineProps<{ rows: { name: string; cells: number | string[]; note?: string }[] }>()
const click = useStep()
const list = computed(() => props.rows.map(r => ({ ...r, cells: Array.isArray(r.cells) ? r.cells : Array(r.cells).fill('') })))
</script>

<template>
  <div class="cells" :style="{ '--cell': `${Math.min(56, Math.floor(350 / rows.length) - 14)}px` }">
    <div v-for="(r, i) in list" :key="i" class="cells-row" :class="{ off: click < i, on: click === i }">
      <b>{{ r.name }}</b>
      <div><i v-for="(c, j) in r.cells" :key="j">{{ c }}</i></div>
      <span v-html="inline(r.note)" />
    </div>
  </div>
</template>
