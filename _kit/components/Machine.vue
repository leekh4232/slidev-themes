<!-- 함수 기계. 1단계 입력 → 2단계 계산 → 3단계 출력. name: 함수 이름 · rule: 계산식 · input · calc: 값을 넣은 식 · output -->
<script setup lang="ts">
import { useStep } from '../step'

defineProps<{ name: string; rule: string; input: string; calc: string; output: string }>()
const click = useStep()
</script>

<template>
  <div class="machine">
    <div class="ball" :class="{ off: click < 1, on: click === 1, long: input.length > 3 }"><small>입력</small>{{ input }}</div>
    <span class="arrow">➜</span>
    <div class="box">
      <b>{{ name }}</b>
      <span :key="click < 2 ? rule : calc">{{ click < 2 ? rule : calc }}</span>
    </div>
    <span class="arrow">➜</span>
    <div class="ball out" :class="{ off: click < 3, on: click === 3, long: output.length > 3 }"><small>출력</small>{{ output }}</div>
  </div>
</template>
