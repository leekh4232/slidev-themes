// 덱 헤더(첫 슬라이드 프런트매터)의 테마 옵션을 읽는다. 공통 옵션(sidebar · exportDark · colorMode · fontScale · manuscript)은 _core/deck.ts 머리 주석에 있다.
// jussam 계열 공용 CSS(_core/styles/jussam.css)는 <html> 의 st-jussam 클래스, noel 의 색 토큰은 noel 클래스 아래에 묶여 있다(_core/deck.ts 의 useDeckBase 가 붙인다).
import { useDeckBase } from '../_core/deck'

export function useDeckOptions() {
  return useDeckBase('noel', 'st-jussam')
}
