// 이 덱의 장면. 이름은 쪽 프런트매터 scene 이 부르고, 조각의 마지막 숫자들은 나타나는 클릭 단계와 기다리는 초다
import { EDGE, FLAT, INK, LAND, LAND2, ROUTE, S1, S2, S3, SEA, TAN, WHITE, box, coast, compass, dash, dot, fill, g, graticule, line, p, rider, route, stop, type Scene } from '../../../../_core/sea'

// 항로 옆에 선 표지판
const board = (x: number, color: string, icon: string, at: number) => [
  p('draw', line(`M${x} ${EDGE}V500`, INK, 6), at, 0, 0.5),
  p('rise', box(x - 150, 286, 300, 220, color), at, 0.2),
  p('pop', g(x, 372, icon), at, 0.5),
  p('pop', stop(x, EDGE), at),
]
const ruler = box(-90, -30, 180, 60, WHITE, 0, INK, 4) + line('M-60-30V-6M-30-30V-14M0-30V-6M30-30V-14M60-30V-6', INK, 4)
const symbols = fill('M-96 34L-58-34-20 34z', SEA) + dot(22, 0, 24, WHITE, INK, 5) + line('M22-12V12M10 0H34', INK, 5) + box(64, -30, 34, 64, ROUTE)

// 등고선: 오른쪽으로 갈수록 간격이 좁아지는 산. 위에서 본 모습과 옆에서 본 모습의 높이가 같은 단계로 이어진다
const levels = [0, 1, 2, 3, 4]
const height = (i: number) => 590 - i * 52
const slope = `M710 590${levels.map(i => `L${710 + i * 54} ${height(i)}`).join('')}L948 346`
const cliff = `M948 346${levels.map(i => `L${970 + i * 10} ${height(4 - i)}`).join('')}`

// 같은 1cm 칸에 담기는 넓이
const tile = (x: number, at: number, land: string) => p('rise', `<svg x="${x}" y="290" width="260" height="250" viewBox="0 0 260 250">${box(0, 0, 260, 250, S2)}${land}${dot(130, 125, 12, WHITE, ROUTE, 7)}</svg>`, at)
const land = (x: number, y: number, r: number, seed: number) => fill(coast(x, y, r, seed), LAND, `stroke="${INK}" stroke-width="2"`)
const houses = [[40, 40], [92, 30], [180, 52], [212, 150], [48, 170], [110, 196]].map(([x, y]) => box(x, y, 28, 22, LAND2)).join('')

export const scenes: Record<string, Scene> = {
  promises: { bg: 'chart', art: [
    route(FLAT, 0, 0.3),
    ...board(222, S2, compass(0, 0, 0.8).replaceAll(TAN, INK), 1), ...board(582, LAND, ruler, 2), ...board(942, S3, symbols, 3),
  ] },
  contour: { bg: 'chart', art: [
    route(FLAT, 0, 0.3), rider(FLAT, 9),
    ...levels.map(i => p('pop', `<ellipse cx="${300 + i * 22}" cy="440" rx="${150 - i * 32}" ry="${132 - i * 28}" fill="${[S1, S2, S3, LAND, LAND2][i]}" stroke="${INK}" stroke-width="2"/>`, 0, 0.2 + i * 0.12)),
    p('fade', levels.map(i => dash(`M700 ${height(i)}H1050`, INK, 2, '2 9')).join(''), 1),
    p('draw', line(slope + cliff.replace('M948 346', ''), INK, 5), 1, 0.2, 1.8),
    p('draw', line(slope, SEA, 9), 2, 0, 0.9), p('draw', line('M150 440H366', SEA, 7), 2, 0, 0.9),
    p('draw', line(cliff, ROUTE, 9), 3, 0, 0.6), p('draw', line('M410 440H450', ROUTE, 7), 3, 0, 0.6),
  ] },
  scale: { bg: 'ink', art: [
    graticule(WHITE, 0.07), route(FLAT, 0, 0.3),
    tile(72, 0, land(130, 125, 260, 12) + houses + line('M0 100C80 90 160 170 260 130', WHITE, 8)),
    tile(412, 1, land(130, 125, 92, 12)),
    tile(752, 2, land(130, 125, 42, 12) + land(52, 52, 30, 6) + land(214, 196, 34, 22) + land(212, 52, 20, 9)),
  ] },
}
