<script setup lang="ts">
// 간지. 연세블루 색면 위에 아주 큰 번호(no, 생략하면 part)와 굵은 흰 제목, 제목 다음 문단은 부제. eyebrow: 제목 위 머리말
// head: 큰 제목(글 하나 또는 단계별 배열) · 상단 바 · 진행자 · 로봇: _core/components/parts/PageChrome.vue 머리 주석
import { computed } from 'vue'
import { useDeckOptions } from '../deck'
import PageChrome from '../../_core/components/parts/PageChrome.vue'
const props = defineProps<{ no?: string | number; part?: string | number; eyebrow?: string }>()
const num = computed(() => props.no ?? props.part)
useDeckOptions()
</script>

<template>
  <div class="slidev-layout section">
    <PageChrome />
    <div v-if="num !== undefined" class="section-no">{{ String(num).padStart(2, '0') }}</div>
    <div class="section-body"><div v-if="eyebrow" class="cover-eyebrow">{{ eyebrow }}</div><StepHead /><slot /></div>
  </div>
</template>
