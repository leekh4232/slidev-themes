<script setup lang="ts">
// 막대 차트. 받은 프롭으로 모양을 고른다(_core/look.ts 의 usePick, 프롭 설명은 고른 파일).
//  - labels · groups → 나란한 세로 막대(ColBars), items → 제목 · 출처가 붙는 가로 막대(parts/BarsEditorial), rows → 가로 막대(parts/BarsOnair)
import ColBars from './ColBars.vue'
import BarsOnair from './parts/BarsOnair.vue'
import BarsEditorial from './parts/BarsEditorial.vue'
import { usePick } from '../look'
defineOptions({ inheritAttrs: false })
const Render = usePick(has => has('groups', 'labels') ? ColBars : has('items') ? BarsEditorial : BarsOnair)
</script>

<template><Render /></template>
