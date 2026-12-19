<script setup lang="ts">
// 바로잡기. 흔한 오해(wrong)를 먼저 보이고, 클릭하면 그 위에 빨간 X 가 크게 그어지고, 다음 클릭에 맞는 말(right 또는 슬롯)이 ✓ 와 함께 크게 나온다.
//   lead:  위의 작은 줄(무엇에 대한 말인지).  wrong: X 를 그을 말(짧게).  right: 맞는 말(슬롯을 주면 슬롯이 우선, 슬롯 안 <b> · <mark> 강조)
//   color: 맞는 말의 색. ok(기본) | py | ai | yellow | warn | danger | muted 또는 CSS 색. X 는 늘 danger(빨강)
import { computed } from 'vue'
import { accent } from '../accent'
const props = withDefaults(defineProps<{ lead?: string; wrong: string; right?: string; color?: string }>(), { color: 'ok' })
const c = computed(() => accent(props.color))
</script>

<template>
  <div class="strike cx" :style="{ '--c': c }">
    <div v-if="lead" class="cx-lead">{{ lead }}</div>
    <div class="strike-wrong">{{ wrong }}<span v-click class="strike-x cx-pop" aria-hidden="true" /></div>
    <div v-click class="strike-right cx-big cx-rise"><span class="cx-check" aria-hidden="true">✓</span><slot>{{ right }}</slot></div>
  </div>
</template>
