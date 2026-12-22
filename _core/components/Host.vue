<!-- 진행자 칸.
  <Host talk name="진행자" />                         기본 그림(figure): person(기본) 동그란 틀 안의 사람 아이콘 · bunny 헤드폰 쓴 토끼(hossam 의 기본. setup/main.ts 의 skin.host. 입 · 눈 움직임 스타일은 _core/styles/onair-parts.css). talk: 살짝 들썩임
  <Host src="/host/me.png" name="진행자" />           내 캐릭터 그림(public/ 폴더 기준 경로. png · webp · gif, 바탕이 투명하면 좋음)
  <Host src="/host/talking.mp4" name="진행자" />      립싱크 영상(mp4 · webm). 쪽과 상관없이 소리 없이 반복 재생
  <Host camera name="진행자" />                       웹캠 실시간 영상을 동그란 틀에 보임(onair 덱에서는 머리말 hostCamera: true)
  mirror: 좌우 뒤집기 · bare: 테두리와 바탕 없이 그림만
  camera: 이 쪽이 발표 화면에 나와 있을 때만 카메라(영상만)를 켜고, 나가면 끈다. 늘 거울처럼 뒤집어 보이고 mirror 와 상관없다.
    내보내기 · 인쇄 · 개요 · 발표자 창 · 권한 거부 · 장치 없음 · http 주소에서는 src 또는 기본 그림으로 보인다 -->
<script setup>
import { computed, inject, onBeforeUnmount, ref, watch } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
import { acquireCamera, releaseCamera } from '../camera'
import { SKIN_KEY } from '../look'
import Pill from './Pill.vue'
const props = defineProps({ src: String, name: String, talk: Boolean, mirror: Boolean, bare: Boolean, camera: Boolean, figure: String })
const skin = inject(SKIN_KEY, {})
const art = computed(() => props.figure ?? skin.host ?? 'person')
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
  <div class="oa-host" :class="{ talk, mirror, bare }">
    <div class="host-art">
      <div v-if="stream || (!src && art !== 'bunny')" class="host-face">
        <video v-if="stream" class="cam" :srcObject="stream" autoplay muted playsinline />
        <svg v-else viewBox="0 0 200 200" role="img" :aria-label="name ?? '진행자'">
          <!-- 그라데이션 · clipPath 는 id 가 겹치고 숨은 쪽에서 안 그려질 수 있어 쓰지 않는다. 바탕과 동그란 틀은 .host-face 가 맡는다 -->
          <path d="M24 210 C 24 150, 58 126, 100 126 C 142 126, 176 150, 176 210 Z" fill="#1f9e63" />
          <path d="M40 210 C 44 162, 70 142, 100 142 C 130 142, 156 162, 160 210 Z" fill="#35c786" opacity=".5" />
          <circle cx="100" cy="80" r="40" fill="#2fc27c" />
          <ellipse cx="88" cy="64" rx="20" ry="11" fill="#fff" opacity=".45" />
        </svg>
      </div>
      <video v-else-if="src && isVideo" :src="src" autoplay muted loop playsinline />
      <img v-else-if="src" :src="src" :alt="name ?? ''" />
      <svg v-else viewBox="0 0 320 400" role="img" :aria-label="name ?? '진행자'">
        <!-- 귀 -->
        <g fill="#e9edf2" stroke="#2a3440" stroke-width="5">
          <path d="M112 150 C 88 70, 92 18, 118 14 C 146 12, 150 80, 140 150 Z" />
          <path d="M208 150 C 214 78, 226 16, 252 22 C 278 30, 258 96, 232 156 Z" />
        </g>
        <path d="M118 140 C 104 84, 108 36, 120 32 C 134 34, 134 92, 130 140 Z" fill="#f4b7c4" />
        <path d="M218 142 C 224 90, 236 40, 248 42 C 258 50, 244 100, 230 146 Z" fill="#f4b7c4" />
        <!-- 몸(후드티) -->
        <path d="M58 400 C 62 318, 104 290, 160 290 C 216 290, 258 318, 262 400 Z" fill="#1f7a52" stroke="#2a3440" stroke-width="5" />
        <path d="M128 292 L 160 330 L 192 292" fill="none" stroke="#155c3c" stroke-width="6" stroke-linecap="round" />
        <circle cx="146" cy="352" r="4" fill="#cfeedd" /><circle cx="174" cy="352" r="4" fill="#cfeedd" />
        <!-- 머리 -->
        <ellipse cx="160" cy="210" rx="92" ry="86" fill="#e9edf2" stroke="#2a3440" stroke-width="5" />
        <!-- 헤드폰 -->
        <path d="M70 206 C 70 120, 250 120, 250 206" fill="none" stroke="#2a3440" stroke-width="12" stroke-linecap="round" />
        <rect x="52" y="186" width="34" height="58" rx="14" fill="#3ee08f" stroke="#2a3440" stroke-width="5" />
        <rect x="234" y="186" width="34" height="58" rx="14" fill="#3ee08f" stroke="#2a3440" stroke-width="5" />
        <!-- 눈 -->
        <ellipse cx="126" cy="204" rx="15" ry="18" fill="#1b232c" /><ellipse cx="194" cy="204" rx="15" ry="18" fill="#1b232c" />
        <circle cx="131" cy="197" r="5" fill="#fff" /><circle cx="199" cy="197" r="5" fill="#fff" />
        <ellipse class="lid" cx="126" cy="204" rx="17" ry="20" fill="#e9edf2" />
        <ellipse class="lid" cx="194" cy="204" rx="17" ry="20" fill="#e9edf2" />
        <!-- 볼 · 코 · 입 -->
        <ellipse cx="104" cy="238" rx="14" ry="8" fill="#f4b7c4" opacity=".75" /><ellipse cx="216" cy="238" rx="14" ry="8" fill="#f4b7c4" opacity=".75" />
        <path d="M152 232 L 168 232 L 160 241 Z" fill="#e58aa0" stroke="#2a3440" stroke-width="3" stroke-linejoin="round" />
        <ellipse class="mouth" cx="160" cy="258" rx="14" ry="10" fill="#7a2838" stroke="#2a3440" stroke-width="3" />
      </svg>
    </div>
    <Pill v-if="name" class="host-name" kind="grn" dot>{{ name }}</Pill>
  </div>
</template>
