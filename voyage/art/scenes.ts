// 덱이 장면을 넘기지 않아도 표지 · 간지가 완성되도록 테마가 갖고 있는 장면과, 쪽이 쓸 장면을 고르는 함수. 조각은 _core/sea.ts
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { FLAT, ROUTE, ashore, blue, compass, dot, g, island, p, rider, route, ship, stop, useSea, type Scene } from '../../_core/sea'

const isles = (list: number[][]) => list.flatMap(([x, y, r, seed], i) => island(x, y, r, seed, { on: 'blue', d: i * 0.12 }))
const stops = (list: number[][], delay: number) => p('pop', list.map(([x, y]) => stop(x, y)).join(''), 0, delay)

const cover = 'M-20 640C240 640 460 660 620 612S780 520 852 470S940 260 1060 250S1236 330 1210 470S1220 640 1300 640'
const loop = 'M-20 640C260 640 480 640 640 580S790 220 980 210S1190 330 1120 460S1130 640 1300 640'
const hop = 'M-20 640C220 640 400 630 560 585S720 500 790 440S930 400 980 300S1110 200 1170 270S1190 640 1300 640'
const bay = 'M-20 640C220 640 440 640 660 570S880 440 990 450S1150 640 1300 640'
const landing = 'M-20 640C340 650 600 610 740 510C850 430 890 330 1020 320'

const coverIsles = [[852, 470, 46, 41], [1060, 250, 126, 8], [1210, 470, 52, 33]]
const hopIsles = [[560, 585, 30, 3], [790, 440, 46, 16], [980, 300, 56, 24], [1170, 270, 60, 38]]

const scenes: Record<string, Scene> = {
  cover: blue(isles(coverIsles),
    [route(cover, 0, 0.6, 3), stops(coverIsles, 2.2), rider(cover, 12, 0, 3.4)]),
  // 간지는 차례대로 돌아가며 쓴다
  'section-1': blue(isles([[980, 230, 146, 19], [1120, 540, 46, 6]]), [route(loop, 0, 0.5, 2.2), stops([[980, 210]], 1.6), rider(loop, 10, 0, 2.7)]),
  'section-2': blue(isles([...hopIsles, [1010, 590, 34, 27]]),
    [route(hop, 0, 0.5, 2.2), stops(hopIsles, 1.8), rider(hop, 10, 0, 2.7)]),
  'section-3': blue(isles([[1180, 180, 186, 12]]), [route(bay, 0, 0.5, 2.2), p('left', g(990, 420, ship, { s: 1.5, c: 'bob' }), 0, 1, 1.8)]),
  'section-4': blue([p('fade', compass(980, 320, 2.3), 0, 0.3, 1.4)], [route(FLAT, 0, 0.5, 1.8), rider(FLAT, 9)]),
  // 마무리(layout: cover · scene: end). 배가 섬에 닿고 항로선도 거기서 끝난다
  end: blue(isles([[1020, 320, 138, 8]]), [route(landing, 0, 0.5, 2.4), p('left', g(740, 510, ship, { s: 1.2, c: 'bob' }), 0, 1, 1.8),
    p('pop', stop(1020, 320, 16), 0, 2.6), p('fade', dot(1020, 320, 44, 'none', ROUTE, 5, 'pulse'), 0, 3)]),
}

// 쪽 프런트매터 scene 이 부르는 장면. 덱이 넘긴 것 → 테마의 것 순으로 찾는다. 테마의 장면에 캐릭터가 서는 쪽이면 발밑(spot, y 는 쪽 바닥에서 발까지)에 크기 r 의 섬을 하나 띄운다
export function useScene(fallback: () => string, spot: { x: number; y: number }, r: number) {
  const { $frontmatter: fm } = useSlideContext()
  const deck = useSea().scenes
  return computed(() => {
    const name: string = fm.scene ?? fallback()
    if (deck[name] || !scenes[name]) return name
    return fm.pose ? { ...scenes[name], art: [...scenes[name].art, ...ashore(fm.poseX ?? spot.x, 716 - spot.y, r)] } : scenes[name]
  })
}
