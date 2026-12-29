// 지금 쪽이 몇 번째 파트인지(앞에 나온 간지의 수). 첫 간지 앞은 0. 파트마다 바탕색을 바꾸는 테마(mallang)가 쓴다
import { computed } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'

export function usePart() {
  const { slides } = useNav()
  const { $page } = useSlideContext()
  return computed(() => slides.value.slice(0, Number($page.value)).filter(s => s.meta?.slide?.frontmatter?.layout === 'section').length)
}
