<script setup lang="ts">
// 하나 고르기. 여러 후보를 큰 칸으로 늘어놓고, 클릭하면 고른 칸(pick)만 강조색으로 채워지며 나머지는 흐려진다.
//   items: 후보 이름 배열(['default', 'seriph', …]) 또는 쉼표로 나눈 글.  pick: 고를 후보 이름
//   lead:  위의 작은 줄.  note: 고른 뒤 아래에 크게 나오는 한 줄(왜 이것인지).  color: 강조색. yellow(기본) | py | ai | ok … 또는 CSS 색
import { computed } from 'vue'
import { accent } from '../accent'
const props = withDefaults(defineProps<{ items: string[] | string; pick: string; lead?: string; note?: string; color?: string }>(), { color: 'yellow' })
const list = computed(() => (Array.isArray(props.items) ? props.items : props.items.split(',')).map(s => s.trim()))
const c = computed(() => accent(props.color))
</script>

<template>
  <div class="pick cx" :style="{ '--c': c }">
    <div v-if="lead" class="cx-lead">{{ lead }}</div>
    <div class="pick-row">
      <div v-for="it in list" :key="it" class="pick-item" :class="{ chosen: it === pick }">{{ it }}</div>
    </div>
    <div v-click class="pick-on cx-rise"><div v-if="note" class="pick-note">{{ note }}</div></div>
  </div>
</template>
