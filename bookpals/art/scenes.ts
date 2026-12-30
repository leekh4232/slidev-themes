// 책 친구들의 장면. 쪽 프런트매터 pal 에 장면 이름을 적는다. 그리는 것은 Pal.vue(한 권) · Scene.vue(장면).
// 좌표: 표지 · 간지 장면(full)은 쪽 전체를 960×540 으로 본 자리, 나머지는 장면 상자(box) 안의 자리.
//   x: 책의 가운데, top: 책의 윗변. 본문 쪽에서는 상자 위쪽 200 만 색 띠에 보이고 그 아래는 흰 종이 뒤로 숨는다(slide-bottom.vue)

export const BOOKS = {
  yellow: { w: 130, h: 306, spine: 24, fill: '#FFD84D', shade: '#F0BE1E', face: [11, 94], arm: 120, leg: 22, k: 1 },
  coral: { w: 126, h: 226, spine: 24, fill: '#FF7A59', shade: '#E85D3B', face: [11, 96], arm: 108, leg: 22, k: 1 },
  mint: { w: 96, h: 146, spine: 20, fill: '#35C79A', shade: '#1FA67D', face: [10, 64], arm: 84, leg: 15, k: 0.8 },
}

// 팔: 어깨에서 [휘는 점 x, y, 손 x, y]. x 는 몸 바깥쪽이 +
export const ARMS = {
  up: [30, 10, 32, -28],
  high: [32, -4, 26, -60],
  down: [22, 8, 18, 40],
  out: [20, 8, 46, -2],
  hip: [38, 18, 2, 40],
}
// 몸 앞으로 모으는 팔: [휘는 점 y, 손 y, 가운데에서 떨어진 거리]
export const FRONT_ARMS = { chin: [40, 24, 16], clap: [46, 16, 8], hold: [64, 44, 40] }
export type Arm = keyof typeof ARMS | keyof typeof FRONT_ARMS

// 눈 · 입 · 눈썹의 짝. look: 보는 쪽으로 눈과 입을 옮긴 거리
export const MOODS = {
  smile: { eyes: 'dot', mouth: 'smile' },
  happy: { eyes: 'arc', mouth: 'open' },
  calm: { eyes: 'shut', mouth: 'smile' },
  wink: { eyes: 'wink', mouth: 'open' },
  curious: { eyes: 'big', mouth: 'o', look: [5, -2] },
  wow: { eyes: 'big', mouth: 'open', look: [0, -7] },
  gaze: { eyes: 'dot', mouth: 'smile', look: [0, -9] },
  read: { eyes: 'dot', mouth: 'flat', look: [0, 6] },
  puzzled: { eyes: 'dot', mouth: 'slant', brow: 'M-26-14q8-6 16-2M10-20q9-6 16 1', look: [6, -2] },
  worry: { eyes: 'dot', mouth: 'sad', brow: 'M-27-11l14-7M27-11l-14-7' },
  tear: { eyes: 'big', mouth: 'wobble', brow: 'M-27-14l14-6M27-14l-14-6', tear: true },
  sing: { eyes: 'shut', mouth: 'o', look: [0, -4] },
} satisfies Record<string, { eyes: string; mouth: string; brow?: string; tear?: boolean; look?: number[] }>

export interface Pal {
  who: keyof typeof BOOKS; x: number; top: number; mood: keyof typeof MOODS
  l?: Arm; r?: Arm; legs?: 'stand' | 'walk' | 'sit' | 'jump' | 'lie'; tilt?: number
  item?: 'lens' | 'star' | 'bundle' | 'book'   // lens · star 는 오른손, bundle 은 왼쪽 어깨, book 은 가슴 앞
}
export interface Bit { kind: 'ask' | 'star' | 'moon' | 'spark' | 'heart' | 'think' | 'note'; x: number; y: number; s?: number; fill?: string }
export interface SceneSpec { box?: number[]; pals: Pal[]; bits?: Bit[] }

const pal = (who: Pal['who'], x: number, top: number, mood: Pal['mood'], more: Partial<Pal> = {}): Pal => ({ who, x, top, mood, ...more })
const star = (x: number, y: number, s = 1, fill?: string): Bit => ({ kind: 'star', x, y, s, fill })

