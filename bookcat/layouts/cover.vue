<script setup lang="ts">
// 표지. 왼쪽에 책 제목과 지은이, 오른쪽에 책 더미 위에서 자는 고양이, 바닥 띠에 읽은 기록 한 줄.
// 쪽 프런트매터(적지 않은 것은 그 자리를 비운다)
//   book: 책 제목(줄을 나누려면 <br>). 적지 않으면 본문의 # 제목 · writer: 지은이 · published: 펴낸 해
//   reader: 읽은 사람(적지 않으면 덱 헤더의 author) · readAt: 읽은 날 · rating: 별점 0~5(4.5 처럼 소수도 됨) · eyebrow: 제목 위 한 줄(「독후감」)
// head · 상단 바 · 진행자 · 로봇: _core/components/parts/PageChrome.vue 머리 주석
import { computed } from 'vue'
import { useNav } from '@slidev/client'
import { useThemeDeck } from '../../_core/look'
import PageChrome from '../../_core/components/parts/PageChrome.vue'
import StepHead from '../../_core/components/StepHead.vue'
import Cat from '../art/Cat.vue'
const props = defineProps<{ book?: string; writer?: string; published?: string | number; reader?: string; readAt?: string; rating?: number | string; eyebrow?: string }>()
useThemeDeck()
const { slides } = useNav()
// author 는 Slidev 헤드매터 예약 키라 프롭으로 오지 않는다
const author = computed(() => slides.value[0]?.meta?.slide?.frontmatter?.author as string | undefined)
const record = computed(() => [['읽은 사람', props.reader ?? author.value], ['읽은 날', props.readAt]].filter(([, value]) => value))
</script>

<template>
  <div class="slidev-layout cover">
    <PageChrome />
    <Cat pose="sleep" />
    <div class="cover-title">
      <div v-if="eyebrow" class="eyebrow">{{ eyebrow }}</div>
      <h1 v-if="book" v-html="book" />
      <StepHead />
      <slot />
      <p v-if="writer || published" class="cover-writer"><b v-if="writer">{{ writer }}</b><span v-if="published">{{ published }}</span></p>
    </div>
    <dl v-if="record.length || rating" class="cover-record">
      <div v-for="[label, value] in record" :key="label"><dt>{{ label }}</dt><dd>{{ value }}</dd></div>
      <div v-if="rating"><dt>별점</dt><dd><span class="stars" :style="{ '--fill': `${Number(rating) * 20}%` }" aria-hidden="true">★★★★★</span> {{ rating }}</dd></div>
    </dl>
  </div>
</template>
