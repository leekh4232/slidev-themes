<script setup lang="ts">
// 와플 차트. items: [{ label, value(0~100 %), text }] 마다 10 × 10 칸 가운데 value 칸을 칠한다. 「100명 가운데 몇 명」처럼 비율을 칸 수로 보여 준다.
// title, note. 나타날 때 칸이 왼쪽 위부터 차례로 채워진다(html.no-anim 이면 바로 채움).
defineProps<{ items: { label: string; value: number; text?: string }[]; title?: string; note?: string }>()
</script>

<template>
  <figure class="ed-waffle">
    <figcaption v-if="title" class="ttl">{{ title }}</figcaption>
    <div class="row" :style="{ '--cols': items.length }">
      <div v-for="(it, k) in items" :key="it.label" class="unit" :class="`c${k % 2}`">
        <div class="grid">
          <span v-for="n in 100" :key="n" :class="{ on: n <= Math.round(it.value) }" :style="{ '--n': n }" />
        </div>
        <div class="cap"><b>{{ it.value }}%</b><span>{{ it.label }}</span></div>
        <p v-if="it.text">{{ it.text }}</p>
      </div>
    </div>
    <div v-if="note" class="note">{{ note }}</div>
  </figure>
</template>
