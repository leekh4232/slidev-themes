<!-- 어두운 제목 카드: 가운데 위 큰 제목(term) + 5×3 썸네일. active 번째 칸만 밝고 크게.
     썸네일은 덱의 public/img/thumbs/01.png ~ 15.png, 머리말 thumbs로 다른 경로 배열을 줄 수 있다 -->
<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { splitTerm } from '../term'

const { $frontmatter } = useSlideContext()
const term = computed(() => splitTerm($frontmatter.term))
const active = computed(() => Number($frontmatter.active) || 0)

// '/img/..'처럼 / 로 시작하는 경로는 배포 기준 경로(base) 아래로 옮긴다
const base = import.meta.env.BASE_URL
const withBase = (p: string) => (p.startsWith('/') ? base + p.slice(1) : p)
const thumbs = computed<string[]>(() => {
  const list = $frontmatter.thumbs
  if (Array.isArray(list)) return list.map(String).map(withBase)
  return Array.from({ length: 15 }, (_, i) => withBase(`/img/thumbs/${String(i + 1).padStart(2, '0')}.png`))
})

// 그림이 없으면 빈 흰 칸으로 둔다
function hide(e: Event) {
  (e.target as HTMLElement).style.visibility = 'hidden'
}
</script>

<template>
  <div class="slidev-layout explainer ex-section">
    <div v-if="term" class="ex-section-title"><b>{{ term[0] }}</b><span v-if="term[1]">{{ term[1] }}</span></div>
    <div class="ex-thumbs">
      <div v-for="(src, i) in thumbs" :key="i" class="ex-thumb" :class="{ on: i + 1 === active }">
        <img :src="src" alt="" @error="hide">
      </div>
    </div>
    <slot />
  </div>
</template>
