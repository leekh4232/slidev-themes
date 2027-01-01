// 덱에서 색 이름으로 쓰는 class="py"(카드 · 형광펜 · 머리말의 파랑)를 UnoCSS 가 세로 여백 유틸리티(py = py-4, 위아래 1rem)로도
// 만들어 버려 .hl.py 같은 인라인 요소가 위아래로 부풀었다. 그 토큰 하나만 유틸리티 생성에서 뺀다(다른 py-* 는 그대로).
// SVG 의 font-size="15" 도 유틸리티(font-size-15 = 3.75rem, 60px)로 읽어 그림 속 글자가 네 배로 커졌다. 속성으로 적은 font-size 는 SVG 의 것이므로 뺀다.
export default () => ({ blocklist: ['py', /^\[font-size~="/] })
