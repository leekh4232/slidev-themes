<!-- 표지 · 마무리(간지는 section 레이아웃). 쪽 프런트매터
  head: 큰 제목. 글 하나 또는 단계별 배열(**초록** · *주황* 강조). 대신 본문에 # 제목을 써도 된다
  series · part · label · badge: 상단 바 · host · hostSrc · hostName · talk · hostCamera: 진행자 칸(기본 쪽보다 크다. default 레이아웃 주석 참고) · bot · mood · botTag: 픽셀 로봇
  head 만 쓰고 host 가 없으면 가운데 정렬, 그 밖에는 왼쪽 정렬 -->
<script setup>
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { useDeckOptions } from '../deck'
useDeckOptions()
const { $frontmatter: fm, $page, $nav } = useSlideContext()
const bar = computed(() => fm.series || fm.part || fm.label || fm.badge)
</script>
<template>
  <div class="slidev-layout onair cover" :class="{ 'no-bar': !bar, 'has-bot': fm.bot, mid: fm.head && !fm.host }">
    <SeriesBar />
    <div class="oa-main" :class="{ 'host-left': fm.host === 'left' }">
      <div class="oa-body"><StepHead /><slot /></div>
      <Host v-if="fm.host" :src="fm.hostSrc" :name="fm.hostName" :talk="fm.talk" :camera="fm.hostCamera" :mirror="fm.host === 'left'" />
    </div>
    <Bot v-if="fm.bot" class="oa-corner" :class="{ right: fm.host === 'left' }" :mood="fm.mood" :tag="fm.botTag" />
    <div class="oa-no">{{ $page }} / {{ $nav.total }}</div>
  </div>
</template>
