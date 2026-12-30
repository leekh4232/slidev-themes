// 풍경을 그리는 SVG 경로를 만든다. 색은 여기 없고 styles/shared.css 의 시간별 토큰이 정한다.
// 같은 seed 는 늘 같은 그림을 준다 → 화면과 PDF 가 같고, 쪽마다 seed 만 달라도 능선이 달라진다.
export type Rand = () => number
type Curve = (x: number) => number
type Spot = (x: number, y: number) => boolean   // 그 자리를 비울지

export function random(seed: number): Rand {
  let a = (seed * 0x9e3779b9) >>> 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const n = (v: number) => Math.round(v * 10) / 10

// 점은 길이 0 인 둥근 선으로 찍는다. 굵기(지름)가 같은 점끼리 경로 하나로 모아 요소 수를 줄인다
export class Dots {
  private paths = new Map<number, string>()
  add(x: number, y: number, size: number) {
    const w = size < 4 ? Math.round(size * 2) / 2 : Math.round(size)
    this.paths.set(w, `${this.paths.get(w) ?? ''}M${n(x)} ${n(y)}h0`)
  }
  get list() { return [...this.paths].map(([w, d]) => ({ w, d })) }
}

// 능선 한 줄. sharp 가 클수록 봉우리가 뾰족하고, tilt 만큼 오른쪽이 높다
export function ridge(rand: Rand, W: number, base: number, amp: number, sharp = 0, tilt = 0): Curve {
  const L = 60 + W * 0.15
  const [a, b, c] = [rand() * 6.3, rand() * 6.3, rand() * 6.3]
  const wave = (v: number) => (1 - sharp) * Math.sin(v) + sharp * (1 - 2 * Math.abs(Math.sin(v / 2)))
  return x => base - tilt * (x / W) - amp * (wave(x / L + a) + 0.5 * wave(x / (L * 0.44) + b) + 0.2 * Math.sin(x / (L * 0.19) + c))
}
export function area(f: Curve, W: number, H: number) {
  let d = `M-10 ${H + 10}`
  for (let x = -10; x <= W + 10; x += 6) d += `L${x} ${n(f(x))}`
  return `${d}L${W + 10} ${H + 10}z`
}

// 앞자락의 줄. 뒤는 촘촘하고 앞으로 올수록 성글고 크다. put(x, y, 크기) 를 자리마다 부른다
function rows(rand: Rand, f: Curve, W: number, H: number, from: number, far: number, near: number, put: (x: number, y: number, s: number) => void) {
  const flat = f(W * 0.7)
  for (let y = flat + 5; y < H + near;) {
    const v = (y - flat) / (H + near - flat)
    const s = far + (near - far) * v ** 1.7
    for (let x = -s * rand() * 3; x < W + s; x += s * (2.5 + rand() * 1.5)) {
      // from 왼쪽(글 자리)은 비우고 가장자리는 서서히 채운다
      if (rand() > Math.min(0.86, (x - from) / 160)) continue
      put(x, y + (f(x) - flat) * (1 - v) + (rand() - 0.5) * s, s)
    }
    y += s * 1.7
  }
}

// 메밀밭: 멀리는 촘촘한 점, 가까이는 다섯 꽃잎과 줄기 · 잎
export function buckwheat(rand: Rand, f: Curve, W: number, H: number, from: number, near: number, blocked: Spot) {
  const petals = new Dots(), hearts = new Dots()
  let stems = '', leaves = ''
  rows(rand, f, W, H, from, 1.7, near, (x, y, s) => {
    if (blocked(x, y)) return
    if (s < 4.5) return petals.add(x, y, s * 1.15)
    if (s < 8) {
      for (const [dx, dy] of [[-0.45, 0.1], [0.4, 0.2], [0, -0.45]]) petals.add(x + dx * s, y + dy * s, s * 0.62)
      return
    }
    const lean = (rand() - 0.5) * s, turn = rand() * 6.3
    stems += `M${n(x)} ${n(y)}q${n(lean * 0.2)} ${n(s * 1.6)} ${n(lean)} ${n(s * 3.4)}`
    if (rand() < 0.6) {
      const side = rand() < 0.5 ? -1 : 1, lx = n(x + lean * 0.3), ly = n(y + s * 1.9), a = n(s * 1.3 * side), b = n(s * 0.7)
      leaves += `M${lx} ${ly}q${n(a * 0.3)} ${-b} ${a} ${n(-b * 0.4)}q${n(-a * 0.2)} ${n(b * 1.3)} ${-a} ${n(b * 0.4)}z`
    }
    for (let i = 0; i < 5; i++) petals.add(x + Math.cos(turn + i * 1.257) * s * 0.52, y + Math.sin(turn + i * 1.257) * s * 0.46, s * 0.68)
    hearts.add(x, y, s * 0.36)
  })
  return { petals: petals.list, hearts: hearts.list, stems, leaves }
}

// 바람에 한쪽으로 누운 풀. 세 색에 나눠 담고, 사이사이 작은 빛을 둔다
export function grass(rand: Rand, f: Curve, W: number, H: number, from: number, near: number, blocked: Spot) {
  const blades = ['', '', ''], lights = new Dots()
  rows(rand, f, W, H, from, 3, near, (x, y, s) => {
    if (blocked(x, y)) return
    const h = s * (2.6 + rand() * 2), lean = h * (0.45 + rand() * 0.4), w = s * 0.3 + 0.8
    blades[Math.floor(rand() * 3)] += `M${n(x)} ${n(y + s)}q${n(lean * 0.1)} ${n(-h * 0.7)} ${n(lean)} ${n(-h)}q${n(-lean * 0.6 + w)} ${n(h * 0.35)} ${n(-lean + w)} ${n(h)}z`
    if (rand() < 0.07) lights.add(x + lean, y - h, 2 + s * 0.24)
  })
  return { blades, lights: lights.list }
}

// 꼭대기에서 앞으로 굽이쳐 내려오는 길. at(y) 는 그 높이의 [가운데 x, 폭]
export function road(f: Curve, W: number, H: number) {
  const x0 = W * 0.62, top = f(x0) + 1, k = Math.min(1, W / 900)
  const at = (y: number) => {
    const u = Math.max(0, (y - top) / (H - top))
    return [x0 + Math.sin(u * 5.2) * W * 0.12 * (0.25 + u), (5 + 120 * u ** 1.6) * k]
  }
  const left: string[] = [], right: string[] = []
  for (let y = top; y <= H + 12; y += 4) {
    const [x, w] = at(y)
    left.push(`${n(x - w / 2)} ${n(y)}`)
    right.unshift(`${n(x + w / 2)} ${n(y)}`)
  }
  return { d: `M${left.join('L')}L${right.join('L')}z`, covers: (x: number, y: number) => { const [c, w] = at(y); return Math.abs(x - c) < w / 2 + 7 } }
}

// 별. 글과 달이 놓이는 자리(quiet)에는 아주 작은 별만 둔다
export function stars(rand: Rand, W: number, sky: number, count: number, quiet: Spot) {
  const dots = new Dots()
  let sparks = ''
  for (let i = 0; i < count; i++) {
    const x = rand() * W, y = rand() * sky, s = 1.5 + rand() ** 4 * 4
    if (quiet(x, y)) { if (s < 2.2) dots.add(x, y, 1.5) } else if (rand() < 0.08) sparks += spark(x, y, 6 + rand() * 12)
    else dots.add(x, y, s)
  }
  return { dots: dots.list, sparks }
}
const spark = (x: number, y: number, r: number) => `M${n(x)} ${n(y - r)}q${n(r * 0.12)} ${n(r * 0.88)} ${n(r)} ${n(r)}q${n(-r * 0.88)} ${n(r * 0.12)} ${n(-r)} ${n(r)}q${n(-r * 0.12)} ${n(-r * 0.88)} ${n(-r)} ${n(-r)}q${n(r * 0.88)} ${n(-r * 0.12)} ${n(r)} ${n(-r)}z`

// 은하수: 비스듬한 띠를 따라 모이는 잔별
export function milkyWay(rand: Rand, W: number, sky: number, quiet: Spot) {
  const dots = new Dots()
  for (let i = 0; i < W * 0.55; i++) {
    const t = rand(), off = (rand() + rand() + rand() - 1.5) * W * 0.13
    const x = W * (0.45 + 0.6 * t) + off * 0.6, y = sky * (1.05 - 1.15 * t) + off
    if (!quiet(x, y)) dots.add(x, y, 1 + rand() ** 3 * 3)
  }
  return dots.list
}

// 별이 도는 자국: 한 점을 둘러싼 호. 굵기 세 가지로 나눠 담는다
export function trails(rand: Rand, x: number, y: number, R: number, quiet: Spot) {
  const point = (r: number, a: number): [number, number] => [x + Math.cos(a) * r, y + Math.sin(a) * r]
  const arcs = ['', '', '']
  for (let r = 26; r < R; r += 7 + rand() * 9) {
    for (let k = 0; k < 2; k++) {
      const a = rand() * 6.3, b = a + 0.5 + rand() * 1.3
      const [from, mid, to] = [a, (a + b) / 2, b].map(v => point(r, v))
      if ([from, mid, to].some(p => quiet(...p))) continue
      arcs[Math.floor(rand() * 3)] += `M${from.map(n).join(' ')}A${n(r)} ${n(r)} 0 0 1 ${to.map(n).join(' ')}`
    }
  }
  return arcs
}
