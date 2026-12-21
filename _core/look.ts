// 공용 컴포넌트의 테마 모양 알림. 테마의 setup/main.ts 가 app.provide(LOOK_KEY, …)로 주고, 컴포넌트가 setup 에서 읽는다.
// 스타일은 <html> 의 모양 클래스(st-tint …)로 고르고, 마크업 · 기본값이 달라야 할 때만 이것을 쓴다.
// <html> 클래스는 레이아웃 · GlobalTop 이 붙이는데 Slidev 는 GlobalTop 을 쪽보다 늦게 붙여, 첫 화면의 컴포넌트가 클래스로는 가를 수 없다.
import { h, inject, useAttrs, useSlots, type Component } from 'vue'

export const LOOK_KEY = 'st-look'
// 값은 <html> 모양 클래스와 같은 이름: st-tint(lab) · st-jussam(jussam 계열) · st-round(onair), 없으면 ''
export const useLook = () => inject(LOOK_KEY, '') as string
// lab 의 옅은 색 면 모양
export const useTint = () => useLook() === 'st-tint'
// 테마의 setup/main.ts: export default themeSetup('<테마 클래스>', '<모양>'). defineAppSetup(@slidev/types)은 쓰지 않는다(테마 폴더에서 못 찾음).
// 모양을 알리고, 앱이 뜰 때 <html> 에 테마 · 모양 클래스를 붙인다 → 공용 레이아웃(_core/layouts)은 테마의 deck.ts 를 부르지 않아도 첫 화면부터 테마 CSS 가 걸린다
export const themeSetup = (themeClass: string, look = '') => ({ app }: { app: { provide: (key: string, value: unknown) => void } }) => {
  app.provide(LOOK_KEY, look)
  if (typeof document !== 'undefined') document.documentElement.classList.add(themeClass, 'st-base', ...(look ? [look] : []))
}

// 이름 하나에 모양이 여럿인 컴포넌트(Card · Bars · Flow · Stat · Chip)가 받은 프롭으로 그릴 컴포넌트를 고른다.
// choose 는 has(이름 …: 그중 하나라도 받았나) · 받은 프롭 · 테마 모양으로 컴포넌트를 돌려준다. 프롭 · 슬롯은 고른 컴포넌트에 그대로 넘긴다.
// 부르는 컴포넌트는 defineOptions({ inheritAttrs: false }) 로 두고 템플릿에 <Render /> 하나만 둔다.
type Has = (...names: string[]) => boolean
export function usePick(choose: (has: Has, attrs: Record<string, unknown>, look: string) => Component) {
  const attrs = useAttrs(), slots = useSlots(), look = useLook()
  const has: Has = (...names) => names.some(n => n in attrs)
  return () => h(choose(has, attrs, look), { ...attrs }, slots)
}
