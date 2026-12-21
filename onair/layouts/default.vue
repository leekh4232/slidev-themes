<!-- 기본 쪽. 두 가지 모양이 있다.
  1) 카드 쪽: 상단 바 아래에 본문(카드 · 표 · 막대)을 그대로 흘린다
  2) 보드 쪽: 쪽 프런트매터에 head · camera · board 중 하나를 쓰면, 위에 단계별 제목을 두고 가운데 흰 보드(1000×500, 안의 좌표는 이 크기 기준 px)에 본문을 그린다
  공통 프런트매터
    series: 바 왼쪽 초록 딱지 · part: 파트 번호(01 꼴) · label: 쪽 제목 · badge: 바 오른쪽 노란 딱지. 넷 다 없으면 바를 그리지 않는다
    host: right | left → 진행자 칸(hostSrc · hostName · talk 는 Host 프롭과 같음). 기본 그림은 동그란 틀 안의 사람 아이콘
    hostCamera: true → 이 쪽이 발표 화면에 나와 있을 때만 웹캠 영상을 진행자 칸에 보임(덱 머리말 defaults 에 두면 덱 전체). 켜지 않으면 카메라에 손대지 않음
    bot: true 면 왼쪽 아래 픽셀 로봇(host: left 면 오른쪽 아래) · mood: 표정(글 하나 또는 단계별 배열) · botTag: 이름표
  보드 쪽 프런트매터
    clicks: 이 쪽의 단계 수. 컴포넌트의 at · 배열 값은 이 단계 번호(0 = 쪽에 들어선 처음)로 움직인다
    head: 제목. 글 하나 또는 단계별 배열. **초록** · *주황* 강조
    camera: 보드 안 화면의 확대. '배율 x y' 글 하나 또는 단계별 배열(예: ['1', '1.5 20% 40%'])
    board: true 면 head 없이도 보드를 그린다 · false 면 흰 판 없이 같은 자리(1000×500)에 바탕 위로 바로 그린다 -->
<script setup>
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { useDeckOptions } from '../deck'
import { useStep } from '../../_core/step'
useDeckOptions()
const { $frontmatter: fm, $page, $nav } = useSlideContext()
const { pick } = useStep()
const bar = computed(() => fm.series || fm.part || fm.label || fm.badge)
const onBoard = computed(() => fm.head !== undefined || fm.camera !== undefined || fm.board !== undefined)
const cam = computed(() => {
  const c = pick(fm.camera)
  if (!c) return { transform: 'scale(1)' }
  const [s, x = '50%', y = '50%'] = String(c).trim().split(/\s+/)
  return { transform: `scale(${s})`, transformOrigin: `${x} ${y}` }
})
// 보드 자리. 바 · 제목 · 진행자 · 로봇을 뺀 빈칸에 1000×500 을 통째로 맞춘다. 통째로 늘고 줄어서 안의 좌표(커서 · 노드)는 어떤 배율에서도 어긋나지 않는다.
// 본문 확대(--zoom)는 빈칸을 넘지 않는 데까지만 따라간다
const area = computed(() => {
  const left = fm.host === 'left', right = fm.host && !left
  const L = left ? 366 : fm.bot ? 180 : right ? 44 : 20
  const R = right ? 914 : left && fm.bot ? 1100 : left ? 1236 : 1260
  const T = (fm.head !== undefined ? (bar.value ? 136 : 120) : (bar.value ? 88 : 60)), B = 694
  const fit = Math.min(1, (R - L) / 1000, (B - T) / 500)
  const top = fit < 1 || fm.head === undefined ? T + (B - T - 500 * fit) / 2 : T
  return { L, R, top, fit, cap: Math.max(fit, Math.min((R - L) / 1000, (B - top) / 500)) }
})
const boardPos = computed(() => {
  const { L, R, top, fit, cap } = area.value
  return { left: (L + R) / 2 - 500 + 'px', top: top + 'px', transform: `scale(min(var(--zoom, 1) * ${fit}, ${cap}))` }
})
const headPos = computed(() => fm.host ? { left: area.value.L + 'px', right: 1280 - area.value.R + 'px' } : {})
</script>
<template>
  <div class="slidev-layout onair" :class="{ 'no-bar': !bar, 'has-bot': fm.bot, 'on-board': onBoard }">
    <SeriesBar />
    <template v-if="onBoard">
      <div class="oa-head-wrap" :style="headPos"><StepHead /></div>
      <div class="oa-board" :class="{ bare: fm.board === false }" :style="boardPos"><div class="oa-cam" :style="cam"><slot /></div></div>
      <Host v-if="fm.host" class="oa-side" :class="{ left: fm.host === 'left' }" :src="fm.hostSrc" :name="fm.hostName" :talk="fm.talk" :camera="fm.hostCamera" :mirror="fm.host === 'left'" />
    </template>
    <div v-else class="oa-main" :class="{ 'host-left': fm.host === 'left' }">
      <div class="oa-body"><slot /></div>
      <Host v-if="fm.host" :src="fm.hostSrc" :name="fm.hostName" :talk="fm.talk" :camera="fm.hostCamera" :mirror="fm.host === 'left'" />
    </div>
    <Bot v-if="fm.bot" class="oa-corner" :class="{ right: fm.host === 'left' }" :mood="fm.mood" :tag="fm.botTag" />
    <div class="oa-no">{{ $page }} / {{ $nav.total }}</div>
  </div>
</template>
