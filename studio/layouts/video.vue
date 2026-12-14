<!-- 동영상이 한 쪽을 가득 채우는 쪽. 상단 바(series · part · label · badge)는 기본 쪽과 같고 영상 위에 겹친다.
  clip: 영상 경로 · start · end: 재생 구간(초) · muted: false 면 소리 켬 · loop: false 면 한 번만 · contain: 잘라내지 않기 · poster
  title · note · tag · tagTop: 아래 어두운 띠의 제목 · 설명 · 오른쪽 딱지 · 딱지 위 작은 글
  본문(슬롯)은 영상 위에 그대로 겹쳐 그린다 -->
<script setup>
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
const { $frontmatter: fm, $page, $nav } = useSlideContext()
const bar = computed(() => fm.series || fm.part || fm.label || fm.badge)
const part = computed(() => fm.part === undefined ? '' : 'Part ' + String(fm.part).padStart(2, '0'))
</script>
<template>
  <div class="slidev-layout studio clip-page">
    <div class="clip-full">
      <Clip :src="fm.clip" :start="fm.start ?? 0" :end="fm.end" :muted="fm.muted ?? true" :loop="fm.loop ?? true" :contain="fm.contain" :poster="fm.poster"
        :title="fm.title" :note="fm.note" :tag="fm.tag" :tag-top="fm.tagTop" />
    </div>
    <div v-if="bar" class="st-bar">
      <Chip v-if="fm.series" kind="grn">{{ fm.series }}</Chip>
      <span v-if="part" class="st-part">{{ part }}</span>
      <span v-if="fm.label">{{ part ? '· ' : '' }}{{ fm.label }}</span>
      <span class="st-sp" />
      <Chip v-if="fm.badge" kind="amb" dot>{{ fm.badge }}</Chip>
    </div>
    <slot />
    <div class="st-no">{{ $page }} / {{ $nav.total }}</div>
  </div>
</template>
