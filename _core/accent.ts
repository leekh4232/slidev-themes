// 색 이름 → CSS 색. 테마 색 이름(py · vi · ai · ok · yellow · warn · danger · muted)은 테마 변수로, 그 밖의 값은 CSS 색(#0a7fc2 · tomato …)으로 그대로 쓴다.
// Core 와 개념 설명 컴포넌트(Punch · Strike · Versus · Quote · DoDont · Pick)가 같이 쓴다.
const NAMED = ['py', 'vi', 'ai', 'ok', 'yellow', 'warn', 'danger', 'muted']
export const accent = (color: string) => (NAMED.includes(color) ? `var(--${color})` : color)
