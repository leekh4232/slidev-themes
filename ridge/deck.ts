// 덱 헤더(첫 슬라이드 프런트매터)의 테마 옵션을 읽는다. 공통 옵션(sidebar · exportDark · colorMode · fontScale · manuscript)은 _core/deck.ts 머리 주석에 있다.
//   sky: sunset(기본, 노을과 메밀밭) | stars(별이 가득한 밤하늘과 바람 부는 풀밭) — 책마다 고르는 색 짝(styles/shared.css 의 html.sky-stars)
// 이 테마만 다른 기본값: colorMode 는 light, exportDark 는 colorMode 를 따른다
import { computed } from 'vue'
import { useDeckBase } from '../_core/deck'

export function useDeckOptions() {
  const base = useDeckBase()
  const colorMode = computed(() => base.colorMode.value ?? 'light')
  const sky = computed(() => String(base.fm.value.sky ?? '').toLowerCase() === 'stars' ? 'stars' : 'sunset')
  if (typeof document !== 'undefined') document.documentElement.classList.toggle('sky-stars', sky.value === 'stars')
  return { ...base, colorMode, sky, exportDark: base.flag('exportDark', colorMode.value === 'dark') }
}
