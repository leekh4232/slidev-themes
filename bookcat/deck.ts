// 덱 헤더(첫 슬라이드 프런트매터)의 테마 옵션을 읽는다. 공통 옵션(sidebar · exportDark · colorMode · fontScale · manuscript)은 _core/deck.ts 머리 주석에 있다.
// 이 테마만 다른 기본값: colorMode 는 light(열 때마다 밝게), exportDark 는 colorMode 를 따른다(그래서 기본은 밝게)
import { computed } from 'vue'
import { useDeckBase } from '../_core/deck'

export function useDeckOptions() {
  const base = useDeckBase()
  const colorMode = computed(() => base.colorMode.value ?? 'light')
  return { ...base, colorMode, exportDark: base.flag('exportDark', colorMode.value === 'dark') }
}
