<!-- 진행자 칸.
  <Host talk name="진행자" />                         기본 그림: 동그란 틀 안의 사람 아이콘(둥근 머리 · 어깨). talk: 살짝 들썩임
  <Host src="/host/me.png" name="진행자" />           내 캐릭터 그림(public/ 폴더 기준 경로. png · webp · gif, 바탕이 투명하면 좋음)
  <Host src="/host/talking.mp4" name="진행자" />      립싱크 영상(mp4 · webm). 쪽과 상관없이 소리 없이 반복 재생
  <Host camera name="진행자" />                       웹캠 실시간 영상을 동그란 틀에 보임(덱에서는 머리말 hostCamera: true)
  mirror: 좌우 뒤집기 · bare: 테두리와 바탕 없이 그림만
  camera: 이 쪽이 발표 화면에 나와 있을 때만 카메라(영상만)를 켜고, 나가면 끈다. 늘 거울처럼 뒤집어 보이고 mirror 와 상관없다.
    내보내기 · 인쇄 · 개요 · 발표자 창 · 권한 거부 · 장치 없음 · http 주소에서는 src 또는 사람 아이콘으로 보인다 -->
<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
import { acquireCamera, releaseCamera } from '../camera'
const props = defineProps({ src: String, name: String, talk: Boolean, mirror: Boolean, bare: Boolean, camera: Boolean })
const isVideo = computed(() => /\.(mp4|webm|mov)(\?|#|$)/i.test(props.src ?? ''))
const { currentPage, isPrintMode } = useNav()
const { $page, $renderContext } = useSlideContext()
// Slidev 는 앞뒤 쪽을 미리 만들어 두므로, 발표 화면(slide)의 지금 쪽일 때만 켠다
const live = computed(() => props.camera && ($renderContext?.value ?? 'slide') === 'slide' && !isPrintMode.value && currentPage.value === $page.value)
const stream = ref(null)
let held = false
function drop() { if (held) { held = false; releaseCamera() } }
watch(live, async on => {
  if (!on) { stream.value = null; drop(); return }
  held = true
  const s = await acquireCamera()
  if (held) stream.value = s
}, { immediate: true })
onBeforeUnmount(drop)
</script>
<template>
  <div class="host" :class="{ talk, mirror, bare }">
    <div class="host-art">
      <div v-if="stream || !src" class="host-face">
        <video v-if="stream" class="cam" :srcObject="stream" autoplay muted playsinline />
        <svg v-else viewBox="0 0 200 200" role="img" :aria-label="name ?? '진행자'">
          <!-- 그라데이션 · clipPath 는 id 가 겹치고 숨은 쪽에서 안 그려질 수 있어 쓰지 않는다. 바탕과 동그란 틀은 .host-face 가 맡는다 -->
          <path d="M24 210 C 24 150, 58 126, 100 126 C 142 126, 176 150, 176 210 Z" fill="#1f9e63" />
          <path d="M40 210 C 44 162, 70 142, 100 142 C 130 142, 156 162, 160 210 Z" fill="#35c786" opacity=".5" />
          <circle cx="100" cy="80" r="40" fill="#2fc27c" />
          <ellipse cx="88" cy="64" rx="20" ry="11" fill="#fff" opacity=".45" />
        </svg>
      </div>
      <video v-else-if="isVideo" :src="src" autoplay muted loop playsinline />
      <img v-else :src="src" :alt="name ?? ''" />
    </div>
    <Chip v-if="name" class="host-name" kind="grn" dot>{{ name }}</Chip>
  </div>
</template>
