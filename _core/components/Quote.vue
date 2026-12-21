<script setup lang="ts">
// 큰 인용. 누군가의 말 · 글 한 줄을 화면을 채우게 크게 보여 주고 출처를 위에 색 띠로 단다. 따옴표는 원고에 그대로 적는다.
//   슬롯 안 <b> 는 강조색 글자, <mark> 는 강조색 띠(<mark v-click> 이면 클릭 때 칠해진다)
//   from:  출처(「개발자가 X에 쓴 글」처럼 누가 · 어디서).  color: 왼쪽 막대 · 출처 띠 · 강조색. py(기본) | ai | ok | yellow | warn | danger | muted 또는 CSS 색
import { computed } from 'vue'
import { accent } from '../accent'
const props = withDefaults(defineProps<{ from?: string; color?: string }>(), { color: 'py' })
const c = computed(() => accent(props.color))
</script>

<template>
  <figure class="bigquote cx" :style="{ '--c': c }">
    <figcaption v-if="from" class="bigquote-from">{{ from }}</figcaption>
    <blockquote class="bigquote-text"><slot /></blockquote>
  </figure>
</template>
