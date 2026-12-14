<!-- 실제 화면 녹화가 한 쪽을 가득 채우는 쪽. 위에 단계별 제목(head)을 겹쳐 쓸 수 있다.
  clip: 영상 경로(덱 옆 public/ 에 두고 /clips/x.mp4. src 는 Slidev 가 다른 md 를 불러오는 데 쓰므로 clip 으로 적는다) · start · end: 재생 구간(초) · muted: false 면 소리 켬 · loop: false 면 한 번만
  본문(슬롯)은 영상 위에 겹쳐 그린다(Cursor · Stamp 로 짚어 주기) -->
<script setup>
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { useStep, mark } from '../step'
const { $frontmatter: fm, $page, $nav } = useSlideContext()
const { pick } = useStep()
const head = computed(() => pick(fm.head))
</script>
<template>
  <div class="slidev-layout stage screen">
    <Clip class="stg-screen" :src="fm.clip" :start="fm.start ?? 0" :end="fm.end" :muted="fm.muted ?? true" :loop="fm.loop ?? true" />
    <div v-if="head" class="stg-head-wrap over">
      <Transition name="stg-head" mode="out-in"><h1 :key="head" class="stg-head" v-html="mark(head)" /></Transition>
    </div>
    <div class="stg-screen-over"><slot /></div>
    <div class="stg-no">{{ $page }} / {{ $nav.total }}</div>
  </div>
</template>
