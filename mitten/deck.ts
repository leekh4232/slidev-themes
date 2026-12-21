// 덱 헤더(첫 슬라이드 프런트매터)의 테마 옵션을 읽는다. 공통 옵션(sidebar · exportDark · colorMode · fontScale · manuscript)은 _core/deck.ts 머리 주석에 있다.
//   vivid: true | false (기본: 끔) — 화려한 모양. 본문 바탕 색 번짐 · 그라디언트 머리말 알약 · 진한 카드 그림자와 칸마다 다른 색 · 꽉 찬 그라디언트 간지(<html> 에 vivid 클래스)
// jussam 계열 공용 CSS(_core/styles/jussam.css)는 <html> 의 st-jussam 클래스, mitten 의 색 토큰은 mitten 클래스 아래에 묶여 있다(_core/deck.ts 의 useDeckBase 가 붙인다).
import { useDeckBase } from '../_core/deck'

export function useDeckOptions() {
  const base = useDeckBase('mitten', 'st-jussam')
  const vivid = base.flag('vivid', false)
  if (typeof document !== 'undefined') document.documentElement.classList.toggle('vivid', vivid.value)
  return { ...base, vivid }
}
