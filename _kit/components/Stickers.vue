<!-- 스티커 카드. 첫 장은 처음부터 보이고, 클릭할 때마다 하나씩 더 나타난다.
  items: [{ icon: '🧰', title, text }] -->
<script setup lang="ts">
import { inline, useStep } from '../step'

defineProps<{ items: { icon: string; title: string; text?: string }[] }>()
const click = useStep()
</script>

<template>
  <div class="stickers">
    <div v-for="(c, i) in items" :key="i" class="sticker" :class="{ off: click < i, on: click === i }">
      <span class="icon">{{ c.icon }}</span>
      <b v-html="inline(c.title)" />
      <p v-if="c.text" v-html="inline(c.text)" />
    </div>
  </div>
</template>
