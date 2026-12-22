<!-- 무대 쪽. 쪽 전체에 위가 밝고 아래로 어두워지는 조명 바탕과, 가운데만 보이는 가는 격자를 깐다. 내용은 가운데에 크게 둔다.
  title: 쪽 제목. 왼쪽 위에 작게 둔다(목차에도 쓰임). 앞의 번호(「#01.」·「1.」)는 떼어 검은 딱지로 보인다 · mascot: 오른쪽 아래 캐릭터 포즈(Mascot 의 pose, 배열이면 단계별) · who: 그 캐릭터(claude · codex · genai · user)
  상단 바 · 진행자 · 로봇 · head: _core/components/parts/PageChrome.vue · StepHead.vue 머리 주석 -->
<script setup>
import { computed } from 'vue'
import { useThemeDeck } from '../look'
import { usePage } from '../page'
import PageChrome from '../components/parts/PageChrome.vue'
import StepHead from '../components/StepHead.vue'
import Mascot from '../components/Mascot.vue'
defineProps({ mascot: [String, Array], who: { type: String, default: 'claude' } })
useThemeDeck()
const { fm, cls } = usePage()
// 「#01. 제목」 → 딱지 「#01」 + 「제목」. 번호가 없으면 딱지 없이 제목만
const title = computed(() => {
  const m = String(fm.title ?? '').match(/^(#?\d+)\.\s+(.*)$/)
  return m ? { num: m[1], text: m[2] } : { num: '', text: fm.title }
})
</script>

<template>
  <div class="slidev-layout stage" :class="cls">
    <PageChrome />
    <div v-if="fm.title" class="stage-title"><b v-if="title.num">{{ title.num }}</b>{{ title.text }}</div>
    <StepHead />
    <slot />
    <Mascot v-if="mascot" class="stage-mascot" :pose="mascot" :who="who" :size="170" />
  </div>
</template>
