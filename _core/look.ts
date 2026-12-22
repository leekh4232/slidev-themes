// 공용 컴포넌트의 테마 모양 알림. 테마의 setup/main.ts 가 app.provide(LOOK_KEY, …)로 주고, 컴포넌트가 setup 에서 읽는다.
// 스타일은 <html> 의 모양 클래스(st-tint …)로 고르고, 마크업 · 기본값이 달라야 할 때만 이것을 쓴다.
// <html> 클래스는 themeSetup 이 앱이 뜰 때 붙이지만, 마크업 · 프롭 기본값처럼 클래스로 못 가르는 차이는 이 값으로 가른다.
import { h, inject, useAttrs, useSlots, type Component } from 'vue'

export const LOOK_KEY = 'st-look'
// 값은 <html> 모양 클래스와 같은 이름: st-tint(lab) · st-jussam(jussam 계열) · st-round(onair), 없으면 ''
export const useLook = () => inject(LOOK_KEY, '') as string
// lab 의 옅은 색 면 모양
export const useTint = () => useLook() === 'st-tint'
// 테마의 setup/main.ts: export default themeSetup('<테마 클래스>', '<모양>', useDeckOptions). defineAppSetup(@slidev/types)은 쓰지 않는다(테마 폴더에서 못 찾음).
// 모양과 테마의 덱 옵션 함수를 알리고, 앱이 뜰 때 <html> 에 테마 · 모양 클래스를 붙인다(첫 화면부터 테마 CSS 가 걸림).
// skin: 레이아웃이 그리는 부품 중 테마마다 다른 것
//   host: 진행자의 기본 그림(Host 의 figure) · runningHead: 위 머리줄(덱 제목)과 아래 바닥선을 그림 · pageNumber: 쪽 번호를 레이아웃이 그림(global-top 의 쪽 번호를 끈 테마)
export type Skin = { host?: string; runningHead?: boolean; pageNumber?: boolean }
export const SKIN_KEY = 'st-skin'
const DECK_KEY = 'st-deck'
export const themeSetup = (themeClass: string, look: string, deck: () => unknown, skin: Skin = {}) => ({ app }: { app: { provide: (key: string, value: unknown) => void } }) => {
  app.provide(LOOK_KEY, look)
  app.provide(DECK_KEY, deck)
  app.provide(SKIN_KEY, skin)
  if (typeof document !== 'undefined') document.documentElement.classList.add(themeClass, 'st-base', ...(look ? [look] : []))
}

// 공용 레이아웃(_core/layouts)이 setup 에서 부른다: 테마의 useDeckOptions 를 불러 덱 헤더 옵션 클래스(vivid · palette-teal …)를 붙인다
export const useThemeDeck = () => (inject(DECK_KEY, null) as (() => unknown) | null)?.()

// 이름 하나에 모양이 여럿인 컴포넌트(Card · Bars · Flow · Stat · Chip)가 받은 프롭으로 그릴 컴포넌트를 고른다.
// choose 는 has(이름 …: 그중 하나라도 받았나) · 받은 프롭 · 테마 모양으로 컴포넌트를 돌려준다. 프롭 · 슬롯은 고른 컴포넌트에 그대로 넘긴다.
// 부르는 컴포넌트는 defineOptions({ inheritAttrs: false }) 로 두고 템플릿에 <Render /> 하나만 둔다.
type Has = (...names: string[]) => boolean
export function usePick(choose: (has: Has, attrs: Record<string, unknown>, look: string) => Component) {
  const attrs = useAttrs(), slots = useSlots(), look = useLook()
  const has: Has = (...names) => names.some(n => n in attrs)
  return () => h(choose(has, attrs, look), { ...attrs }, slots)
}
