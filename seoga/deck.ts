// 덱 헤더(첫 슬라이드 프런트매터)의 테마 옵션을 읽는다. 공통 옵션(sidebar · exportDark · colorMode · fontScale · manuscript)은 _core/deck.ts 머리 주석에 있다.
// 이 테마만 다른 기본값: sidebar 는 끔, colorMode 는 dark(열 때마다 어둡게. d 키로 바꾼 값은 다시 열면 돌아온다)
// 이 테마만의 옵션: pageNumber(오른쪽 아래 쪽 번호) · talkBar(맨 아래 진행 막대). 둘 다 기본은 끔
import { computed } from 'vue'
import { useDeckBase } from '../_core/deck'

export function useDeckOptions() {
  const base = useDeckBase()
  return {
    ...base,
    sidebar: base.flag('sidebar', false),
    colorMode: computed(() => base.colorMode.value ?? 'dark'),
    pageNumber: base.flag('pageNumber', false),
    talkBar: base.flag('talkBar', false),
  }
}
