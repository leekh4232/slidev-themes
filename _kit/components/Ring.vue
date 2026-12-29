<!-- 숫자 고리. 끝까지 가면 반대쪽 끝으로 이어지는 표현 범위를 보여 준다.
  name · range: 가운데 글자   nums: 이음매를 가운데 두고 왼쪽 셋, 오른쪽 셋   far: 맨 아래 숫자
  steps[].at: 0~5 번째 숫자에 불을 켠다 · steps[].want: 그 숫자 바깥에 적을, 넣으려던 값 -->
<script setup lang="ts">
import { computed } from 'vue'
import { useStep } from '../step'

type Step = { at?: number; want?: string }
const props = defineProps<{ name: string; range: string; nums: (string | number)[]; far: string | number; steps?: Step[] }>()
const click = useStep()
const now = computed<Step>(() => props.steps?.[click.value] ?? {})
const spot = (deg: number, r: number) => ({ x: 350 + r * Math.sin(deg * Math.PI / 180), y: 212 - r * Math.cos(deg * Math.PI / 180) })
const dots = computed(() => props.nums.map((n, i) => ({ n, ...spot(i * 32 - 80, 130), out: spot(i * 32 - 80, 188) })))
</script>

<template>
  <svg class="num-ring" viewBox="0 0 700 380">
    <circle class="track" cx="350" cy="212" r="130" />
    <line class="seam" x1="350" y1="50" x2="350" y2="118" />
    <text class="name" x="350" y="205">{{ name }}</text>
    <text class="range" x="350" y="240">{{ range }}</text>
    <g><circle class="dot" cx="350" cy="342" r="29" /><text x="350" y="342">{{ far }}</text></g>
    <g v-for="(d, i) in dots" :key="i" :class="{ on: now.at === i }">
      <circle class="dot" :cx="d.x" :cy="d.y" r="31" /><text :x="d.x" :y="d.y">{{ d.n }}</text>
      <text v-if="now.at === i && now.want" class="want" :x="d.out.x" :y="d.out.y">{{ now.want }}</text>
    </g>
  </svg>
</template>
