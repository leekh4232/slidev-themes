// Slidev 기본 바탕(슬라이드 높이·코드 상자) 위에 editorial 스타일을 올린다. 규칙은 <html> 의 editorial 클래스 아래에 묶여 있다(deck.ts).
// 다른 계열 컴포넌트의 스타일(_core/styles: concept · onair-parts · mascot · talk · editorial-parts)은 테마 CSS 뒤에 불러와 같은 특이도의 테마 규칙을 이긴다(_core/README.md 「파일」)
import '@slidev/client/styles/layouts-base.css'
import '../../_core/styles/tokens.css'
import '../../_core/styles/layouts.css'
import './editorial.css'
import '../../_core/styles/editorial-parts.css'
import './shared.css'
import '../../_core/styles/concept.css'
import '../../_core/styles/onair-parts.css'
import '../../_core/styles/mascot.css'
import '../../_core/styles/talk.css'
import '../../_core/styles/pages.css'
import '../../_core/styles/enter.css'
