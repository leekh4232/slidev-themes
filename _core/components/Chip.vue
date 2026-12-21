<script setup lang="ts">
// 칩(글 사이의 작은 라벨). 받은 프롭으로 모양을 고른다(_core/look.ts 의 usePick).
//  - kind = soft · outline · dashed · fill 이나 color → 색 테두리 칩(parts/ChipBase), kind = grn · amb · blu · red · gray 나 dot → 알약 딱지(Pill). 프롭 설명은 고른 파일
//  - 둘 다 없으면 onair 테마는 알약 딱지, 그 밖은 색 테두리 칩
import Pill from './Pill.vue'
import ChipBase from './parts/ChipBase.vue'
import { usePick } from '../look'
defineOptions({ inheritAttrs: false })
const PILL = ['grn', 'amb', 'blu', 'red', 'gray']
const Render = usePick((has, attrs, look) =>
  has('dot') || PILL.includes(attrs.kind as string) || (!has('kind', 'color') && look === 'st-round') ? Pill : ChipBase)
</script>

<template><Render /></template>
