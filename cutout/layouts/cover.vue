<script setup lang="ts">
// 표지. 왼쪽에 책 제목 · 지은이 · 읽은 기록, 오른쪽은 slide-bottom.vue 가 까는 장면 그림.
// 쪽 프런트매터(적지 않은 것은 그 자리를 비운다)
//   book: 책 제목(줄을 나누려면 <br>). 적지 않으면 본문의 # 제목 · writer: 지은이 · published: 펴낸 해
//   reader: 읽은 사람(적지 않으면 덱 헤더의 author) · readAt: 읽은 날 · rating: 별점 0~5(4.5 처럼 소수도 됨) · eyebrow: 제목 위 한 줄(「독후감」)
// head · 상단 바 · 진행자 · 로봇: _core/components/parts/PageChrome.vue 머리 주석
import { computed } from 'vue'
import { useNav } from '@slidev/client'
import { useThemeDeck } from '../../_core/look'
import PageChrome from '../../_core/components/parts/PageChrome.vue'
import StepHead from '../../_core/components/StepHead.vue'
import { star } from '../art/pieces'
const props = defineProps<{ book?: string; writer?: string; published?: string | number; reader?: string; readAt?: string; rating?: number | string; eyebrow?: string }>()
useThemeDeck()
const { slides } = useNav()
// author 는 Slidev 헤드매터 예약 키라 프롭으로 오지 않는다
const author = computed(() => slides.value[0]?.meta?.slide?.frontmatter?.author as string | undefined)
const record = computed(() => [['읽은 사람', props.reader ?? author.value], ['읽은 날', props.readAt]].filter(([, value]) => value))
// 가장 긴 줄이 왼쪽 600px 안에 들어가는 글자 크기(한글 한 자의 폭은 약 0.83em, 띄어쓰기는 0.2em)
const titleSize = computed(() => {
  if (!props.book) return undefined
  const widths = props.book.split(/<br\s*\/?>/).map(line => [...line].reduce((sum, ch) => sum + (ch === ' ' ? 0.2 : 0.83), 0))
  return `${Math.min(152, Math.round(600 / Math.max(...widths)))}px`
})
const stars = [0, 1, 2, 3, 4].map(i => star(20 + i * 42, 21, 17, 'currentColor')).join('')
</script>

<template>
  <div class="slidev-layout cover">
    <PageChrome />
    <div class="cover-title" :style="{ '--title': titleSize }">
      <div v-if="eyebrow" class="eyebrow">{{ eyebrow }}</div>
      <h1 v-if="book" v-html="book" />
      <StepHead />
      <slot />
      <p v-if="writer || published" class="cover-writer"><b v-if="writer">{{ writer }}</b><span v-if="published">{{ published }}</span></p>
      <dl v-if="record.length || rating" class="cover-record">
        <div v-for="[label, value] in record" :key="label"><dt>{{ label }}</dt><dd>{{ value }}</dd></div>
        <div v-if="rating">
          <dt>별점</dt>
          <dd>
            <span class="stars" aria-hidden="true">
              <svg width="208" height="40" v-html="stars" />
              <span :style="{ width: `${Number(rating) * 20}%` }"><svg width="208" height="40" v-html="stars" /></span>
            </span>
            {{ rating }}
          </dd>
        </div>
      </dl>
    </div>
  </div>
</template>
