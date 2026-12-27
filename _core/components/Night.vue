<!-- 책 이야기의 여는 쪽 · 닫는 쪽. 화면을 채운 그림의 어두운 왼쪽에 글을 놓는다.
  art: study(달빛 서재) | closed(닫은 책과 등불) | 직접 불러온 그림 주소 · top: 글이 시작되는 높이(px) · moves: 움직임(Moves.vue 머리 주석)
  글은 슬롯에 u-night-name · u-brand · u-date · u-subtitle(여는 쪽), u-end-title · u-end-line · u-end-source(닫는 쪽) 클래스로 쓴다(_core/styles/book.css) -->
<script setup lang="ts">
import study from '../assets/book/study.webp'
import closed from '../assets/book/closed.webp'
import Moves, { type Move } from './Moves.vue'
import '../styles/book.css'

defineProps<{ art: string; moves: Move[]; top: number }>()
const SCENES: Record<string, string> = { study, closed }
</script>

<template>
  <div class="st-book full u-night">
    <img class="full" :src="SCENES[art] ?? art" alt="">
    <Moves :moves="moves" />
    <div class="u-words" :style="{ top: `${top}px` }"><slot /></div>
  </div>
</template>
