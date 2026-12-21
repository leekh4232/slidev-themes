<!-- 밝은 점 격자 바탕 + 왼쪽 위 용어 딱지(term: '01 에이전트'). 본문은 캔버스 전체, 요소는 ex-at으로 놓는다 -->
<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { splitTerm } from '../term'

const { $frontmatter } = useSlideContext()
const term = computed(() => splitTerm($frontmatter.term))
</script>

<template>
  <div class="slidev-layout explainer ex-bg">
    <div v-if="term" class="ex-term"><b>{{ term[0] }}</b><span v-if="term[1]">{{ term[1] }}</span></div>
    <slot />
  </div>
</template>
