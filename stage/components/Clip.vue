<!-- 동영상. 이 쪽이 화면에 나오면 start초부터 재생하고, 넘기면 멈추고 되감는다. layout: screen 도 이 컴포넌트로 그린다.
  <Clip src="/clips/demo.mp4" :start="2" :end="8" />
  src: 덱 옆 public/ 폴더 기준 경로(/clips/demo.mp4) · start · end: 재생 구간(초) · muted: 소리 끔(기본) · loop: 구간 반복(기본) · contain: 잘라내지 않기 -->
<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
const props = defineProps({ src: String, start: { type: Number, default: 0 }, end: Number, muted: { type: Boolean, default: true }, loop: { type: Boolean, default: true }, contain: Boolean })
const v = ref(null)
const { currentPage } = useNav()
const { $page, $renderContext } = useSlideContext()
const live = computed(() => ['slide', 'presenter'].includes($renderContext?.value ?? 'slide') && currentPage.value === $page.value)
function rewind() { const el = v.value; if (el) { try { el.currentTime = props.start } catch (e) {} } }
function sync(on) {
  const el = v.value; if (!el) return
  if (on) { rewind(); el.play().catch(() => { el.muted = true; el.play().catch(() => {}) }) } else { el.pause(); rewind() }
}
function tick() { const el = v.value; if (el && props.end !== undefined && el.currentTime >= props.end) { if (props.loop) el.currentTime = props.start; else el.pause() } }
function ended() { if (props.loop && live.value) { rewind(); v.value?.play().catch(() => {}) } }
watch(live, sync)
onMounted(() => { const el = v.value; if (!el) return; el.addEventListener('loadedmetadata', () => sync(live.value), { once: true }); if (el.readyState >= 1) sync(live.value) })
onBeforeUnmount(() => v.value?.pause())
</script>
<template>
  <div class="clip" :class="{ contain }"><video ref="v" :src="src" :muted="muted" playsinline preload="auto" @timeupdate="tick" @ended="ended" /></div>
</template>
