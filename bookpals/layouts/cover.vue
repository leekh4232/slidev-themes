<script setup lang="ts">
// 표지. 한 가지 색이 쪽을 채우고 왼쪽에 큰 제목, 오른쪽 바닥에 책 친구 세 권.
// 쪽 프런트매터(적지 않은 것은 그 자리를 비운다)
//   book: 책 제목(줄을 나누려면 <br>). 적지 않으면 본문의 # 제목 · writer: 지은이 · published: 펴낸 해
//   reader: 읽은 사람(적지 않으면 덱 헤더의 author) · readAt: 읽은 날 · rating: 별점 0~5 · eyebrow: 제목 위 한 줄(「독후감」)
//   pal: 장면 이름(기본 hello, art/scenes.ts) · tone: 색(기본 lilac)
// head · 상단 바 · 진행자 · 로봇: _core/components/parts/PageChrome.vue 머리 주석
import { computed } from 'vue'
import { useNav } from '@slidev/client'
import { useThemeDeck } from '../../_core/look'
import PageChrome from '../../_core/components/parts/PageChrome.vue'
import StepHead from '../../_core/components/StepHead.vue'
import Scene from '../art/Scene.vue'
const props = withDefaults(defineProps<{
  book?: string; writer?: string; published?: string | number; reader?: string; readAt?: string; rating?: number | string; eyebrow?: string; pal?: string; tone?: string
}>(), { pal: 'hello', tone: 'lilac' })
useThemeDeck()
const { slides } = useNav()
// author 는 Slidev 헤드매터 예약 키라 프롭으로 오지 않는다
const author = computed(() => slides.value[0]?.meta?.slide?.frontmatter?.author as string | undefined)
const record = computed(() => [['읽은 사람', props.reader ?? author.value], ['읽은 날', props.readAt], ['별점', props.rating]].filter(([, value]) => value))
// 가장 긴 줄이 친구들 앞(640px)에서 끝나는 글자 크기. 한 글자는 0.95em, 띄어쓰기는 0.3em 으로 어림한다
const titleSize = computed(() => {
  const widths = (props.book ?? '').split(/<br\s*\/?>/).map(line => [...line.trim()].reduce((sum, ch) => sum + (ch === ' ' ? 0.3 : 0.95), 0))
  return `${Math.min(157, Math.floor(640 / Math.max(...widths, 1)))}px`
})
</script>

<template>
  <div class="slidev-layout cover" :data-tone="tone">
    <PageChrome />
    <Scene :name="pal" />
    <div class="bp-title" :style="{ '--title-size': book && titleSize }">
      <div v-if="eyebrow" class="eyebrow">{{ eyebrow }}</div>
      <h1 v-if="book" v-html="book" />
      <StepHead />
      <slot />
      <p v-if="writer || published" class="bp-writer"><b v-if="writer">{{ writer }}</b><span v-if="published">{{ published }}</span></p>
    </div>
    <dl v-if="record.length" class="bp-record">
      <div v-for="[label, value] in record" :key="label"><dt>{{ label }}</dt><dd>{{ value }}</dd></div>
    </dl>
  </div>
</template>
