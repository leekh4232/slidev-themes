// 테마 클래스 · 공용 컴포넌트 모양 · 덱 옵션 함수를 알린다(_core/look.ts)
import { themeSetup } from '../../_core/look'
import { useDeckOptions } from '../deck'

export default themeSetup('onair', 'st-round', useDeckOptions, { pageNumber: true })
