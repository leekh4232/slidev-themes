/** '01 에이전트' → ['01', '에이전트']. 번호와 이름을 따로 그려 사이를 넓게 띄운다 */
export function splitTerm(term: unknown): [string, string] | null {
  if (term == null || term === '') return null
  const s = String(term).trim()
  const i = s.indexOf(' ')
  return i < 0 ? [s, ''] : [s.slice(0, i), s.slice(i + 1).trim()]
}
