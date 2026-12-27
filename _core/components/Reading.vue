<!-- 책 한 권을 읽는 쪽. 왼쪽에 그림, 오른쪽에는 클릭마다 한 가지 글만 보인다(쪽 프런트매터 clicks: 5).
  0 이야기(volume · title · verse) · 1 원문(source · sounds · hanja) · 2 소식(news) · 3 주의(caution) · 4 행운 물건(item · itemName) · 5 마지막 문장(last)
  verse · news · caution · last 의 줄은 「 / 」로 나눈다. hanja 와 sounds 는 한 글자씩 짝을 이룬다
  art: tools/book_art.py 가 책의 기울기에 맞춰 구운 그림 주소 · item: 물건 그림 주소 · moves · loop: 그림 안의 움직임(Moves.vue 머리 주석)
  newsLabel · newsHeading · cautionHeading · itemLabel: 쪽마다 같은 작은 제목. 바꾸고 싶을 때만 준다
  data-box: 글마다 붙은 이름. 바깥 도구가 글의 자리를 재는 데 쓰므로 바꾸지 않는다 -->
<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import desk from '../assets/book/desk.webp'
import Moves, { type Move } from './Moves.vue'
import '../styles/book.css'

const props = withDefaults(defineProps<{
  volume: string; title: string; verse: string
  source: string; hanja: string; sounds: string
  news: string; caution: string
  item: string; itemName: string
  last: string
  art: string; moves: Move[]; loop?: number
  newsLabel?: string; newsHeading?: string; cautionHeading?: string; itemLabel?: string
}>(), { newsLabel: '서가의 창작 풀이', newsHeading: '뜻밖의 소식', cautionHeading: '주의할 마음', itemLabel: '행운 물건' })

const { $clicks } = useSlideContext()
const mask = computed(() => ({ maskImage: `url("${props.art}")`, webkitMaskImage: `url("${props.art}")` }))
const lines = (text: string) => text.split(' / ')
</script>

<template>
  <div class="st-book full u-reading">
    <img class="full" :src="desk" alt="">
    <img class="full" :src="art" alt="">
    <div class="full u-window" :style="mask"><Moves :moves="moves" :loop="loop" :picture="art" /></div>
    <div class="u-page">
      <div class="u-face" :class="{ on: $clicks === 0 }">
        <div class="u-volume" data-box="volume">{{ volume }}</div>
        <div class="u-title" data-box="title">{{ title }}</div>
        <div class="u-verse"><div v-for="(line, i) in lines(verse)" :key="i" :data-box="`verse-${i + 1}`">{{ line }}</div></div>
      </div>
      <div class="u-face" :class="{ on: $clicks === 1 }">
        <div class="u-label" data-box="source">{{ source }}</div>
        <div class="u-sounds"><span v-for="(sound, i) in sounds" :key="i" :data-box="`sound-${i}`">{{ sound }}</span></div>
        <div class="u-hanja"><span v-for="(letter, i) in hanja" :key="i" :data-box="`hanja-${i}`">{{ letter }}</span></div>
      </div>
      <div class="u-face" :class="{ on: $clicks === 2 }">
        <div class="u-label u-news-label" data-box="news-label">{{ newsLabel }}</div>
        <div class="u-heading" data-box="news-heading">{{ newsHeading }}</div>
        <div class="u-big"><div v-for="(line, i) in lines(news)" :key="i" :data-box="`news-${i + 1}`">{{ line }}</div></div>
      </div>
      <div class="u-face" :class="{ on: $clicks === 3 }">
        <div class="u-heading" data-box="caution-heading">{{ cautionHeading }}</div>
        <div class="u-big"><div v-for="(line, i) in lines(caution)" :key="i" :data-box="`caution-${i + 1}`">{{ line }}</div></div>
      </div>
      <div class="u-face" :class="{ on: $clicks === 4 }">
        <div class="u-label u-item-label" data-box="item-label">{{ itemLabel }}</div>
        <img class="u-item" :src="item" :alt="itemName" data-box="item">
        <div class="u-item-name" data-box="item-name">{{ itemName }}</div>
      </div>
      <div class="u-face u-last" :class="{ on: $clicks >= 5 }"><div v-for="(line, i) in lines(last)" :key="i" :data-box="`last-${i + 1}`">{{ line }}</div></div>
    </div>
  </div>
</template>

<style scoped>
.u-window{-webkit-mask-size:100% 100%;mask-size:100% 100%}
.u-page{position:absolute;left:663px;top:44px;width:462px;height:560px;font-family:'Gowun Batang',serif;color:#1c140c;text-align:center;mix-blend-mode:multiply}
.u-face{position:absolute;inset:0;opacity:0;transition:opacity .4s}
.u-face.on{opacity:1}
.u-face>*{position:absolute;left:0;right:0}
.u-label{top:52px;font-size:20px;line-height:1.5;color:#7a5530;letter-spacing:.04em}
.u-volume{top:86px;font:34px/1 'Yuji Boku';color:#a3231d}
.u-title{top:138px;font-size:54px;font-weight:700;line-height:1.3}
.u-verse{top:238px;font-size:27px;font-weight:700;line-height:1.75;color:#33251a}
.u-sounds,.u-hanja{display:flex}
.u-sounds{top:119px}
.u-sounds span{flex:1;font-size:24px;font-weight:700;line-height:1;color:#5b3f26}
.u-face>.u-sounds,.u-face>.u-hanja{left:-5px;right:-5px}
.u-hanja{top:166px}
.u-hanja span{flex:1;font:118px/1.24 'Yuji Boku';color:#14100b}
.on .u-hanja{animation:write 1.5s .3s both}
.u-news-label{top:66px}
.u-heading{top:104px;font-size:46px;font-weight:700;line-height:1.3;color:#a3231d}
.u-big{top:184px;font-size:37px;font-weight:700;line-height:1.55}
.u-item-label{top:40px;font-size:26px;font-weight:700;color:#a3231d}
.u-face>.u-item{top:88px;left:50%;right:auto;height:240px;max-width:300px;object-fit:contain;transform:translateX(-50%)}
.u-item-name{top:338px;font-size:38px;font-weight:700;line-height:1.4}
.u-last>*{position:static}
.u-last{display:flex;flex-direction:column;justify-content:center;padding-bottom:40px;font-size:56px;font-weight:700;line-height:1.6}
@keyframes write{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}
</style>
