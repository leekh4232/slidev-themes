<!-- 표지 · 마무리(간지는 section 레이아웃). 쪽 프런트매터
  head: 큰 제목. 글 하나 또는 단계별 배열(**초록** · *주황* 강조). 대신 본문에 # 제목을 써도 된다
  상단 바 · 진행자(기본 쪽보다 크다) · 로봇: _core/components/parts/PageChrome.vue 머리 주석
  head 만 쓰고 host 가 없으면 가운데 정렬, 그 밖에는 왼쪽 정렬 -->
<script setup>
import { useDeckOptions } from '../deck'
import { usePage } from '../../_core/page'
import PageChrome from '../../_core/components/parts/PageChrome.vue'
useDeckOptions()
const { fm, cls } = usePage()
</script>
<template>
  <div class="slidev-layout cover" :class="[cls, { mid: fm.head && !fm.host }]">
    <PageChrome />
    <div class="oa-main"><div class="oa-body"><StepHead /><slot /></div></div>
  </div>
</template>
