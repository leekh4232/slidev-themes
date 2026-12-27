<!-- 그림 위의 작은 움직임. 감싼 칸(position 이 있는 가장 가까운 조상)을 채우고, 자리는 그 칸 기준 px 다.
  되풀이의 길이는 loop초의 약수라서 loop초마다 처음과 똑같아진다(한 바퀴만 녹화해 이어 붙일 수 있다). 규칙을 고칠 때도 지킨다
  snow·dust: 날리는 눈, 빛 속의 먼지. inside(다각형, "x y, x y, …") 안에서만 보인다
  mist: 흐르는 안개. at [왼쪽, 위, 너비, 높이]
  glow: 등불의 빛. at [가운데 x, 가운데 y, 반지름]
  ripple: 물에 비친 빛의 일렁임. at [왼쪽, 위, 너비, 높이], picture는 일렁일 그림 -->
<script setup lang="ts">
export type Move =
  | { kind: 'snow' | 'dust'; inside: string; count?: number }
  | { kind: 'mist'; at: [number, number, number, number] }
  | { kind: 'glow'; at: [number, number, number] }
  | { kind: 'ripple'; at: [number, number, number, number] }

const { moves, loop = 12, picture } = defineProps<{ moves: Move[]; loop?: number; picture?: string }>()

const px = (value: number) => `${value.toFixed(1)}px`

/** 열 때마다 같은 자리에 흩어지게 하는 난수 */
function scatter(seed: number) {
  return () => {
    seed = (seed * 1103515245 + 12345) % 2147483648
    return seed / 2147483648
  }
}

function bits({ kind, inside, count = kind === 'snow' ? 46 : 26 }: Extract<Move, { inside: string }>) {
  const points = inside.split(',').map(point => point.trim().split(/\s+/).map(Number))
  const [xs, ys] = [0, 1].map(i => points.map(point => point[i]))
  const [left, top, right, bottom] = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]
  const random = scatter(7)
  return Array.from({ length: count }, () => {
    const seconds = loop / (random() < 0.35 ? 2 : 1)
    const size = kind === 'snow' ? 2 + random() * 3 : 1.5 + random() * 1.8
    const from = kind === 'snow' ? top - 10 : top + random() * (bottom - top)
    return {
      left: px(left + random() * (right - left)), top: px(from), width: px(size), height: px(size),
      '--dx': px((random() - 0.6) * 60), '--dy': px(kind === 'snow' ? bottom - top + 20 : -20 - random() * 40), '--full': (0.5 + random() * 0.45).toFixed(2),
      animationDuration: `${seconds}s`, animationDelay: `${(-random() * seconds).toFixed(2)}s`,
    }
  })
}

const clip = (inside: string) => ({ clipPath: `polygon(${inside.split(',').map(point => point.trim().split(/\s+/).map(each => `${each}px`).join(' ')).join(',')})` })
const box = ([left, top, width, height]: number[]) => ({ left: `${left}px`, top: `${top}px`, width: `${width}px`, height: `${height}px` })
</script>

<template>
  <div class="moves" :style="{ '--loop': `${loop}s` }">
    <template v-for="(move, i) in moves" :key="i">
      <div v-if="move.kind === 'snow' || move.kind === 'dust'" class="field" :style="clip(move.inside)"><i v-for="(bit, n) in bits(move)" :key="n" :class="move.kind" :style="bit" /></div>
      <div v-else-if="move.kind === 'mist'" class="mist" :style="box(move.at)"><i v-for="n in 3" :key="n" /></div>
      <div v-else-if="move.kind === 'glow'" class="glow" :style="box([move.at[0] - move.at[2], move.at[1] - move.at[2], move.at[2] * 2, move.at[2] * 2])" />
      <div v-else class="ripple" :style="box(move.at)"><div v-for="n in 2" :key="n"><img :src="picture" :style="{ left: `${-move.at[0] + (n === 1 ? 4 : -4)}px`, top: `${-move.at[1]}px` }"></div></div>
    </template>
  </div>
</template>

<style scoped>
.moves,.field{position:absolute;inset:0;pointer-events:none}
.field i{position:absolute;border-radius:50%}
.snow{background:#fff;opacity:var(--full);animation:fall linear infinite}
.dust{background:#fff3cf;box-shadow:0 0 4px #ffe9b0;animation:drift ease-in-out infinite}
.mist{position:absolute;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,#0000,#000 15% 85%,#0000);mask-image:linear-gradient(90deg,#0000,#000 15% 85%,#0000)}
.mist i{position:absolute;left:0;width:90%;height:60%;background:radial-gradient(closest-side,#dfe8ffb0,#dfe8ff55 55%,#dfe8ff00);animation:flow var(--loop) linear infinite}
.mist i:nth-child(2){top:22%;animation-delay:calc(var(--loop) / -3)}
.mist i:nth-child(3){top:42%;animation-delay:calc(var(--loop) / -1.5)}
.glow{position:absolute;background:radial-gradient(closest-side,#ffc46a99,#ff9a3c40 45%,#ff9a3c00);animation:flicker var(--loop) ease-in-out infinite}
.ripple{position:absolute;overflow:hidden;-webkit-mask-image:radial-gradient(closest-side,#000 55%,#0000);mask-image:radial-gradient(closest-side,#000 55%,#0000)}
.ripple div{position:absolute;inset:0;-webkit-mask:linear-gradient(#0000,#000 25% 40%,#0000 65%) 0 0/100% 40px;mask:linear-gradient(#0000,#000 25% 40%,#0000 65%) 0 0/100% 40px;animation:wave calc(var(--loop) / 2) linear infinite}
.ripple div:nth-child(2){animation-delay:calc(var(--loop) / -4)}
.ripple img{position:absolute;width:1280px;height:720px;max-width:none}
@keyframes fall{to{transform:translate(var(--dx),var(--dy))}}
@keyframes drift{0%,100%{opacity:0}50%{opacity:var(--full)}to{transform:translate(var(--dx),var(--dy))}}
@keyframes flow{0%{opacity:0;transform:translateX(-55%)}25%,75%{opacity:1}to{opacity:0;transform:translateX(65%)}}
@keyframes flicker{0%,100%{opacity:.35}14%{opacity:.75}23%{opacity:.5}38%{opacity:.9}52%{opacity:.45}67%{opacity:.8}76%{opacity:.6}88%{opacity:.85}}
@keyframes wave{to{-webkit-mask-position:0 80px;mask-position:0 80px}}
/* 움직임 끄기: 그 자리에 멈춘다(되풀이 중간에서 시작하므로 흩어진 모습 그대로) */
html.no-anim .moves *{animation-play-state:paused}
@media (prefers-reduced-motion:reduce){.moves *{animation-play-state:paused}}
</style>
