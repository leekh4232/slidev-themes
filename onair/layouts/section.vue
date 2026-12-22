<!-- 간지(파트 표지). 쪽 프런트매터
  part: 숫자 → 상단 바의 "Part 0N"과 제목 위 큰 번호. eyebrow: 제목 위 머리말(생략하면 part 가 없을 때만 덱 제목)
  상단 바 · 진행자 · 로봇: 표지와 같음. 본문의 # 제목은 큰 제목(또는 head), 바로 뒤 문단은 부제 -->
<script setup lang="ts">
import { computed } from 'vue'
import { useDeckOptions } from '../deck'
import { usePage } from '../../_core/page'
import PageChrome from '../../_core/components/parts/PageChrome.vue'
const props = defineProps<{ part?: number | string; eyebrow?: string }>()
const { fm: deck } = useDeckOptions()
const { cls } = usePage()
const no = computed(() => props.part === undefined ? '' : String(props.part).padStart(2, '0'))
const label = computed(() => props.eyebrow ?? (no.value ? '' : String(deck.value.title ?? '')))
</script>
<template>
  <div class="slidev-layout section" :class="cls">
    <PageChrome />
    <div class="oa-main">
      <div class="oa-body">
        <div v-if="no" class="oa-sec-no">{{ no }}</div>
        <div v-if="label" class="oa-sec-eyebrow">{{ label }}</div>
        <StepHead /><slot />
      </div>
    </div>
  </div>
</template>
