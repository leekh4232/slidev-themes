<script setup lang="ts">
// 본문 슬라이드. Slidev 기본 본문.
import { useThemeDeck } from '../look'
useThemeDeck()
</script>

<template>
  <div class="slidev-layout default">
    <slot />
  </div>
</template>
