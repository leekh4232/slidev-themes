# explainer

개념 설명 영상풍 Slidev 테마

- 캔버스 1920×1080, 좌표와 크기는 그 화면의 px
- 밝은 회청 그라데이션 + 48px 점 격자 바탕
- 레이아웃 `default`(왼쪽 위 용어 딱지 `term`) · `section`(어두운 제목 카드, 5×3 썸네일, `term` · `active` · `thumbs`) · `blank`
- 첫 쪽의 기본 레이아웃 `cover`는 `blank`와 같은 모양
- 컴포넌트 없이 `ex-*` 클래스로 씀: `ex-at` · `ex-dim` · `ex-label` · `ex-card` · `ex-win` · `ex-bubble` · `ex-chip` · `ex-stop` · `ex-ctx` · `ex-usage` · `ex-hook` · `ex-ico` · `ex-caption` · `ex-pop`
- 쪽 전환은 짧은 페이드, `v-click` 요소는 살짝 커지며 나타남
- 목차 사이드바 · 원고 보기 · 어두운 바탕 없음

## 쓰는 법

```md
---
theme: ./slidev-themes/explainer
canvasWidth: 1920
layout: blank
---
```

- 쪽 머리말 `term: '01 에이전트'`로 용어 딱지를 붙임
- 제목 카드는 `layout: section`, `active: 2`처럼 지금 순서를 적음
- 썸네일 그림은 덱의 `public/img/thumbs/01.png` ~ `15.png`, 다른 경로는 `thumbs` 배열로 줌
- 클래스와 예시는 [매뉴얼](https://slidev-themes.hossam.kr/explainer.html)과 예제 덱 [explainer-example.md](../docs/examples/explainer-example.md)에 있음

## 글꼴

- Pretendard 1.3.9, 굵기 400 · 600 · 700 · 800
- KS X 1001 한글 2,350자 + 영문 · 숫자 subset woff2, 네 굵기 합 약 1.0MB
- 테마 안 `fonts/`에 있어 인터넷 없이 나옴
- 라이선스 SIL Open Font License 1.1(`fonts/OFL.txt`)

## 넣지 않는 것

- 캐릭터 · 앱 아이콘 같은 그림은 테마에 없음, 덱이 `public/img/`에 직접 넣음
