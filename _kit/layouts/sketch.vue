<script setup lang="ts">
// 종이 질감 쪽. 배경이 투명한 손그림 조각을 제목 아래에 겹쳐 두고 클릭마다 하나씩 띄운다
import { useSlideContext } from '@slidev/client'

defineOptions({ inheritAttrs: false })
const { $frontmatter: fm } = useSlideContext()
</script>

<template>
  <div class="slidev-layout kit sketch" :class="{ 'on-paper': fm.paper !== false }">
    <component :is="fm.level === 3 ? 'h3' : 'h2'">{{ fm.title }}</component>
    <slot />
  </div>
</template>
