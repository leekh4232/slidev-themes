<!-- 큰 숫자 칸. <Stat top="사용량" v="3배" sub="6.2 대비" kind="grn" glow big />
  top: 위 작은 설명 · v: 숫자 · sub: 아래 설명(슬롯이 있으면 슬롯) · kind: grn · amb · blu · red · gray · glow · big: 가운데 정렬의 아주 큰 숫자 -->
<script setup>defineProps({ top: String, v: String, sub: String, kind: String, glow: Boolean, big: Boolean })</script>
<template>
  <div class="stat" :class="[kind, { glow, big }]">
    <small v-if="top">{{ top }}</small>
    <b>{{ v }}</b>
    <em v-if="sub || $slots.default"><slot>{{ sub }}</slot></em>
  </div>
</template>
