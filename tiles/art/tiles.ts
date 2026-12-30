// 도형 타일 무늬. 씨앗 값과 쪽 번호가 같으면 늘 같은 무늬가 나온다. 자리는 모두 1280×720 쪽 기준 px 이고, 그리는 일은 slide-bottom.vue 가 한다.

export type Hue = 'blue' | 'red' | 'yellow' | 'green' | 'pink'
export type Color = Hue | 'ink' | 'paper'
export type Shape = 'quarter' | 'circle' | 'arcs' | 'leaf' | 'bars' | 'dots' | 'corner' | 'half' | 'none'
export type Tile = { x: number; y: number; s: number; bg: Color; fg: Color; shape: Shape; rot: number; step: number }
// 격자 한 덩어리. s: 칸 한 변 · nx, ny: 가로 · 세로 칸 수(기본 1) · colors: 이 덩어리만 쓰는 색 · bg, fg, shapes: 정해 둔 색과 칸 차례대로의 도형
type Block = { x: number; y: number; s: number; nx?: number; ny?: number; colors?: Color[]; bg?: Color; fg?: Color; shapes?: Shape[] }

const HUES: Hue[] = ['blue', 'red', 'yellow', 'green', 'pink']
// 자주 나와야 하는 도형은 여러 번 적는다
const SHAPES: Shape[] = ['quarter', 'quarter', 'leaf', 'leaf', 'circle', 'arcs', 'bars', 'dots', 'corner']
// 칸의 변에 닿지 않는 도형. 쪽 바탕과 같은 색으로 그려도 칸의 네모가 깨져 보이지 않는다
const INNER: Shape[] = ['leaf', 'circle', 'dots']

// 씨앗 값이 정하는 색 차례. 0: 인용 바탕, 1 · 2: 간지, 3: 마무리, 4: 나란히 놓는 쪽의 반쪽과 한 줄 평
export const hues = (seed: number) => HUES.map((_, i) => HUES[(seed + 4 + i) % HUES.length])

