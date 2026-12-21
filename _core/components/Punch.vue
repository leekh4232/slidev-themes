<script setup lang="ts">
// 한 방 문장. 개념의 핵심 한 마디를 화면을 꽉 채우게 크게 적는다(쪽 제목 없이 이것만 두는 쪽을 권한다).
//   슬롯 안 <b> 는 강조색 글자, <mark> 는 강조색 띠(형광펜). <mark v-click> 이면 클릭 때 띠가 왼쪽부터 칠해진다
//   lead:  위의 작은 줄(「그런데」 · 「이번 단원의 한 줄」처럼 큰 글을 받쳐 주는 말)
//   color: 강조색. yellow(기본) | py | ai | ok | warn | danger | muted 또는 CSS 색
//   size:  l(기본, 5.4rem · 한 줄 10자 안팎) | xl(8rem · 숫자나 두세 낱말)
//   fill:  쪽 전체를 강조색 면으로 덮고 글자는 먹색으로(분위기를 끊는 강조 · 파트 전환)
import { computed } from 'vue'
import { accent } from '../accent'
const props = withDefaults(defineProps<{ lead?: string; color?: string; size?: 'l' | 'xl'; fill?: boolean }>(), { color: 'yellow', size: 'l' })
const c = computed(() => accent(props.color))
</script>

<template>
  <div class="punch cx" :class="[size, { fill }]" :style="{ '--c': c }">
    <div v-if="lead" class="cx-lead">{{ lead }}</div>
    <div class="punch-main cx-big"><slot /></div>
  </div>
</template>
