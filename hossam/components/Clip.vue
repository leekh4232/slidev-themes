<!-- onair 테마에서 가져옴(hossam 색 · 직각 규칙으로 다듬음). 동영상. 이 쪽이 화면에 나오면 start초부터 재생하고, 다른 쪽으로 넘기면 멈추고 되감는다. layout: video 도 이 컴포넌트로 그린다.
  <Clip src="/clips/demo.mp4" :start="2" :end="8" title="하단 제목" note="설명 한 줄" tag="비용 1/20" tag-top="API" />
  src: 영상 경로. 덱 옆 public/ 폴더에 두고 /clips/demo.mp4 처럼 / 로 시작해 적는다 · start · end: 재생 구간(초). end에 닿으면 loop면 start로, 아니면 멈춤
  muted: 소리 끔(기본 켬 → 녹음한 목소리와 섞이지 않게) · :muted="false"로 소리를 켠다
  loop: 구간 반복(기본 켬) · contain: 잘라내지 않고 영상 전체를 보임 · poster: 첫 화면 그림
  title · note · tag · tag-top: 아래 어두운 띠의 제목 · 설명 · 오른쪽 딱지 · 딱지 위 작은 글 -->
<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
const props = defineProps({
  src: String, start: { type: Number, default: 0 }, end: Number,
  muted: { type: Boolean, default: true }, loop: { type: Boolean, default: true }, contain: Boolean, poster: String,
  title: String, note: String, tag: String, tagTop: String,
})
const v = ref(null)
const { currentPage } = useNav()
const { $page, $renderContext } = useSlideContext()
// 발표 화면(slide)과 발표자 화면(presenter)에서만 재생한다. 목차 · 다음 쪽 미리보기 · 인쇄에서는 첫 장면에 멈춰 둔다
const live = computed(() => ['slide', 'presenter'].includes($renderContext?.value ?? 'slide') && currentPage.value === $page.value)
function rewind() { const el = v.value; if (el) { try { el.currentTime = props.start } catch (e) {} } }
function sync(on) {
  const el = v.value; if (!el) return
  if (on) { rewind(); el.play().catch(() => { el.muted = true; el.play().catch(() => {}) }) }
  else { el.pause(); rewind() }
}
function tick() {
  const el = v.value
  if (el && props.end !== undefined && el.currentTime >= props.end) { if (props.loop) el.currentTime = props.start; else el.pause() }
}
function ended() { if (props.loop && live.value) { rewind(); v.value?.play().catch(() => {}) } }
watch(live, sync)
onMounted(() => { const el = v.value; if (!el) return; el.addEventListener('loadedmetadata', () => sync(live.value), { once: true }); if (el.readyState >= 1) sync(live.value) })
onBeforeUnmount(() => v.value?.pause())
</script>
<template>
  <div class="oa-clip" :class="{ contain }">
    <video ref="v" :src="src" :poster="poster" :muted="muted" playsinline preload="auto" @timeupdate="tick" @ended="ended" />
    <div v-if="title || note || tag" class="clip-low">
      <div><div v-if="title" class="clip-title">{{ title }}</div><div v-if="note" class="clip-note">{{ note }}</div></div>
      <div v-if="tag" class="clip-tag"><small v-if="tagTop">{{ tagTop }}</small>{{ tag }}</div>
    </div>
  </div>
</template>
