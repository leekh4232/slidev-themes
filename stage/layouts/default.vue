<!-- 기본 쪽: 위 단계별 제목 + 가운데 흰 보드(1000×500, 안의 좌표는 이 크기 기준 px) + 왼쪽 아래 픽셀 로봇.
  쪽 프런트매터
    clicks: 이 쪽의 단계 수. 컴포넌트의 at · 배열 값은 이 단계 번호(0 = 쪽에 들어선 처음)로 움직인다
    head: 제목. 글 하나 또는 단계별 배열. **초록** · *주황* 강조
    camera: 보드 안 화면의 확대. '배율 x y' 글 하나 또는 단계별 배열(예: ['1', '1.5 20% 40%'])
    bot: true 면 왼쪽 아래 픽셀 로봇 · mood: 로봇 표정(글 하나 또는 단계별 배열) · botTag: 로봇 아래 이름표
    board: false 면 흰 보드 없이 어두운 바탕에 바로 그린다 -->
<script setup>
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { useStep, mark } from '../step'
const { $frontmatter: fm, $page, $nav } = useSlideContext()
const { pick } = useStep()
const head = computed(() => pick(fm.head))
const cam = computed(() => {
  const c = pick(fm.camera)
  if (!c) return { transform: 'scale(1)' }
  const [s, x = '50%', y = '50%'] = String(c).trim().split(/\s+/)
  return { transform: `scale(${s})`, transformOrigin: `${x} ${y}` }
})
</script>
<template>
  <div class="slidev-layout stage" :class="{ 'has-bot': fm.bot, 'no-board': fm.board === false }">
    <div class="stg-head-wrap">
      <Transition name="stg-head" mode="out-in">
        <h1 v-if="head" :key="head" class="stg-head" v-html="mark(head)" />
      </Transition>
    </div>
    <div class="stg-board"><div class="stg-cam" :style="cam"><slot /></div></div>
    <Bot v-if="fm.bot" class="stg-bot" :mood="fm.mood" :tag="fm.botTag" />
    <div class="stg-no">{{ $page }} / {{ $nav.total }}</div>
  </div>
</template>
