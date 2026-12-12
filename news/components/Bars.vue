<!-- 가로 막대. rows: [이름, 값, 표시할 글, 색, 막대 안 글], max: 끝 값, full: 회색 바탕, side: 이름을 왼쪽에 -->
<script setup>
defineProps({ rows: Array, max: Number, full: Boolean, side: Boolean })
const C = { yel: '#ffcd33', gray: '#dadee6', red: '#e03131', grn: '#22944e' }
</script>
<template>
  <div class="bars" :class="{ side }">
    <div v-for="(r, i) in rows" :key="i" class="bar">
      <div class="t">{{ r[0] }}</div>
      <div class="l">
        <div class="track" :class="{ full }"><div class="f" :style="{ width: (r[1] / max) * 100 + '%', background: C[r[3]], animationDelay: i * 0.25 + 's' }">{{ r[4] }}</div></div>
        <div class="v" :class="{ red: r[3] === 'red', grn: r[3] === 'grn' }">{{ r[2] }}</div>
      </div>
    </div>
  </div>
</template>
