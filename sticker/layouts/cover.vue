<script setup lang="ts">
// 표지. 왼쪽에 알약 딱지 · 큰 제목 · 지은이 · 읽은 기록, 오른쪽에 책 표지 모양의 큰 스티커(class: art-cover-meadow | art-cover-stars, 생략하면 별).
// 쪽 프런트매터(적지 않은 것은 그 자리를 비운다)
//   book: 책 제목(줄을 나누려면 <br>, 긴 제목은 글자가 저절로 작아진다). 적지 않으면 본문의 # 제목 · writer: 지은이 · published: 펴낸 해
//   reader: 읽은 사람(적지 않으면 덱 헤더의 author) · readAt: 읽은 날 · rating: 별점 0~5(4.5 처럼 소수도 됨) · eyebrow: 딱지의 글(「독후감」)
// head · 상단 바 · 진행자 · 로봇: _core/components/parts/PageChrome.vue 머리 주석
import { computed } from 'vue'
import { useNav } from '@slidev/client'
import { useThemeDeck } from '../../_core/look'
import PageChrome from '../../_core/components/parts/PageChrome.vue'
import StepHead from '../../_core/components/StepHead.vue'
const props = defineProps<{ book?: string; writer?: string; published?: string | number; reader?: string; readAt?: string; rating?: number | string; eyebrow?: string }>()
useThemeDeck()
const { slides } = useNav()
// author 는 Slidev 헤드매터 예약 키라 프롭으로 오지 않는다
const author = computed(() => slides.value[0]?.meta?.slide?.frontmatter?.author as string | undefined)
const record = computed(() => [['읽은 사람', props.reader ?? author.value], ['읽은 날', props.readAt]].filter(([, value]) => value))

// 가장 긴 줄이 책 스티커에 닿지 않는 글자 크기. 자간을 좁힌 한글 한 자는 0.83em, 띄어쓰기와 그 밖의 글자는 넉넉히 0.5em 으로 센다
const TITLE_WIDTH = 32
const titleSize = computed(() => {
  const widths = (props.book ?? '').split(/<br\s*\/?>/).map(line => [...line].reduce((sum, ch) => sum + (/[가-힣]/.test(ch) ? 0.83 : 0.5), 0))
  return `${Math.min(7.4, TITLE_WIDTH / Math.max(...widths, 1))}rem`
})
</script>

<template>
  <div class="slidev-layout cover">
    <PageChrome />
    <div class="cover-main" :style="{ '--title-size': titleSize }">
      <div v-if="eyebrow" class="eyebrow">{{ eyebrow }}</div>
      <h1 v-if="book" v-html="book" />
      <StepHead />
      <slot />
      <p v-if="writer || published" class="cover-writer"><b v-if="writer">{{ writer }}</b><span v-if="published">{{ published }}</span></p>
      <dl v-if="record.length || rating" class="cover-record">
        <div v-for="[label, value] in record" :key="label"><dt>{{ label }}</dt><dd>{{ value }}</dd></div>
        <div v-if="rating"><dt>별점</dt><dd><span class="stars" :style="{ '--fill': `${Number(rating) * 20}%` }" aria-hidden="true">★★★★★</span> {{ rating }}</dd></div>
      </dl>
    </div>
    <div class="big-art" aria-hidden="true" />
  </div>
</template>
