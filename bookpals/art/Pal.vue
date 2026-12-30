<script setup lang="ts">
// 책 친구 한 권. 몸(책) · 책등 · 얼굴 · 팔다리 · 든 물건. 자세와 표정의 값은 scenes.ts
import { computed } from 'vue'
import { ARMS, BOOKS, FRONT_ARMS, MOODS, type Arm, type Pal } from './scenes'
import { STAR } from './shapes'
const { pal } = defineProps<{ pal: Pal }>()

const INK = '#1D1B3A'   // 책 위에 그리는 선. 책 색은 두 모드가 같으므로 이 색도 바꾸지 않는다. 몸 밖의 팔다리는 --bp-limb
const LIE = 56          // 누운 책의 두께
const EYES: Record<string, string> = {
  arc: 'M-24 3q7-11 14 0M10 3q7-11 14 0',
  shut: 'M-24-3q7 9 14 0M10-3q7 9 14 0',
  wink: 'M10 2q7-11 14 0',
}
const MOUTHS: Record<string, string> = {
  smile: 'M-8 10q8 9 16 0',
  flat: 'M-6 13h12',
  slant: 'M-8 16q6-6 16-3',
  sad: 'M-8 17q8-9 16 0',
  wobble: 'M-10 16q5-7 10-1t10-1',
}

const book = computed(() => BOOKS[pal.who])
const mood = computed(() => ({ look: [0, 0], brow: '', tear: false, ...MOODS[pal.mood] }))
const lying = computed(() => pal.legs === 'lie')

const legs = computed(() => {
  const { h, leg: a } = book.value
  return {
    stand: `M${-a} ${h - 4}v48h-13M${a} ${h - 4}v48h13`,
    walk: `M${-a} ${h - 4}l-15 48h15M${a} ${h - 4}l13 48h15`,
    sit: `M${-a} ${h - 4}q0 16-20 16h-10M${a} ${h - 4}q0 16 20 16h10`,
    jump: `M${-a} ${h - 4}l-10 22l-17 3M${a} ${h - 4}l10 22l17 3`,
    lie: '',
  }[pal.legs ?? 'stand']
})
// side: -1 왼쪽, 1 오른쪽(보는 사람 기준)
function arm(side: number, pose?: Arm) {
  if (!pose || lying.value) return null
  const { w, arm: y, k } = book.value
  const x = side * (w / 2 - 2)
  if (pose in FRONT_ARMS) {
    const [bend, dy, gap] = FRONT_ARMS[pose as keyof typeof FRONT_ARMS]
    const hand = [side * gap * k, y + dy * k]
    return { front: true, hand, d: `M${x} ${y}Q${x * 0.9} ${y + bend * k} ${hand[0]} ${hand[1]}` }
  }
  const [cx, cy, hx, hy] = ARMS[pose as keyof typeof ARMS].map(v => v * k)
  return { front: false, hand: [x + side * hx, y + hy], d: `M${x} ${y}q${side * cx} ${cy} ${side * hx} ${hy}` }
}
const left = computed(() => arm(-1, pal.l))
const right = computed(() => arm(1, pal.r))
const arms = (front: boolean) => [left.value, right.value].filter(a => a?.front === front).map(a => a!.d).join('')
const at = (hand?: number[]) => `translate(${hand?.join(' ')})`
</script>

<template>
  <g :transform="`translate(${pal.x} ${pal.top}) rotate(${pal.tilt ?? 0} 0 ${book.h})`">
    <path class="bp-limb" :d="legs + arms(false)" />
    <g v-if="lying">
      <rect :x="-book.h / 2" width="40" :height="LIE" rx="12" :fill="book.shade" />
      <rect :x="-book.h / 2 + 14" :width="book.h - 14" :height="LIE" rx="12" :fill="book.fill" />
      <rect :x="book.h / 2 - 20" y="8" width="20" :height="LIE - 16" fill="#fff" />
    </g>
    <g v-else>
      <rect :x="-book.w / 2" :width="book.w" :height="book.h" rx="16" :fill="book.fill" />
      <rect :x="-book.w / 2" :width="book.spine" :height="book.h" :rx="book.spine / 2" :fill="book.shade" />
      <path v-if="pal.who === 'yellow'" d="M-17 232h56M-17 256h32" :stroke="book.shade" stroke-width="12" stroke-linecap="round" />
    </g>

    <g :transform="lying ? `translate(0 24) scale(.8)` : `translate(${book.face.join(' ')}) scale(${book.k})`">
      <g fill="#fff" opacity=".55"><ellipse cx="-31" cy="12" rx="8" ry="5" /><ellipse cx="31" cy="12" rx="8" ry="5" /></g>
      <g :transform="at(mood.look)" fill="none" :stroke="INK" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
        <g v-if="mood.eyes === 'dot' || mood.eyes === 'wink'" :fill="INK" stroke="none">
          <ellipse cx="-17" rx="5.5" ry="7.5" /><ellipse v-if="mood.eyes === 'dot'" cx="17" rx="5.5" ry="7.5" />
        </g>
        <g v-if="mood.eyes === 'big'" stroke="none">
          <g :fill="INK"><ellipse cx="-17" rx="7.5" ry="10" /><ellipse cx="17" rx="7.5" ry="10" /></g>
          <g fill="#fff"><circle cx="-14.5" cy="-4" r="3" /><circle cx="19.5" cy="-4" r="3" /></g>
        </g>
        <path v-if="EYES[mood.eyes]" :d="EYES[mood.eyes]" />
        <path v-if="mood.brow" :d="mood.brow" />
        <path v-if="mood.mouth === 'open'" d="M-9 11h18q-1 12-9 12t-9-12z" :fill="INK" />
        <ellipse v-else-if="mood.mouth === 'o'" cy="16" rx="5" ry="6.5" :fill="INK" stroke="none" />
        <path v-else :d="MOUTHS[mood.mouth]" />
        <path v-if="mood.tear" d="M27 12q9 13 0 18q-9-5 0-18z" fill="#CDEBFF" stroke="none" />
      </g>
    </g>

    <g v-if="pal.item === 'book'" :transform="`translate(0 ${book.arm + 24})`" stroke-linejoin="round">
      <path d="M0 6Q-22-8-50-2V42Q-22 36 0 50Q22 36 50 42V-2Q22-8 0 6z" fill="#fff" :stroke="INK" stroke-width="5" />
      <path d="M0 8V48" :stroke="INK" stroke-width="4" />
    </g>
    <path class="bp-limb" :style="{ stroke: INK }" :d="arms(true)" />
    <g v-if="pal.item === 'lens'" :transform="at(right?.hand)" class="bp-limb">
      <path d="M0 6V-18" /><circle cy="-42" r="24" fill="#fff" />
    </g>
    <path v-if="pal.item === 'star'" :transform="`${at(right?.hand)} translate(4 -26)`" :d="STAR" fill="#FFD84D" stroke="#FFD84D" stroke-width="8" stroke-linejoin="round" />
    <g v-if="pal.item === 'bundle'" :transform="at(left?.hand)">
      <path class="bp-limb" d="M22 20L-44-40" />
      <path d="M-44-40q-34 8-32 38q2 24 32 24t32-24q2-30-32-38z" fill="#FFD84D" />
      <path d="M-44-38l-15-11M-44-38l4-18" stroke="#F0BE1E" stroke-width="9" stroke-linecap="round" />
    </g>
  </g>
</template>
