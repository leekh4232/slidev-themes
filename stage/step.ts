// 클릭 단계 도우미. 쪽의 클릭 수($clicks)를 '지금 단계'로 보고,
// 배열 값은 단계 번호로 골라 쓰고(배열보다 단계가 많으면 마지막 값), at 은 '이 단계부터 보임'으로 읽는다.
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

export function useStep() {
  const { $clicks } = useSlideContext()
  const step = computed(() => Number($clicks?.value ?? 0))
  const pick = <T>(v: T | T[] | undefined, i = step.value): T | undefined =>
    Array.isArray(v) ? (v.length ? v[Math.min(i, v.length - 1)] : undefined) : v
  const seen = (at?: number, until?: number) => (at ?? 0) <= step.value && (until === undefined || step.value < until)
  return { step, pick, seen }
}

// 제목 글: **초록** · *주황* · 나머지는 그대로(HTML 은 글자로 바꿈)
export function mark(s?: string) {
  if (!s) return ''
  const esc = String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  return esc.replace(/\*\*(.+?)\*\*/g, '<b class="g">$1</b>').replace(/\*(.+?)\*/g, '<b class="r">$1</b>').replace(/\\n|\n/g, '<br>')
}
