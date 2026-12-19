<!-- onair 테마에서 가져옴(hossam 색 · 직각 규칙으로 다듬음). 픽셀 로봇. <Bot :mood="['', 'dots', 'sweat']" tag="신입" />
  mood: 표정 · 말풍선. 글 하나 또는 단계별 배열
    '' 보통 · dots 생각 중(…) · sweat 진땀 · alert 놀람(!) · happy 웃음 · sad 시무룩 · talk 입을 움직임
  tag: 아래 이름표 · size: 칸 하나의 px(기본 7) -->
<script setup>
import { computed } from 'vue'
import { useStep } from '../step'
const props = defineProps({ mood: [String, Array], tag: String, size: { type: Number, default: 7 } })
const { pick } = useStep()
const m = computed(() => pick(props.mood) ?? '')
// 14×13 칸. a 안테나 끝 · d 진한 초록 · b 몸 · h 반짝임 · e 눈 · m 입
const ART = [
  '......aa......',
  '.......d......',
  '..bbbbbbbbbb..',
  '..bhhbbbbbbb..',
  '..bbeebbeebb..',
  '..bbeebbeebb..',
  '..bbbbbbbbbb..',
  '..bbbmmmmbbb..',
  '..bbbbbbbbbb..',
  '...dddddddd...',
  '.bbbbbbbbbbbb.',
  'bdbbbbbbbbbbdb',
  '..bb......bb..',
]
const COL = { a: '#ffd36b', d: '#1f7f4e', b: '#3ccf86', h: '#9af5c6', e: '#0f1a14', m: '#0f1a14' }
const MOUTH = {
  happy: [[4, 6], [5, 7], [6, 7], [7, 7], [8, 7], [9, 6]],
  sad: [[4, 8], [5, 7], [6, 7], [7, 7], [8, 7], [9, 8]],
  alert: [[6, 7], [7, 7], [6, 8], [7, 8]],
}
const cells = computed(() => {
  const out = []
  ART.forEach((row, y) => [...row].forEach((ch, x) => {
    if (ch === '.') return
    let c = ch === 'm' ? 'b' : ch
    if (ch === 'e' && m.value === 'happy' && y === 5) c = 'b'   // 웃는 눈: 아래 칸을 지움
    if (ch === 'e' && m.value === 'sad' && y === 4) c = 'b'     // 처진 눈: 위 칸을 지움
    out.push({ x, y, c })
  }))
  const mouth = MOUTH[m.value] ?? [[5, 7], [6, 7], [7, 7], [8, 7]]
  mouth.forEach(([x, y]) => out.push({ x, y, c: 'm', mouth: true }))
  return out
})
</script>
<template>
  <div class="oa-bot" :class="['mood-' + (m || 'idle')]" :style="{ '--px': size + 'px' }">
    <div class="bot-art">
      <svg :width="14 * size" :height="13 * size" viewBox="0 0 14 13" shape-rendering="crispEdges">
        <rect v-for="(p, i) in cells" :key="i" :x="p.x" :y="p.y" width="1.02" height="1.02" :fill="COL[p.c]" :class="{ mouth: p.mouth }" />
      </svg>
      <Transition name="bot-pop">
        <span v-if="m === 'dots'" key="dots" class="bot-say dots"><i /><i /><i /></span>
        <span v-else-if="m === 'sweat'" key="sweat" class="bot-say sweat" />
        <span v-else-if="m === 'alert'" key="alert" class="bot-say alert">!</span>
      </Transition>
    </div>
    <div class="bot-shadow" />
    <span v-if="tag" class="bot-tag">{{ tag }}</span>
  </div>
</template>
