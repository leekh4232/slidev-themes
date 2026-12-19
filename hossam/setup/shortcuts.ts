// 왼쪽 방향키(prev_left)만 바꾼다: 클릭 단계를 하나씩 되돌리지 않고 어느 쪽에서든 바로 이전 쪽으로 간다.
// 이전 쪽은 모든 단계가 끝난 상태로 연다(prevSlide(true). Slidev 가 첫 단계에서 뒤로 갈 때 쓰는 방식과 같다).
// 그 밖의 키(오른쪽 · 위아래 · 스페이스 · Shift+화살표 등)는 Slidev 기본 그대로다.
// 첫 인자는 Slidev 가 넘기는 NavOperations 다. useNav() 의 hasGrid · goLeft 처럼 버전마다 없을 수 있는 값은 쓰지 않는다
// (53.0.0 에는 hasGrid 가 없어 hasGrid.value 에서 오류가 나 왼쪽 키가 아무 일도 하지 않았다).
// defineShortcutsSetup(@slidev/types)은 받은 함수를 그대로 돌려줄 뿐이라 쓰지 않는다(shiki.ts 와 같은 까닭).
export default (nav: { prevSlide: (lastClicks?: boolean) => Promise<void> }, base: { name?: string; fn?: () => unknown }[]) =>
  base.map(s => s.name === 'prev_left' ? { ...s, fn: () => nav.prevSlide(true) } : s)
