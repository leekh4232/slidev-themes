<!-- 그림 고르기 쪽. 바탕 그림에 그려진 책 다섯 권의 빈 판에 그림을 넣고, 클릭하면 번호가 나타난다(쪽 프런트매터 clicks: 1).
  words: 위에 적을 글 · books: 다섯 권의 [그림 주소, 적을 이름, 그림에서 보일 곳(가로 %)]. 책의 자리가 바탕 그림에 맞춰져 있어 늘 다섯 권이다 -->
<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import shelf from '../assets/book/shelf.webp'
import Moves from './Moves.vue'
import '../styles/book.css'

defineProps<{ words: string; books: [string, string, number][] }>()
const { $clicks } = useSlideContext()
// 바탕 그림의 빈 판: 왼쪽, 너비, 기울기
const PANELS = [[130, 160, -1.1], [354, 160, -0.5], [571, 158, -0.1], [792, 157, 0.2], [1011, 161, 0.7]]
</script>

<template>
  <div class="st-book full u-shelf">
    <img class="full" :src="shelf" alt="">
    <Moves :moves="[{ kind: 'glow', at: [26, 330, 170] }, { kind: 'glow', at: [1256, 330, 170] }]" />
    <div class="u-words" data-box="words">{{ words }}</div>
    <div v-for="([picture, name, focus], i) in books" :key="name" class="u-book" :style="{ left: `${PANELS[i][0]}px`, width: `${PANELS[i][1]}px` }">
      <div class="u-picture" :data-box="`cover-${i + 1}`" :style="{ backgroundImage: `url('${picture}')`, backgroundPosition: `${focus}% 50%`, transform: `skewX(${PANELS[i][2]}deg)` }" />
      <div class="u-name" :data-box="`name-${i + 1}`">{{ name }}</div>
      <div class="u-number" :class="{ on: $clicks >= 1 }" :data-box="`number-${i + 1}`">{{ i + 1 }}</div>
    </div>
  </div>
</template>

<style scoped>
.u-shelf{font-family:'Gowun Batang',serif;text-align:center}
.u-words{position:absolute;top:88px;left:0;right:0;font-size:46px;font-weight:700;line-height:1.3;color:#ffe9b0;text-shadow:0 3px 14px #000}
.u-book{position:absolute;top:222px;height:247px}
.u-picture{position:absolute;inset:7px;background-size:cover;box-shadow:0 0 0 1.5px #5b3f2699,inset 0 0 14px #0006}
.u-name{position:absolute;top:256px;left:-20px;right:-20px;font-size:26px;font-weight:700;line-height:1.5;color:#ffedc2;text-shadow:0 2px 5px #000c}
.u-number{position:absolute;top:-58px;left:50%;width:62px;height:62px;margin-left:-31px;border-radius:50%;background:#8e1a18;color:#ffe9b0;border:2px solid #e9bb6b;font-size:36px;font-weight:700;line-height:57px;box-shadow:0 3px 12px #000a;opacity:0;transition:opacity 1s}
.u-number.on{opacity:1}
</style>
