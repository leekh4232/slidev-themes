<!-- 테두리 상자. kind: yel · soft · navy -->
<script setup>defineProps({ top: String, kind: String })</script>
<template><div class="box" :class="kind"><small v-if="top">{{ top }}</small><b><slot /></b></div></template>
