<!-- 낱개 그림. n: 전체 수, cols: 한 줄 수, size: 크기, color: 칠할 색, off: 회색으로 둘 번호, mark: 안에 넣을 글자 -->
<script setup>
const p = defineProps({ n: Number, cols: Number, size: { type: Number, default: 34 }, color: { type: String, default: '#dadee6' }, off: { type: Array, default: () => [] }, mark: String, lite: Boolean })
</script>
<template>
  <div class="dots" :class="{ lite }" :style="{ gridTemplateColumns: `repeat(${cols}, ${size}px)` }">
    <i v-for="k in n" :key="k" :style="{ height: size * (lite ? 0.86 : 1) + 'px', fontSize: size * 0.38 + 'px', background: off.includes(k) ? '#dadee6' : color, animationDelay: (k / n) * 0.8 + 's' }">{{ mark }}</i>
  </div>
</template>
