<!-- 쪽 프런트매터 pose 로 세우는 캐릭터. 자리의 기본값은 레이아웃이 넘긴다 -->
<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import Standee from '../../_core/components/Standee.vue'
defineProps<{ x?: number; y?: number; h?: number }>()
const { $frontmatter: fm } = useSlideContext()
</script>

<template>
  <Standee v-if="fm.pose" :pose="fm.pose" :x="fm.poseX ?? x" :y="fm.poseY ?? y" :h="fm.poseH ?? h" />
</template>
