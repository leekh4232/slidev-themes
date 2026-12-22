// 레이아웃이 함께 쓰는 쪽 상태. 쪽 프런트매터에서 상단 바 · 보드 쪽인지를 읽고, 테마가 정한 부품(skin)을 알린다.
import { computed, inject } from 'vue'
import { useSlideContext } from '@slidev/client'
import { SKIN_KEY, useLook, type Skin } from './look'

export function usePage() {
  const { $frontmatter: fm } = useSlideContext()
  // bar: false 는 바만 끈다(jussam 계열에서 part 를 색으로만 쓰는 덱)
  const hasBar = computed(() => fm.bar !== false && !!(fm.series || fm.part || fm.label || fm.badge))
  const onBoard = computed(() => fm.camera !== undefined || fm.board !== undefined)
  // onair.css 의 바탕 · 글자 규칙은 쪽 자체의 onair 클래스에 걸려 있다
  const round = useLook() === 'st-round'
  const cls = computed(() => round ? { onair: true, 'no-bar': !hasBar.value } : {})
  return { fm, hasBar, onBoard, cls, skin: inject(SKIN_KEY, {}) as Skin }
}
