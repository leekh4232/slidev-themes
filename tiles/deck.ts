// 덱 헤더(첫 슬라이드 프런트매터)의 테마 옵션을 읽는다. 공통 옵션(sidebar · exportDark · colorMode · fontScale · manuscript)은 _core/deck.ts 머리 주석에 있다.
//   seed: 0 이상의 정수(기본 1) — 타일 무늬와 색 짝을 정하는 씨앗 값. 같은 값이면 늘 같은 무늬가 나온다. 책이 나온 해를 적으면 책마다 달라진다
// 이 테마만 다른 기본값: colorMode 는 light(열 때마다 밝게), exportDark 는 colorMode 를 따른다(그래서 기본은 밝게)
import { computed } from 'vue'
import { useDeckBase } from '../_core/deck'
import { hues } from './art/tiles'

export function useDeckOptions() {
  const base = useDeckBase()
  const colorMode = computed(() => base.colorMode.value ?? 'light')
  const seed = computed(() => Math.abs(Math.trunc(Number(base.fm.value.seed ?? 1))) || 0)
  // 색 차례를 CSS 변수로 알린다: --h0 ~ --h4 는 면, --on-h0 ~ --on-h4 는 그 위의 글자(styles/shared.css)
  if (typeof document !== 'undefined') hues(seed.value).forEach((hue, i) => {
    document.documentElement.style.setProperty(`--h${i}`, `var(--t-${hue})`)
    document.documentElement.style.setProperty(`--on-h${i}`, `var(--on-${hue === 'blue' ? 'dark' : 'light'})`)
  })
  return { ...base, colorMode, seed, exportDark: base.flag('exportDark', colorMode.value === 'dark') }
}
