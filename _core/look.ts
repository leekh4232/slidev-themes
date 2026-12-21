// 공용 컴포넌트의 테마 모양 알림. 테마의 setup/main.ts 가 app.provide(LOOK_KEY, …)로 주고, 컴포넌트가 setup 에서 읽는다.
// 스타일은 <html> 의 모양 클래스(st-tint …)로 고르고, 마크업 · 기본값이 달라야 할 때만 이것을 쓴다.
// <html> 클래스는 레이아웃 · GlobalTop 이 붙이는데 Slidev 는 GlobalTop 을 쪽보다 늦게 붙여, 첫 화면의 컴포넌트가 클래스로는 가를 수 없다.
import { inject } from 'vue'

export const LOOK_KEY = 'st-look'
// lab 의 옅은 색 면 모양. 값은 <html> 모양 클래스와 같은 이름(st-tint)
export const useTint = () => inject(LOOK_KEY, '') === 'st-tint'
