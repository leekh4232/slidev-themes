<script setup lang="ts">
// 장면 하나(scenes.ts 의 이름). box 가 없는 장면은 쪽 전체(960×540)에 그린다. 크기는 CSS 변수 --s(장면 한 칸이 몇 px 인지)
import { computed } from 'vue'
import { SCENES } from './scenes'
import { STAR } from './shapes'
import Pal from './Pal.vue'
const props = defineProps<{ name: string }>()
const scene = computed(() => SCENES[props.name])
const box = computed(() => scene.value?.box ?? [960, 540])
</script>

<template>
  <svg v-if="scene" class="bp-scene" :class="{ full: !scene.box }" :viewBox="`0 0 ${box.join(' ')}`" :style="{ '--w': box[0], '--h': box[1] }" aria-hidden="true">
    <Pal v-for="(pal, i) in scene.pals" :key="i" :pal="pal" />
    <g v-for="(bit, i) in scene.bits" :key="i" :transform="`translate(${bit.x} ${bit.y}) scale(${bit.s ?? 1})`">
      <text v-if="bit.kind === 'ask'" class="bp-ask" text-anchor="middle">?</text>
      <path v-else-if="bit.kind === 'star'" :d="STAR" :fill="bit.fill ?? '#FFD84D'" :stroke="bit.fill ?? '#FFD84D'" stroke-width="8" stroke-linejoin="round" />
      <path v-else-if="bit.kind === 'moon'" d="M6-30A31 31 0 1 0 30 12A26 26 0 0 1 6-30z" fill="#FFD84D" />
      <path v-else-if="bit.kind === 'spark'" class="bp-limb" d="M0-8V-24M-24 0l-11-13M24 0l11-13" />
      <path v-else-if="bit.kind === 'heart'" d="M0 24C-40-2-26-28-10-24Q-2-22 0-14Q2-22 10-24C26-28 40-2 0 24z" fill="#FF7A59" />
      <g v-else-if="bit.kind === 'think'" class="bp-bubble">
        <ellipse rx="54" ry="34" /><circle cx="-30" cy="44" r="9" /><circle cx="-42" cy="62" r="5" />
        <g class="bp-dots"><circle cx="-20" r="5.5" /><circle r="5.5" /><circle cx="20" r="5.5" /></g>
      </g>
      <g v-else-if="bit.kind === 'note'" class="bp-dots">
        <path class="bp-limb" d="M-2 14V-22L24-30V6" /><ellipse cx="-10" cy="15" rx="11" ry="8" /><ellipse cx="16" cy="7" rx="11" ry="8" />
      </g>
    </g>
  </svg>
</template>
