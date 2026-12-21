<script setup lang="ts">
// 흐름도. 받은 프롭으로 모양을 고른다(_core/look.ts 의 usePick, 프롭 설명은 고른 파일).
//  - nodes → 좌표 흐름도(NodeFlow), steps → 단계 배열 흐름도(parts/FlowEditorial), 둘 다 없으면 슬롯 <li> 의 가로 흐름도(Steps type="flow")
import Steps from './Steps.vue'
import NodeFlow from './NodeFlow.vue'
import FlowEditorial from './parts/FlowEditorial.vue'
import { h, type FunctionalComponent } from 'vue'
import { usePick } from '../look'
defineOptions({ inheritAttrs: false })
const StepsFlow: FunctionalComponent = (props, { slots }) => h(Steps, { ...props, type: 'flow' }, slots)
const Render = usePick(has => has('nodes') ? NodeFlow : has('steps') ? FlowEditorial : StepsFlow)
</script>

<template><Render /></template>
