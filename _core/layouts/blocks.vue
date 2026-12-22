<script setup lang="ts">
// 블록형. ## 제목과 그 아래 리드문은 위에 두고, ### 제목마다 그 아래 내용을 한 칸으로 묶어 cols 열(기본 2)에 위에서 아래로 채운다.
// 상단 바 · 진행자 · 로봇 · head 는 모든 레이아웃이 같다(components/parts/PageChrome.vue · StepHead.vue 머리 주석)
// 원고는 평범한 마크다운(### 소제목 + 본문) 그대로 쓰면 된다. 묶기는 화면에 그린 뒤 DOM 에서 한다.
import { onMounted, ref } from 'vue'
import { useThemeDeck } from '../look'
import { usePage } from '../page'
import PageChrome from '../components/parts/PageChrome.vue'
import StepHead from '../components/StepHead.vue'
withDefaults(defineProps<{ cols?: number | string }>(), { cols: 2 })
useThemeDeck()
const { cls } = usePage()
const root = ref<HTMLElement | null>(null)
onMounted(() => {
  const el = root.value
  if (!el || el.querySelector(':scope > .blocks-grid')) return
  const kids = Array.from(el.children).filter(c => !c.classList.contains('st-chrome')) as HTMLElement[]
  const firstH3 = kids.findIndex(c => c.tagName === 'H3')
  if (firstH3 < 0) return
  const grid = document.createElement('div')
  grid.className = 'blocks-grid'
  let cell: HTMLElement | null = null
  for (const c of kids.slice(firstH3)) {
    if (c.tagName === 'H3') { cell = document.createElement('section'); cell.className = 'block'; grid.appendChild(cell) }
    cell!.appendChild(c)
  }
  el.appendChild(grid)
})
</script>

<template>
  <div ref="root" class="slidev-layout blocks" :class="cls" :style="{ '--blocks-cols': cols }">
    <PageChrome />
    <StepHead />
    <slot />
  </div>
</template>
