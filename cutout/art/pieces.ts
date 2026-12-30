// 색종이 조각. 함수마다 SVG 글을 돌려준다. 좌표는 1280×720 쪽 기준이고, 색은 styles/shared.css 의 --cut-* 토큰이다.
// 땅에 서는 조각(frond · buckwheat · donkey · mill …)의 (x, y)는 바닥 가운데다. s 는 배율, rot 는 도(°)
export const BLUE = 'var(--cut-blue)', ORANGE = 'var(--cut-orange)', PINK = 'var(--cut-pink)', GREEN = 'var(--cut-green)'
export const YELLOW = 'var(--cut-yellow)', SKY = 'var(--cut-sky)', WHITE = 'var(--cut-white)', INK = 'var(--cut-ink)'

const n = (v: number) => Math.round(v * 10) / 10
export const at = (x: number, y: number, body: string, { s = 1, rot = 0 } = {}) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(rot)}) scale(${s})">${body}</g>`
export const cut = (d: string, c: string) => `<path d="${d}" fill="${c}"/>`
export const strip = (d: string, c: string, w: number) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`

// 손으로 오린 동그라미
export const moon = (x: number, y: number, r: number, c: string) => at(x, y, cut('M-4-100C58-104 101-60 99-2S55 101-3 98-102 52-99-5-62-97-4-100z', c), { s: n(r) / 100 })

// 가장자리가 조금 고르지 않은 네모
export const paper = (x: number, y: number, w: number, h: number, c: string) =>
  at(x, y, cut(`M5 4C${n(w * 0.33)}-5 ${n(w * 0.7)} 6 ${w - 3} 0 ${w + 5} ${n(h * 0.35)} ${w - 4} ${n(h * 0.66)} ${w} ${h - 3} ${n(w * 0.66)} ${h + 5} ${n(w * 0.3)} ${h - 5} 2 ${h}-5 ${n(h * 0.66)} 5 ${n(h * 0.35)} 5 4z`, c))
// 네모 안에 작은 풍경. body 의 좌표는 네모의 왼쪽 위가 0, 0 이고 밖으로 나간 부분은 잘린다. 아래 가장자리가 고르지 않으므로 땅은 h 보다 5 아래까지 그린다
export const pane = (x: number, y: number, w: number, h: number, c: string, body: string) =>
  paper(x, y, w, h, c) + `<svg x="${x}" y="${y}" width="${w}" height="${h + 6}" viewBox="0 0 ${w} ${h + 6}">${body}</svg>`

// 잎 한 장: 양 끝이 뾰족하고 한쪽이 조금 더 부푼 모양. (x, y)는 잎자루
export const leaf = (x: number, y: number, l: number, rot: number, c: string, w = l * 0.27) =>
  at(x, y, cut(`M0 0C${n(-w)} ${n(-l * 0.22)} ${n(-w * 0.9)} ${n(-l * 0.68)} 0 ${n(-l)}C${n(w * 0.72)} ${n(-l * 0.74)} ${n(w * 0.95)} ${n(-l * 0.26)} 0 0z`, c), { rot })

// 잎이 양쪽으로 달린 가지. l 은 전체 높이
export function frond(x: number, y: number, l: number, rot: number, c: string, count = 6) {
  const stem = l * 0.84, bend = l * 0.09, half = l * 0.026
  let body = cut(`M${n(-half)} 0Q${n(bend - half * 0.6)} ${n(-stem / 2)} 0 ${n(-stem - 4)}Q${n(bend + half * 0.6)} ${n(-stem / 2)} ${n(half)} 0z`, c)
  for (let i = 0; i < count; i++) {
    for (const side of [-1, 1]) {
      const t = 0.14 + (0.76 * i) / (count - 1) + (side > 0 ? 0.045 : 0)
      body += leaf(2 * t * (1 - t) * bend, -stem * t, l * (0.33 - 0.17 * t), side * (62 - 24 * t), c)
    }
  }
  return at(x, y, body + leaf(0, -stem + 6, l * 0.18, 0, c), { rot })
}

export function bloom(x: number, y: number, r: number, c: string, heart: string, rot = 0) {
  const petal = `M0 0C${n(-r * 0.56)} ${n(-r * 0.3)} ${n(-r * 0.5)} ${n(-r * 1.02)} ${n(-r * 0.03)} ${n(-r)}C${n(r * 0.48)} ${n(-r * 1.04)} ${n(r * 0.54)} ${n(-r * 0.34)} 0 0z`
  const petals = [0, 73, 143, 217, 288].map(a => at(0, 0, cut(petal, c), { rot: a })).join('')
  return at(x, y, petals + moon(0, 0, r * 0.23, heart), { rot })
}

// 메밀: 가는 줄기, 세모꼴 잎, 끝에 모인 작은 흰 꽃. l 은 전체 높이
export function buckwheat(x: number, y: number, l: number, rot: number, stem = ORANGE, leafColor = GREEN, flower = WHITE) {
  const heart = (hx: number, hy: number, s: number, r: number) =>
    at(hx, hy, cut('M0 0C-14-8-46-2-42-26-36-58-12-78 0-100 14-76 38-58 43-28 46-2 14-8 0 0z', leafColor), { s: n(s) / 100, rot: r })
  const body = strip(`M0 0Q${n(l * 0.07)} ${n(-l * 0.45)} 0 ${n(-l * 0.84)}M${n(l * 0.03)} ${n(-l * 0.52)}Q${n(l * 0.12)} ${n(-l * 0.6)} ${n(l * 0.17)} ${n(-l * 0.72)}`, stem, n(l * 0.026))
    + heart(l * 0.02, -l * 0.2, l * 0.27, -64) + heart(l * 0.03, -l * 0.34, l * 0.24, 62) + heart(l * 0.03, -l * 0.5, l * 0.19, -52)
    + [[0, -0.88, 0.1], [-0.11, -0.8, 0.085], [0.09, -0.8, 0.08], [-0.02, -0.72, 0.075], [0.18, -0.72, 0.075], [0.25, -0.66, 0.06]]
      .map(([fx, fy, r], i) => bloom(l * fx, l * fy, l * r, flower, PINK, i * 23)).join('')
  return at(x, y, body, { rot })
}

// 다섯 뾰족 별. fat 은 안쪽 꼭짓점의 반지름 비율
export function star(x: number, y: number, r: number, c: string, rot = 0, fat = 0.5) {
  const uneven = [1, 0.95, 1.04, 0.97, 1.02]
  const points = uneven.flatMap((u, i) => [[r * u, i * 72], [r * fat * (2 - u), i * 72 + 36]])
    .map(([d, a]) => `${n(d * Math.sin((a * Math.PI) / 180))} ${n(-d * Math.cos((a * Math.PI) / 180))}`)
  return at(x, y, `<path d="M${points.join('L')}z" fill="${c}" stroke="${c}" stroke-width="${n(r * 0.14)}" stroke-linejoin="round"/>`, { rot })
}

// 끝이 말린 바람 한 줄기. 폭은 약 320
export const wind = (x: number, y: number, s: number, c: string, rot = 0) =>
  at(x, y, strip('M0 0C90-34 170 22 262-14 318-38 322-96 282-100 252-102 246-66 270-60', c, 15), { s, rot })

// 짐을 진 나귀(오른쪽을 봄). 높이 약 318
export const donkey = (x: number, y: number, s: number, c: string, pack: string, mane: string) => at(x, y,
  cut('M84-105L108-115 112-55 122-4 102 0 94-52zM-90-100L-50-90-58-50-44-2-64 0-78-48z', c)
  + cut('M-104-140C-130-130-136-100-132-78-140-60-134-46-126-42-116-54-118-68-122-80-124-100-118-116-100-122z', c)
  + cut('M136-236C122-262 118-292 128-318 144-296 152-266 150-240zM152-244C152-272 162-298 178-316 186-290 180-262 168-240z', c)
  + cut('M-95-150C-60-168 40-160 80-165 105-168 112-140 108-112 100-82 60-78 0-78-50-78-95-76-108-100-116-120-112-142-95-150z', c)
  + cut('M60-150C80-185 110-215 135-238L168-205C150-180 125-140 105-115z', c)
  + cut('M128-232C140-256 168-256 180-236 195-215 212-196 224-180 232-166 222-150 206-152 186-156 168-172 152-186 136-198 122-214 128-232z', c)
  + cut('M60-100L92-100 86-50 88 0 66 0 66-50zM-108-115L-66-95-78-52-72 0-94 0-98-52z', c)
  + cut('M56-162C76-198 102-228 130-248L137-233C113-212 90-182 74-150z', mane)
  + cut('M-50-178C-20-190 20-188 44-180L50-112C20-104-30-104-56-112z', pack)
  + cut('M-12-187L10-187 12-106-14-106z', mane)
  + moon(174, -212, 5, mane), { s })

// 초가지붕 물방앗간. 물레바퀴는 오른쪽, 높이 약 192
export function mill(x: number, y: number, s: number, wall: string, roof: string, wheel: string) {
  const paddles = [0, 45, 90, 135, 180, 225, 270, 315].map(a => at(0, 0, cut('M-5 0L-4-62 4-62 5 0zM-15-60L14-62 13-78-14-76z', wheel), { rot: a + 8 })).join('')
  return at(x, y, cut('M-90 0L-84-112 84-110 92 0z', wall) + cut('M-122-98C-100-160-50-190 4-192 60-190 104-156 124-96 60-114-60-114-122-98z', roof)
    + cut('M-42 0L-40-72 2-74 4 0z', wheel) + at(128, -66, paddles + `<circle r="50" fill="none" stroke="${wheel}" stroke-width="12"/>` + moon(0, 0, 13, roof)), { s })
}

// 천을 파는 장터 천막(드팀전). 높이 약 150
export const tent = (x: number, y: number, s: number, roof: string, stripe: string, pole: string) => at(x, y,
  cut('M-80 0L-78-110-68-110-68 0zM68 0L68-110 78-110 80 0z', pole)
  + cut('M-94 -2L-92-46 92-48 95 0z', stripe)
  + strip('M-56-58H-18M8-60H52', YELLOW, 20) + strip('M-34-76H22', WHITE, 18)
  + cut('M-104-96L-76-150 78-148 106-94C94-80 78-80 70-95 60-80 42-80 35-95 26-80 8-80 0-95-10-80-28-80-35-95-44-80-62-80-70-95-80-80-96-80-104-96z', roof)
  + cut('M-24-149L-35-95C-28-80-10-80 0-95L4-149zM52-148L70-95C62-80 42-80 35-95L28-149z', stripe), { s })

// 두루마기 입은 사람. 높이 약 122
export const person = (x: number, y: number, s: number, c: string, head: string, rot = 0) =>
  at(x, y, cut('M-28 0C-32-46-26-82 0-86 25-82 32-46 29 1z', c) + moon(2, -102, 19, head), { s, rot })

// 네 칸 창. 칸 안의 그림(body)은 창 왼쪽 위가 0, 0
export const windowPiece = (x: number, y: number, w: number, h: number, frame: string, glass: string, body: string) => {
  const pw = (w - 66) / 2, ph = (h - 66) / 2
  return paper(x, y, w, h, frame) + pane(x + 22, y + 22, w - 44, h - 44, glass, body)
    + cut(`M${x + 22 + pw} ${y + 10}h22l-3 ${h - 20}h-17z`, frame) + cut(`M${x + 10} ${y + 22 + ph}v20l${w - 20} 3v-22z`, frame)
}
