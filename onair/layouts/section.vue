<!-- 간지(파트 표지). 쪽 프런트매터
  part: 숫자 → 상단 바의 "Part 0N"과 제목 위 큰 번호. eyebrow: 제목 위 머리말(생략하면 part 가 없을 때만 덱 제목)
  series · label · badge: 상단 바(표지와 같음). 본문의 # 제목은 큰 제목, 바로 뒤 문단은 부제 -->
<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { useDeckOptions } from '../deck'
const props = defineProps<{ part?: number | string; eyebrow?: string }>()
const { fm: deck } = useDeckOptions()
const { $frontmatter: fm, $page, $nav } = useSlideContext()
const bar = computed(() => fm.series || fm.part || fm.label || fm.badge)
const no = computed(() => props.part === undefined ? '' : String(props.part).padStart(2, '0'))
const label = computed(() => props.eyebrow ?? (no.value ? '' : String(deck.value.title ?? '')))
</script>
<template>
  <div class="slidev-layout onair section" :class="{ 'no-bar': !bar }">
    <SeriesBar />
    <div class="oa-main">
      <div class="oa-body">
        <div v-if="no" class="oa-sec-no">{{ no }}</div>
        <div v-if="label" class="oa-sec-eyebrow">{{ label }}</div>
        <slot />
      </div>
    </div>
    <div class="oa-no">{{ $page }} / {{ $nav.total }}</div>
  </div>
</template>
