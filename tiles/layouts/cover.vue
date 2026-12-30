<script setup lang="ts">
// 표지. 왼쪽에 책 제목과 읽은 기록, 오른쪽 타일은 slide-bottom.vue 가 그린다.
// 쪽 프런트매터(적지 않은 것은 그 자리를 비운다)
//   book: 책 제목(줄을 나누려면 <br>, 글자 크기는 줄 길이와 줄 수에 맞춰진다). 적지 않으면 본문의 # 제목 · writer: 지은이 · published: 펴낸 해
//   reader: 읽은 사람(적지 않으면 덱 헤더의 author) · readAt: 읽은 날 · rating: 별점 0~5(4.5 처럼 0.5 단위) · eyebrow: 글의 종류(「독후감」)
// head · 상단 바 · 진행자 · 로봇: _core/components/parts/PageChrome.vue 머리 주석
import { computed } from 'vue'
import { useNav } from '@slidev/client'
import { useThemeDeck } from '../../_core/look'
import PageChrome from '../../_core/components/parts/PageChrome.vue'
import StepHead from '../../_core/components/StepHead.vue'
import { PATHS } from '../art/tiles'
const props = defineProps<{ book?: string; writer?: string; published?: string | number; reader?: string; readAt?: string; rating?: number | string; eyebrow?: string }>()
useThemeDeck()
const { slides } = useNav()
// author 는 Slidev 헤드매터 예약 키라 프롭으로 오지 않는다
const author = computed(() => slides.value[0]?.meta?.slide?.frontmatter?.author as string | undefined)
const about = computed(() => [props.writer, props.published].filter(Boolean).join(', '))
const record = computed(() => [props.reader ?? author.value, props.readAt].filter(Boolean).join(', '))
const lines = computed(() => (props.book ?? '').split(/<br\s*\/?>/))
const size = computed(() => ({ '--chars': Math.max(...lines.value.map(l => l.length)), '--lines': lines.value.length }))
const marks = computed(() => [0, 1, 2, 3, 4].map(i => Number(props.rating) - i).filter(left => left >= 0.5).map(left => PATHS[left >= 1 ? 'circle' : 'half']))
</script>

<template>
  <div class="slidev-layout cover">
    <PageChrome />
    <div v-if="eyebrow" class="cover-kind">{{ eyebrow }}</div>
    <h1 v-if="book" class="cover-book" :style="size" v-html="book" />
    <StepHead />
    <slot />
    <div class="cover-record">
      <b v-if="about">{{ about }}</b>
      <span v-if="record">{{ record }}</span>
      <span v-if="rating" class="cover-rating" :aria-label="`별점 ${rating}`">
        <svg v-for="(d, i) in marks" :key="i" viewBox="-40 -40 80 80" aria-hidden="true"><path :d="d" /></svg>{{ rating }}
      </span>
    </div>
  </div>
</template>
