<!-- 모든 레이아웃이 .slidev-layout 의 첫 자식으로 두는 쪽 부품. 상단 바 · 진행자 · 로봇, 테마에 따라 머리줄 · 쪽 번호. 자리는 _core/styles/pages.css. 쪽 프런트매터
  series · part · label · badge: 상단 바(SeriesBar) · bar: false 면 바를 그리지 않음
  host: right | left → 진행자 칸(hostSrc · hostName · talk 는 Host 프롭과 같음) · hostCamera: true → 이 쪽이 발표 화면에 나와 있을 때만 웹캠 영상을 보임(덱 머리말 defaults 에 두면 덱 전체)
  bot: true 면 왼쪽 아래 픽셀 로봇(host: left 면 오른쪽 아래) · mood: 표정(글 하나 또는 단계별 배열) · botTag: 이름표
  :cast="false" 면 진행자 · 로봇을 그리지 않는다(영상 쪽) -->
<script setup>
import { computed } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
import { usePage } from '../../page'
import SeriesBar from '../SeriesBar.vue'
import Host from '../Host.vue'
import Bot from '../Bot.vue'
defineProps({ cast: { type: Boolean, default: true } })
const { fm, skin } = usePage()
const { $page, $nav } = useSlideContext()
const { slides } = useNav()
const deckTitle = computed(() => slides.value[0]?.meta?.slide?.frontmatter?.title ?? '')
const left = computed(() => fm.host === 'left')
</script>
<template>
  <SeriesBar />
  <template v-if="skin.runningHead">
    <div class="running-head st-chrome" aria-hidden="true">{{ deckTitle }}</div>
    <div class="foot-rule st-chrome" aria-hidden="true" />
  </template>
  <template v-if="cast">
    <Host v-if="fm.host" class="oa-side st-chrome" :class="{ left }" :src="fm.hostSrc" :name="fm.hostName" :talk="fm.talk" :camera="fm.hostCamera" :mirror="left" />
    <Bot v-if="fm.bot" class="oa-corner st-chrome" :class="{ right: left }" :mood="fm.mood" :tag="fm.botTag" />
  </template>
  <div v-if="skin.pageNumber" class="oa-no st-chrome">{{ $page }} / {{ $nav.total }}</div>
</template>
