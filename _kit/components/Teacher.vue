<!-- 호쌤 캐릭터. pose: assets 의 파일 이름(확장자 빼고) · at: left | right(기본) · tall-left | tall-right
  표지와 간지에는 본문 끝에 <Teacher pose="wave" /> 로 직접 넣고, layout: kit 에서는 틀이 알아서 넣는다 -->
<script lang="ts">
const files = import.meta.glob<string>('../assets/*.webp', { eager: true, import: 'default' })
const POSES = Object.fromEntries(Object.entries(files).map(([path, url]) => [path.match(/([\w-]+)\.webp$/)![1], url]))
// 쪽을 넘길 때 늦게 나타나지 않게 미리 받아 둔다
for (const url of Object.values(POSES)) new Image().src = url
</script>

<script setup lang="ts">
withDefaults(defineProps<{ pose?: string; at?: string }>(), { pose: 'open', at: 'right' })
</script>

<template>
  <div class="teacher" :class="at" aria-hidden="true"><img :src="POSES[pose]" :class="pose" /></div>
</template>
