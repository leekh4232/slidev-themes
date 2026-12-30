// 갤러리 덱(tools/gallery.py)의 항해 지도 장면. 쪽 md 에서는 덱 폴더 밖(_core)을 import 할 수 없어 장면을 이 파일에서 만든다
import { FLAT, LAND, S2, blue, box, island, p, rider, route, stop, type Scene } from '../../../_core/sea'

const way = 'M-20 640C260 640 380 560 520 420S860 200 980 300S1120 640 1300 640'
export const trip = blue(
  island(520, 420, 90, 4, { on: 'blue' }), island(980, 300, 130, 9, { on: 'blue' }),
  [route(way), p('pop', stop(520, 420)), p('pop', stop(980, 300), 1), rider(way, 10)],
)
export const plan: Scene = { bg: 'chart', art: [
  p('left', box(120, 260, 460, 240, S2)), p('right', box(700, 260, 460, 240, LAND), 1),
  route(FLAT), p('pop', stop(350, 640) + stop(930, 640)),
] }
export const pier: Scene = { bg: 'chart', art: [route(FLAT)] }
