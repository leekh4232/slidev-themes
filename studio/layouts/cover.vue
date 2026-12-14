<!-- 표지 · 마무리. 기본 쪽과 같은 프런트매터를 쓰고, 내용을 세로 가운데에 놓고 진행자 칸을 크게 그린다. 프런트매터:
  series: 바 왼쪽 초록 딱지 · part: 파트 번호(01 꼴) · label: 쪽 제목 · badge: 바 오른쪽 노란 딱지
  host: right | left → 진행자 칸을 붙임(hostSrc · hostName · talk 는 Host 프롭과 같음)
  series · part · label · badge 가 모두 없으면 상단 바를 그리지 않는다 -->
<script setup>
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
const { $frontmatter: fm, $page, $nav } = useSlideContext()
const bar = computed(() => fm.series || fm.part || fm.label || fm.badge)
const part = computed(() => fm.part === undefined ? '' : 'Part ' + String(fm.part).padStart(2, '0'))
</script>
<template>
  <div class="slidev-layout studio cover" :class="{ 'no-bar': !bar }">
    <div v-if="bar" class="st-bar">
      <Chip v-if="fm.series" kind="grn">{{ fm.series }}</Chip>
      <span v-if="part" class="st-part">{{ part }}</span>
      <span v-if="fm.label">{{ part ? '· ' : '' }}{{ fm.label }}</span>
      <span class="st-sp" />
      <Chip v-if="fm.badge" kind="amb" dot>{{ fm.badge }}</Chip>
    </div>
    <div class="st-main" :class="fm.host === 'left' ? 'host-left' : ''">
      <div class="st-body"><slot /></div>
      <Host v-if="fm.host" :src="fm.hostSrc" :name="fm.hostName" :talk="fm.talk" :mirror="fm.host === 'left'" />
    </div>
    <div class="st-no">{{ $page }} / {{ $nav.total }}</div>
  </div>
</template>
