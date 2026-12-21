<script setup lang="ts">
// 핵심 한 줄. 슬라이드의 결론을 왼쪽 세로 막대와 함께 굵고 크게 적는다. hossam 에서는 슬라이드의 마지막 블록으로 두면 남은 높이를 건너뛰어 맨 아래에 붙는다(hossam/styles/lecture.css).
//   color: 막대 색. py(기본) | vi | ai | ok | yellow | warn | danger | muted 또는 CSS 색
// lab 테마(html.st-tint)는 옅은 그라디언트 면 상자(맨 아래 규칙).
import { computed } from 'vue'
import { accent } from '../accent'
const props = withDefaults(defineProps<{ color?: string }>(), { color: 'py' })
const c = computed(() => accent(props.color))
</script>

<template>
  <p class="core" :style="{ '--c': c }"><slot /></p>
</template>

<style scoped>
:where(html:not(.st-tint)) .core { margin: 0.6rem 0; padding: 0.15rem 0 0.15rem 0.9rem; border-left: 5px solid var(--c); font-size: 1.2rem; font-weight: 700; line-height: 1.4; color: var(--heading); }
</style>

<style>
/* lab 모양(html.st-tint): 옅은 색 면 상자. 위 scoped 규칙은 이 모양에서 빠진다 */
html.st-tint .slidev-layout .core {
  position: relative;
  margin: 0.6rem 0 0;
  padding: 0.85rem 1.2rem 0.85rem 1.5rem;
  font-size: 1.18rem;
  font-weight: 650;
  line-height: 1.45;
  color: var(--heading);
  background: linear-gradient(90deg, color-mix(in srgb, var(--c) 14%, transparent), color-mix(in srgb, var(--c) 3%, transparent));
  border: 1px solid color-mix(in srgb, var(--c) 24%, transparent);
  border-radius: var(--r);
}
html.st-tint .slidev-layout .core::before {
  content: "";
  position: absolute;
  left: 0.6rem;
  top: 0.75rem;
  bottom: 0.75rem;
  width: 4px;
  border-radius: 0;
  background: var(--c);
}
</style>
