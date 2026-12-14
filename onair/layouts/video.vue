<!-- 동영상(시연 · 화면 녹화)이 한 쪽을 가득 채우는 쪽. 쪽 프런트매터
  clip: 영상 경로(덱 옆 public/ 에 두고 /clips/x.mp4. src 는 Slidev 가 다른 md 를 불러오는 데 쓰므로 clip 으로 적는다)
  start · end: 재생 구간(초) · muted: false 면 소리 켬 · loop: false 면 한 번만 · contain: 잘라내지 않기 · poster: 첫 화면 그림
  head: 영상 위에 겹치는 단계별 제목 · series · part · label · badge: 상단 바
  title · note · tag · tagTop: 아래 어두운 띠의 제목 · 설명 · 오른쪽 딱지 · 딱지 위 작은 글
  본문(슬롯)은 영상 위에 화면(1280×720) 좌표로 겹쳐 그린다(Cursor · Stamp 로 짚어 주기). 영상 위라서 밝은 테마에서도 어두운 색을 쓴다 -->
<script setup>
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { useDeckOptions } from '../deck'
useDeckOptions()
const { $frontmatter: fm, $page, $nav } = useSlideContext()
const bar = computed(() => fm.series || fm.part || fm.label || fm.badge)
</script>
<template>
  <div class="slidev-layout onair oa-video" :class="{ 'no-bar': !bar }">
    <Clip class="oa-full" :src="fm.clip" :start="fm.start ?? 0" :end="fm.end" :muted="fm.muted ?? true" :loop="fm.loop ?? true" :contain="fm.contain" :poster="fm.poster"
      :title="fm.title" :note="fm.note" :tag="fm.tag" :tag-top="fm.tagTop" />
    <div v-if="fm.head" class="oa-head-wrap"><StepHead /></div>
    <SeriesBar />
    <div class="oa-over"><slot /></div>
    <div class="oa-no">{{ $page }} / {{ $nav.total }}</div>
  </div>
</template>