// 0 이상 1 미만의 난수(mulberry32)
function random(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = Math.imul(a ^ (a >>> 15), a | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// 쪽의 왼쪽 끝 · 본문 폭. styles/tiles.css 의 쪽 여백(72px)과 같다
const LEFT = 72, WIDTH = 1136, TOP = 128

// 타일 자리. 이름은 쪽 프런트매터 tiles 에 적는다(예: tiles: steps 5). n 은 이름 뒤의 숫자
const PLACES: Record<string, (n: number, hue: Hue[]) => Block[]> = {
  none: () => [],
  cover: (_, hue) => [
    { x: 920, y: 120, s: 240, bg: hue[0], fg: hue[0] === 'yellow' ? 'red' : 'yellow', shapes: ['circle'] },
    { x: 680, y: 0, s: 120, nx: 5, ny: 6 },
  ],
  right: () => [{ x: 800, y: 0, s: 480 }, { x: 800, y: 480, s: 240, nx: 2 }],
  left: () => [{ x: 0, y: 240, s: 480 }, { x: 0, y: 0, s: 240, nx: 2 }],
  pillar: () => [{ x: 1136, y: 0, s: 144, ny: 5 }],
  wall: () => [{ x: 0, y: 0, s: 240, ny: 3 }],
  floor: () => [{ x: 0, y: 592, s: 128, nx: 10 }],
  hem: () => [{ x: 0, y: 640, s: 80, nx: 16 }],
  flag: () => [{ x: 800, y: 0, s: 96, nx: 5 }],
  stairs: () => [{ x: 1100, y: 0, s: 180, ny: 4 }, { x: 920, y: 360, s: 180, ny: 2 }, { x: 740, y: 540, s: 180 }],
  middle: () => [{ x: 580, y: 0, s: 120, ny: 6 }],
  // 본문 폭을 n 칸으로 나눈 띠. 칸마다 아래에 글이 한 단씩 온다
  steps: n => [{ x: LEFT, y: TOP, s: WIDTH / n, nx: n }],
  // 별점: 다섯 칸 가운데 점수만큼 원을 채운다. 0.5 는 반원
  rating: n => [{ x: LEFT, y: TOP, s: WIDTH / 5, nx: 5, shapes: [0, 1, 2, 3, 4].map(i => n - i >= 1 ? 'circle' : n - i >= 0.5 ? 'half' : 'none') }],
  // 카드형 쪽의 칸마다 놓는 작은 판. 판마다 다른 색 세 가지
  panels: (n, hue) => {
    const w = (WIDTH - 64 * (n - 1)) / n
    return Array.from({ length: n }, (_, i) => ({
      x: LEFT + i * (w + 64), y: TOP, s: w / 4, nx: 4, ny: n > 2 ? 2 : 1, colors: [hue[(i * 2) % 5], hue[(i * 2 + 1) % 5], 'ink'] as Color[],
    }))
  },
}
export const hasPlace = (name: string) => name in PLACES

const overlap = (p: number, ps: number, q: number, qs: number) => Math.min(p + ps, q + qs) - Math.max(p, q)

export function mosaic({ place, n, seed, page, ground }: { place: string; n: number; seed: number; page: number; ground?: Color }) {
  const rand = random(seed * 101 + page)
  const pick = <T,>(list: T[]) => list[Math.floor(rand() * list.length)]
  // 앞의 조건부터 지키는 후보에서 고르고, 남는 것이 없으면 뒤로 갈수록 조건을 푼다
  const pickFrom = <T,>(list: T[], ...avoid: T[][]) => pick(avoid.map(a => list.filter(v => !a.includes(v))).find(l => l.length) ?? list)
  const tiles: Tile[] = []
  for (const b of PLACES[place](n, hues(seed))) {
    const { nx = 1, ny = 1, s, colors = [...HUES, 'ink'] as Color[] } = b
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const x = b.x + i * s, y = b.y + j * s
      const near = tiles.map(t => ({ t, w: overlap(x, s, t.x, t.s), h: overlap(y, s, t.y, t.s) })).filter(({ w, h }) => w > -1 && h > -1)
      if (near.some(({ w, h }) => w > 1 && h > 1)) continue // 큰 타일이 이미 놓인 자리
      const side = near.filter(({ w, h }) => w > 1 || h > 1).map(({ t }) => t)
      const bgs = side.map(t => t.bg), fgs = side.map(t => t.fg)
      const bg = b.bg ?? pickFrom(colors.filter(c => c !== ground), [...bgs, ...fgs], bgs)
      const fg = b.fg ?? pickFrom([...colors, 'paper'] as Color[], [bg, ...bgs, ...fgs], [bg, ...bgs], [bg])
      const shape = b.shapes?.[j * nx + i] ?? pickFrom(place !== 'cover' && fg === (ground ?? 'paper') ? INNER : SHAPES, side.map(t => t.shape))
      tiles.push({ x, y, s, bg, fg, shape, rot: b.shapes ? 0 : pick([0, 90, 180, 270]), step: i + j })
    }
  }
  return tiles
}

// 한 변이 100 이고 가운데가 (0,0) 인 칸에 그리는 도형
const circle = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0z`
export const PATHS: Record<Shape, string> = {
  quarter: 'M-50 -50A100 100 0 0 1 50 50H-50z',
  circle: circle(0, 0, 36),
  arcs: 'M-50 0A50 50 0 0 1 50 0zM-50 50A50 50 0 0 1 50 50z',
  leaf: 'M-50 50A100 100 0 0 1 50 -50A100 100 0 0 1 -50 50z',
  bars: [0, 1, 2].map(i => `M-50 ${-50 + i * 33.34}h100v16.67h-100z`).join(''),
  dots: [-21, 21].flatMap(x => [-21, 21].map(y => circle(x, y, 21))).join(''),
  corner: 'M-50 50H50V-50z',
  half: 'M0 -36A36 36 0 0 0 0 36z',
  none: '',
}
