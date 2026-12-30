// 항해 지도 그림의 기본 조각과, 덱이 자기 장면 · 캐릭터 그림을 넘기는 통로. 그리는 것은 components/SeaMap.vue · MapLabel.vue · Standee.vue.
// 덱은 이 파일 하나만 import 한다
//   art/scenes.ts   import { island, route, … } from '<테마 폴더>/_core/sea' 로 장면을 만들어 이름을 붙인다
//   setup/main.ts   export default seaSetup({ scenes })
//                   자기 캐릭터 그림을 쓸 때는 poses: import.meta.glob('../img/pose/*.webp', { eager: true, import: 'default' }) 도 넘긴다
// 좌표는 1280×720 쪽 기준 px. 색은 테마 토큰(--sea-*, 기본값은 SeaMap.vue)을 가리키므로 어느 테마에서나 그 테마의 색이 된다
import { inject } from 'vue'

// 항로선은 모든 쪽에서 왼쪽 끝 (0, EDGE)으로 들어와 오른쪽 끝 (1280, EDGE)으로 나간다. 그래야 쪽이 옆으로 밀릴 때 선이 이어진다
export const EDGE = 640
// 캐릭터가 서는 쪽에서는 그림판이 (0, EDGE) 기준으로 줄어든다(SeaMap 의 --sea-fit). 줄어도 오른쪽 끝에 닿도록 FAR 까지 긋고, 나가는 항로선은 OUT 으로 끝낸다
export const FAR = 1560, OUT = `1300 ${EDGE}H${FAR}`
export const INK = 'var(--sea-ink)', WHITE = 'var(--sea-white)', SEA = 'var(--sea-deep)', ROUTE = 'var(--sea-route)'
export const S1 = 'var(--sea-1)', S2 = 'var(--sea-2)', S3 = 'var(--sea-3)'
export const LAND = 'var(--sea-land)', LAND2 = 'var(--sea-land-2)', TAN = 'var(--sea-tan)', SHORE = 'var(--sea-shore)'

export type Kind = 'still' | 'draw' | 'pop' | 'rise' | 'fade' | 'left' | 'right' | 'drop'
// at: 나타나는 클릭 단계, until: 사라지는 단계, d: 그 단계에서 기다리는 초, t: 걸리는 초
export type Piece = { k: Kind; b: string; at: number; until?: number; d: number; t?: number }
// bg: chart 종이 해도 · blue 바다 · ink 어두운 바탕
export type Scene = { bg: 'chart' | 'blue' | 'ink'; art: Piece[] }
export const p = (k: Kind, b: string, at = 0, d = 0, t?: number, until?: number): Piece => ({ k, b, at, d, t, until })

const n = (v: number) => Math.round(v * 10) / 10
export const g = (x: number, y: number, body: string, { s = 1, r = 0, c = '' } = {}) =>
  `<g transform="translate(${n(x)} ${n(y)}) rotate(${r}) scale(${s})"><g class="${c}">${body}</g></g>`
export const fill = (d: string, c: string, more = '') => `<path d="${d}" fill="${c}" ${more}/>`
// 그려지는 선(draw 와 함께 쓰면 처음부터 끝까지 그어진다)
export const line = (d: string, c = INK, w = 3) =>
  `<path class="l" pathLength="1" d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
export const dash = (d: string, c = INK, w = 3, gap = '2 10') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${gap}"/>`
export const dot = (x: number, y: number, r: number, c: string, stroke = 'none', w = 0, cls = '') =>
  `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${c}" stroke="${stroke}" stroke-width="${w}"/>`
export const box = (x: number, y: number, w: number, h: number, c: string, rx = 0, stroke = 'none', sw = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}" stroke="${stroke}" stroke-width="${sw}"/>`

