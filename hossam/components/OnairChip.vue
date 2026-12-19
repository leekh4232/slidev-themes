<!-- onair 테마에서 가져옴(hossam 색 · 직각 규칙으로 다듬음). 작은 딱지. <OnairChip kind="grn" dot>LIVE</OnairChip>  kind: grn · amb · blu · red (생략하면 회색), dot: 앞에 네모 점 -->
<script setup>defineProps({ kind: String, dot: Boolean })</script>
<template><span class="oa-chip" :class="[kind, { dot }]"><slot /></span></template>
