// 클릭 단계 도우미. 0단계는 클릭 전 화면이다
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

export function useStep() {
  const { $clicks } = useSlideContext()
  return computed(() => Number($clicks?.value ?? 0))
}

// 지금 단계까지에서 key 를 마지막으로 적은 단계. 다시 적을 때까지 앞 단계의 값을 이어 쓸 때 쓴다
export function lastWith<T>(steps: T[] = [], click: number, key: keyof T) {
  return steps.slice(0, click + 1).filter(s => s[key] !== undefined).pop()
}

// 말풍선 · 카드 글: `코드` 와 **굵게** 만 꾸미고 나머지 HTML 은 글자 그대로 둔다
export function inline(s = '') {
  return String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
}