// 쪽을 가로지르는 곧은 항로
export const FLAT = `M-20 ${EDGE}H${FAR}`
export const route = (d: string, at = 0, delay = 0, t = 1.8) => p('draw', line(d, ROUTE, 6), at, delay, t)
// 항로 위의 정거장
export const stop = (x: number, y: number, r = 11) => dot(x, y, r, WHITE, ROUTE, 6)
// 길을 따라 도는 점
export const rider = (d: string, sec = 8, at = 0, delay = 1.8) =>
  p('fade', `<circle class="rider" r="10" fill="${ROUTE}" stroke="${WHITE}" stroke-width="4" style="offset-path:path('${d}');--loop:${sec}s"/>`, at, delay)

export function random(seed: number) {
  let a = (seed * 0x9e3779b9) >>> 0
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

// 해안선. rough 가 작을수록 매끈하다(바깥 등심선)
export function coast(cx: number, cy: number, r: number, seed: number, { sx = 1, sy = 1, rough = 1 } = {}) {
  const rand = random(seed), ph = Array.from({ length: 5 }, () => rand() * 6.283)
  const N = 96, pts = Array.from({ length: N }, (_, i) => {
    const a = (i / N) * 6.2832
    const k = 1 + rough * (0.17 * Math.sin(2 * a + ph[0]) + 0.11 * Math.sin(3 * a + ph[1]) + 0.06 * Math.sin(5 * a + ph[2]) + 0.035 * Math.sin(9 * a + ph[3]) + 0.02 * Math.sin(15 * a + ph[4]))
    return [cx + Math.cos(a) * r * k * sx, cy + Math.sin(a) * r * k * sy]
  })
  const mid = (a: number[], b: number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  const m0 = mid(pts[N - 1], pts[0])
  return `M${n(m0[0])} ${n(m0[1])}` + pts.map((q, i) => { const m = mid(q, pts[(i + 1) % N]); return `Q${n(q[0])} ${n(q[1])} ${n(m[0])} ${n(m[1])}` }).join('') + 'z'
}

// 섬 하나: 바깥 등심선 셋과 땅, 땅의 등고선. on 은 바다 색
export function island(cx: number, cy: number, r: number, seed: number, { sx = 1, sy = 1, on = 'white', d = 0 } = {}): Piece[] {
  const rings = on === 'white' ? [S1, S2, S3] : [S2, S1, WHITE]
  const shape = (rr: number, rough: number) => coast(cx, cy, rr, seed, { sx, sy, rough })
  return [
    ...rings.map((c, i) => p('pop', fill(shape(r + [r * 0.62, r * 0.36, r * 0.15][i], [0.72, 0.84, 0.95][i]), c), 0, d + i * 0.09, 0.9)),
    p('pop', fill(shape(r, 1), LAND, `stroke="${INK}" stroke-width="2"`), 0, d + 0.3, 0.8),
    p('draw', line(shape(r * 0.66, 0.9), LAND2, 2) + line(shape(r * 0.34, 0.8), LAND2, 2), 0, d + 0.7, 1.4),
  ]
}

// 경위선
export const graticule = (c = INK, o = 0.13, step = 160) => {
  let d = ''
  for (let x = step; x < FAR; x += step) d += `M${x} -120V760`
  for (let y = -80; y < 760; y += step) d += `M0 ${y}H${FAR}`
  return p('still', `<path d="${d}" stroke="${c}" stroke-width="1" opacity="${o}" fill="none"/>`)
}

// 사람 옆얼굴(오른쪽을 봄). 폭 약 300, 높이 약 360, 목 아래 가운데가 0, 0
export const HEAD = 'M-88 0C-84-46-96-84-122-122C-154-168-160-232-128-284C-96-336-30-362 34-352C96-342 136-300 140-248C141-232 138-220 141-208C146-190 160-172 166-158C169-150 162-145 150-142C148-134 152-128 150-120C148-114 144-112 143-108C146-102 146-96 141-90C142-66 130-54 104-56C84-58 72-52 68-36C65-22 66-10 68 0z'
// 서 있는 사람. 높이 약 100, 발이 0, 0
export const man = (x: number, y: number, s: number, c: string) => g(x, y, dot(0, -86, 14, c) + fill('M-21 0V-44C-21-60-12-67 0-67S21-60 21-44V0z', c), { s })

export const wave = (y: number, w = 160, a = 10, from = -160, to = FAR + 200) => {
  let d = `M${from} ${y}`
  for (let x = from; x < to; x += w) d += `q${w / 4} ${-a * 2} ${w / 2} 0t${w / 2} 0`
  return d
}
// 돛단배. 폭 약 100, 물에 닿는 선이 y = 0
export const ship = fill('M-50 0H54C48 20 36 26 20 26H-26C-40 26-48 16-50 0z', INK) + line('M-6 0V-74', INK, 5) + fill('M-1-72C28-60 38-34 36-8H-1z', WHITE, `stroke="${INK}" stroke-width="3"`) + fill('M-12-58C-34-44-42-26-40-8H-12z', LAND, `stroke="${INK}" stroke-width="3"`)
// 나침반. 반지름 84
const point = (i: number) => { const tip = i % 2 ? -46 : -68; return g(0, 0, fill(`M0 ${tip}L9-9 0 0z`, TAN) + fill(`M0 ${tip}L-9-9 0 0z`, WHITE, `stroke="${TAN}"`), { r: i * 45 }) }
export const compass = (x: number, y: number, s = 1) => g(x, y, dot(0, 0, 84, 'none', TAN, 1.5) + dot(0, 0, 74, 'none', TAN, 1.5) + Array.from({ length: 8 }, (_, i) => point(i)).join(''), { s })

// 바다 바탕 장면(표지 · 간지)
export const blue = (...art: Piece[][]): Scene => ({ bg: 'blue', art: [graticule(WHITE, 0.4), ...art.flat()] })
// 캐릭터가 딛고 설 섬. x 는 캐릭터의 가운데 자리와 같은 값
export const ashore = (x: number, y: number, r: number) => island(x, y, r, 14, { on: 'blue', sx: 2.1, sy: 0.42, d: 0.3 })

// 종이 바탕에 까는 옅은 해도(위도 눈금 · 경위선 · 섬 윤곽 · 나침반)와 항로선 아래 바다. 그림판과 달리 줄어들지 않는다
const contour = (cx: number, cy: number, r: number, seed: number) =>
  [1.6, 1.3, 1].map(k => fill(coast(cx, cy, r * k, seed), TAN, `fill-opacity="0.09" stroke="${TAN}" stroke-opacity="0.35" stroke-width="1.5"`)).join('')
export const backdrop = contour(1010, 60, 120, 11) + contour(60, 470, 130, 23) + contour(700, 640, 110, 7) + graticule(TAN, 0.28).b
  + `<g opacity="0.5">${compass(1150, 122)}${box(0, 0, 1280, 10, WHITE)}${Array.from({ length: 8 }, (_, i) => box(i * 160, 0, 80, 10, TAN)).join('')}</g>`
  + box(0, EDGE, 1280, 80, SHORE) + line(wave(692, 160, 4), WHITE, 2.5) + line(wave(709, 160, 4, -240), WHITE, 2.5)

// 덱이 넘긴 장면과 캐릭터 그림. poses 는 import.meta.glob 의 결과나 { 이름: 주소 }이고, 이름은 폴더와 확장자를 뺀 파일 이름이다
export type SeaDeck = { scenes?: Record<string, Scene>; poses?: Record<string, string> }
export const poseName = (path: string) => path.replace(/^.*\//, '').replace(/\.\w+$/, '')
const SEA_KEY = 'st-sea'
export const seaSetup = ({ scenes = {}, poses = {} }: SeaDeck) => ({ app }: { app: { provide: (key: string, value: unknown) => void } }) =>
  app.provide(SEA_KEY, { scenes, poses: Object.fromEntries(Object.entries(poses).map(([path, url]) => [poseName(path), url])) })
export const useSea = () => inject(SEA_KEY, { scenes: {}, poses: {} }) as Required<SeaDeck>