export const SCENES: Record<string, SceneSpec> = {
  // ── 표지 · 간지(full) ──
  hello: { pals: [pal('coral', 611, 222, 'smile', { l: 'up' }), pal('yellow', 755, 142, 'smile', { r: 'up' }), pal('mint', 882, 302, 'smile')] },
  starry: {
    pals: [pal('coral', 611, 222, 'wow', { l: 'high' }), pal('yellow', 750, 142, 'gaze', { r: 'high', item: 'star' }), pal('mint', 884, 302, 'happy', { l: 'high', r: 'high' })],
    bits: [star(612, 92, 0.8), star(700, 58, 0.5, '#fff'), star(908, 206, 0.6, '#fff'), star(566, 156, 0.4, '#fff')],
  },
  walk: { pals: [pal('mint', 578, 304, 'happy', { l: 'down', r: 'out', legs: 'walk', tilt: 5 }), pal('coral', 702, 224, 'smile', { r: 'out', legs: 'walk', tilt: 3 }), pal('yellow', 846, 144, 'curious', { r: 'high', legs: 'walk', tilt: 3 })] },
  think: {
    pals: [pal('yellow', 634, 178, 'calm', { l: 'down', r: 'down', legs: 'sit' }), pal('coral', 780, 258, 'gaze', { l: 'hip', r: 'chin', legs: 'sit' }), pal('mint', 900, 338, 'smile', { l: 'down', legs: 'sit', tilt: -5 })],
    bits: [{ kind: 'think', x: 852, y: 170, s: 1.3 }],
  },
  stargaze: {
    pals: [pal('mint', 606, 338, 'wow', { l: 'high', legs: 'sit', tilt: -4 }), pal('coral', 722, 258, 'gaze', { l: 'down', r: 'down', legs: 'sit', tilt: 4 }), pal('yellow', 860, 178, 'sing', { l: 'down', r: 'down', legs: 'sit' })],
    bits: [star(640, 170, 1.2), star(748, 96, 0.8, '#fff'), star(560, 84, 0.6, '#fff'), star(850, 70, 1), star(700, 200, 0.45, '#fff')],
  },

  // ── 본문 · 웹진형 · 인용 · 한 방 문장 ──
  wave: { box: [210, 280], pals: [pal('coral', 100, 10, 'smile', { l: 'down', r: 'high' })] },
  search: { box: [230, 284], pals: [pal('coral', 98, 14, 'curious', { l: 'hip', r: 'up', item: 'lens' })] },
  peddler: { box: [390, 284], pals: [pal('coral', 190, 14, 'smile', { l: 'up', r: 'out', legs: 'walk', item: 'bundle' }), pal('mint', 336, 8, 'happy', { l: 'down', r: 'down', legs: 'walk' })] },
  lookalike: { box: [400, 284], pals: [pal('coral', 72, 14, 'puzzled', { r: 'high' }), pal('mint', 316, 46, 'curious', { r: 'high' })], bits: [{ kind: 'ask', x: 212, y: 122 }] },
  tear: { box: [220, 290], pals: [pal('coral', 108, -8, 'tear', { l: 'down', r: 'chin', tilt: -6 })] },
  moonlit: { box: [220, 320], pals: [pal('yellow', 140, 10, 'calm', { l: 'hold', r: 'hold' })], bits: [{ kind: 'moon', x: 32, y: 56 }] },
  wonder: { box: [200, 284], pals: [pal('coral', 110, 14, 'puzzled', { l: 'hip', r: 'chin' })], bits: [{ kind: 'ask', x: 14, y: 84, s: 0.8 }] },
  stroll: { box: [150, 200], pals: [pal('mint', 70, 8, 'happy', { l: 'down', r: 'out', legs: 'walk', tilt: 4 })] },
  piggyback: { box: [250, 320], pals: [pal('mint', 52, 22, 'calm', { tilt: -8 }), pal('yellow', 152, 12, 'smile', { r: 'hip', tilt: 3 })] },
  cheer: { box: [450, 330], pals: [pal('coral', 98, 28, 'happy', { l: 'high', r: 'high', tilt: -4 }), pal('yellow', 252, 10, 'happy', { l: 'up', r: 'high' }), pal('mint', 388, 30, 'wink', { l: 'high', r: 'high', legs: 'jump', tilt: 6 })] },
  applause: {
    box: [560, 340], pals: [pal('coral', 100, 34, 'happy', { l: 'clap', r: 'clap', tilt: -3 }), pal('yellow', 276, 20, 'calm', { l: 'clap', r: 'clap' }), pal('mint', 436, 50, 'happy', { l: 'clap', r: 'clap', tilt: 4 })],
    bits: [{ kind: 'spark', x: 104, y: 20 }, { kind: 'spark', x: 436, y: 36 }],
  },
  read: { box: [170, 280], pals: [pal('coral', 80, 6, 'read', { l: 'hold', r: 'hold', item: 'book' })] },
  stack: { box: [310, 200], pals: [pal('mint', 150, 12, 'calm', { legs: 'lie' }), pal('coral', 164, 72, 'wink', { legs: 'lie' }), pal('yellow', 150, 132, 'smile', { legs: 'lie' })] },
  sing: { box: [220, 220], pals: [pal('mint', 90, 20, 'sing', { l: 'up', r: 'up', tilt: -4 })], bits: [{ kind: 'note', x: 214, y: 78 }] },
  bravo: { box: [190, 220], pals: [pal('mint', 90, 48, 'happy', { l: 'high', r: 'high' })], bits: [{ kind: 'spark', x: 92, y: 34 }] },
  hmm: { box: [200, 330], pals: [pal('yellow', 100, 12, 'worry', { l: 'hip', r: 'chin', tilt: 4 })] },
  invite: { box: [440, 330], pals: [pal('yellow', 100, 10, 'smile', { l: 'up', r: 'out' }), pal('mint', 238, 48, 'happy', { l: 'out', r: 'out' }), pal('coral', 366, 22, 'wink', { r: 'high' })] },
  prize: { box: [270, 284], pals: [pal('coral', 110, 20, 'happy', { l: 'hip', r: 'high', item: 'star' })], bits: [star(250, 130, 0.5, '#fff'), star(16, 56, 0.6)] },
  snuggle: { box: [270, 284], pals: [pal('coral', 84, 20, 'calm', { l: 'down', tilt: 6 }), pal('mint', 194, 62, 'calm', { r: 'down', tilt: -8 })], bits: [{ kind: 'heart', x: 214, y: 26 }] },
}

// pal 을 적지 않은 본문 쪽에 쪽 번호대로 돌아가며 나오는 장면
export const DEFAULT_SCENES = ['wave', 'stroll', 'invite']
export const SECTION_SCENES = ['walk', 'think', 'stargaze']
// 간지마다 바뀌는 색. 첫 간지 앞은 lilac
export const TONES = ['sky', 'pink', 'lime', 'peach']
export const toneOf = (part: number) => part ? TONES[(part - 1) % TONES.length] : 'lilac'
