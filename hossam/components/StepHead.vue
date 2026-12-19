<!-- onair 테마에서 가져옴(hossam 색 · 직각 규칙으로 다듬음). 레이아웃이 쓰는 단계별 제목. 쪽 프런트매터 head(글 하나 또는 단계별 배열, **초록** · *주황*)를 읽는다. 덱 본문에서 직접 쓰지 않는다 -->
<script setup>
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { useStep, mark } from '../step'
const { $frontmatter: fm } = useSlideContext()
const { pick } = useStep()
const head = computed(() => pick(fm.head))
</script>
<template>
  <Transition name="oa-head" mode="out-in">
    <h1 v-if="head" :key="head" class="oa-head" v-html="mark(head)" />
  </Transition>
</template>
