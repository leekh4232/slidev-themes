<!-- 큰 숫자. <Num top="설명" v="104개" sub="5개 중 1개" color="red" big /> -->
<script setup>defineProps({ top: String, v: String, sub: String, color: String, big: Boolean })</script>
<template>
  <div class="num" :class="{ big }"><small>{{ top }}</small><b :class="color">{{ v }}</b><em v-if="sub || $slots.default"><slot><span class="hl">{{ sub }}</span></slot></em></div>
</template>
