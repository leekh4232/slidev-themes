// 쪽 프런트매터에서 풍경 창의 모양(view)과 시간(time)을 정한다. slide-bottom.vue 와 global-top.vue 가 함께 쓴다.
//   view: 적지 않으면 레이아웃에 맞춘다
//     full 쪽 전체 · rise 쪽 전체, 글은 위(홀수 번째 간지) · valley 쪽 전체, 글은 아래 앞자락(짝수 번째 간지)
//     top 위 띠 · tall 위쪽을 넓게(관계도) · bottom 아래 띠 · left · right 옆 창 · split 왼쪽 큰 창에 제목과 첫 칸(별점) · corner 오른쪽 위(magazine) · cards 카드마다 하나 · none 없음
//   time: dusk 노을 · evening 저녁 · night 달밤 · dawn 새벽. 적지 않으면 덱의 앞에서 뒤로 차례대로 흐른다
export const TIMES = ['dusk', 'evening', 'night', 'dawn']
type Matter = Record<string, unknown>

export function viewOf(fm: Matter, part = 1): string {
  if (fm.view !== undefined) return String(fm.view || 'none')
  if (fm.board !== undefined || fm.camera !== undefined) return 'none'
  if (/\bfinish\b/.test(String(fm.class ?? ''))) return 'right'
  const layout = String(fm.layout ?? 'default')
  if (layout === 'section') return part % 2 ? 'rise' : 'valley'
  return { cover: 'full', cards: 'cards', magazine: 'corner', default: 'top', infographic: 'top', blocks: 'top' }[layout] ?? 'none'
}

export function timeOf(fm: Matter, page: number, total: number): string {
  if (TIMES.includes(String(fm.time))) return String(fm.time)
  const p = (page - 1) / Math.max(1, total - 1)
  return TIMES[p < 0.2 ? 0 : p < 0.5 ? 1 : p < 0.85 ? 2 : 3]
}
