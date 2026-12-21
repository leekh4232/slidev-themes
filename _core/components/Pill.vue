<!-- 작은 딱지. <Pill kind="grn" dot>LIVE</Pill>  kind: grn · amb · blu · red (생략하면 회색), dot: 앞에 빛나는 점 -->
<script setup>defineProps({ kind: String, dot: Boolean })</script>
<template><span class="oa-chip" :class="[kind, { dot }]"><slot /></span></template>
