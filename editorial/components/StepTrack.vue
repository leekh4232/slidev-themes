<script setup lang="ts">
// 진행 단계 막대: 단계마다 상태(done · now · todo)를 칠하고, 아래에 판정 · 날짜 · 메모를 쌓는다
defineProps<{
  steps: { name: string; state?: 'done' | 'now' | 'todo'; kicker?: string; verdict?: string; date?: string; text?: string | string[] }[]
  title?: string; note?: string
}>()
</script>

<template>
  <figure class="ed-steptrack" :style="{ '--n': steps.length }">
    <figcaption v-if="title" class="ed-steptrack-title">{{ title }}</figcaption>
    <div class="track">
      <div v-for="(s, i) in steps" :key="i" class="cell" :class="s.state ?? 'todo'" :style="{ '--k': i }">
        <div class="bar"><span class="no">{{ String(i + 1).padStart(2, '0') }}</span><span v-if="s.kicker" class="kicker">{{ s.kicker }}</span></div>
        <div class="body">
          <b class="name">{{ s.name }}</b>
          <span v-if="s.verdict" class="verdict">{{ s.verdict }}</span>
          <span v-if="s.date" class="date">{{ s.date }}</span>
          <ul v-if="Array.isArray(s.text)"><li v-for="(t, j) in s.text" :key="j">{{ t }}</li></ul>
          <p v-else-if="s.text">{{ s.text }}</p>
        </div>
      </div>
    </div>
    <div v-if="note" class="ed-steptrack-note">{{ note }}</div>
  </figure>
</template>
