// 덱 헤더(첫 슬라이드 프런트매터)의 테마 옵션을 읽는다. 공통 옵션(sidebar · exportDark · colorMode · fontScale · manuscript)은 _core/deck.ts 머리 주석에 있다.
//   palette: teal (생략: 파랑 · 보라) — 색 묶음. teal 은 청록 · 남색(styles/shared.css 의 html.palette-teal)
// 테마 CSS 는 <html> 의 lecture 클래스, 공용 컴포넌트의 lab 모양은 st-tint 클래스 아래에 묶여 있다(_core/deck.ts 의 useDeckBase 가 붙인다).
import { computed } from 'vue'
import { useDeckBase } from '../_core/deck'

export function useDeckOptions() {
  const base = useDeckBase('lecture', 'st-tint')
  const palette = computed(() => String(base.fm.value.palette ?? '').toLowerCase())
  if (typeof document !== 'undefined') {
    const root = document.documentElement
    root.classList.add('notranslate')
    root.lang = 'ko'                       // 크롬 번역 팝업 방지(vite.config.mjs 가 못 바꾼 경우의 예비)
    root.setAttribute('translate', 'no')
    root.classList.toggle('palette-teal', palette.value === 'teal')
  }
  return { ...base, palette }
}
