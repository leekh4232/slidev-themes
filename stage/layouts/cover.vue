<!-- 표지 · 간지 · 마무리: 보드 없이 가운데 큰 제목(head, 단계별 배열 가능) + 본문. bot · mood · botTag 는 기본 쪽과 같다 -->
<script setup>
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { useStep, mark } from '../step'
const { $frontmatter: fm, $page, $nav } = useSlideContext()
const { pick } = useStep()
const head = computed(() => pick(fm.head))
</script>
<template>
  <div class="slidev-layout stage cover" :class="{ 'has-bot': fm.bot }">
    <div class="stg-cover-body">
      <Transition name="stg-head" mode="out-in">
        <h1 v-if="head" :key="head" class="stg-head big" v-html="mark(head)" />
      </Transition>
      <div class="stg-cover-slot"><slot /></div>
    </div>
    <Bot v-if="fm.bot" class="stg-bot" :mood="fm.mood" :tag="fm.botTag" />
    <div class="stg-no">{{ $page }} / {{ $nav.total }}</div>
  </div>
</template>
