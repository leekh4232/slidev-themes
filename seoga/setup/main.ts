// 테마 클래스 · 공용 컴포넌트 모양 · 덱 옵션 함수를 알린다(_core/look.ts)
import { themeSetup } from '../../_core/look'
import study from '../../_core/assets/book/study.webp'
import closed from '../../_core/assets/book/closed.webp'
import { useDeckOptions } from '../deck'

const setup = themeSetup('seoga', 'st-jussam', useDeckOptions)

export default (context: Parameters<typeof setup>[0]) => {
  setup(context)
  if (typeof document === 'undefined') return
  // 표지 · 간지의 바탕 그림. CSS 의 url() 로 적으면 개발 서버가 덱 폴더 밖의 _core/ 그림을 막을 수 있어 import 로 넘긴다
  const root = document.documentElement.style
  root.setProperty('--seoga-cover', `url("${study}")`)
  root.setProperty('--seoga-section', `url("${closed}")`)
}
