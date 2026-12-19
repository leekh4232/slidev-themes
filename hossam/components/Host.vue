<!-- onair 테마에서 가져옴(hossam 색 · 직각 규칙으로 다듬음). 진행자 캐릭터.
  <Host talk name="진행자 토끼" />                 기본 캐릭터(헤드폰 쓴 토끼). talk: 입이 움직이고 살짝 들썩임
  <Host src="/host/me.png" name="진행자" />           내 캐릭터 그림(public/ 폴더 기준 경로. png · webp · gif, 바탕이 투명하면 좋음)
  <Host src="/host/talking.mp4" name="진행자" />      립싱크 영상(mp4 · webm). 쪽과 상관없이 소리 없이 반복 재생
  mirror: 좌우 뒤집기 · bare: 테두리와 바탕 없이 캐릭터만 -->
<script setup>
import { computed } from 'vue'
const props = defineProps({ src: String, name: String, talk: Boolean, mirror: Boolean, bare: Boolean })
const isVideo = computed(() => /\.(mp4|webm|mov)(\?|#|$)/i.test(props.src ?? ''))
</script>
<template>
  <div class="oa-host" :class="{ talk, mirror, bare }">
    <div class="host-art">
      <video v-if="src && isVideo" :src="src" autoplay muted loop playsinline />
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
    <OnairChip v-if="name" class="host-name" kind="grn" dot>{{ name }}</OnairChip>
  </div>
</template>
