<script setup lang="ts">
// 카드. 받은 프롭으로 모양을 고른다(_core/look.ts 의 usePick, 프롭 설명은 고른 파일).
//  - k · t · acc · sm · lg · dim → 머리말 카드(Panel), num · label · title · kind · glow → 번호 카드(parts/CardOnair)
//  - 둘 다 없으면 jussam 계열 테마는 머리말 카드, 그 밖은 번호 카드
import Panel from './Panel.vue'
import CardOnair from './parts/CardOnair.vue'
import { usePick } from '../look'
defineOptions({ inheritAttrs: false })
const Render = usePick((has, _, look) =>
  has('k', 't', 'acc', 'sm', 'lg', 'dim') || (!has('num', 'label', 'title', 'kind', 'glow') && look === 'st-jussam') ? Panel : CardOnair)
</script>

<template><Render /></template>
