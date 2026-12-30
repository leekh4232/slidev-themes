# 변경 기록

## 1.1.0 (작업 중)

### 독서 테마 tiles · cutout · ridge 추가

- 독후감과 도서리뷰를 발표하는 선명한 색의 테마 세 가지를 더함. 테마는 열일곱 가지가 됨. 처음 열면 밝은 바탕이고 d 키나 `colorMode: dark`로 어두워짐
- `tiles`: 원색 도형 타일을 이어 붙인 포스터. 덱 헤더 `seed` 숫자로 무늬와 색이 바뀌고, 타일 자리는 쪽 프런트매터 `tiles`로 고름
- `cutout`: 색종이를 오려 붙인 풍경. 덱 헤더 `scene`(buckwheat · stars)이 장면 묶음을, 쪽 프런트매터 `art`가 그 쪽의 그림을 정함
- `ridge`: 겹친 능선의 풍경. 덱이 넘어가면서 노을 · 저녁 · 달밤 · 새벽으로 바뀜. 덱 헤더 `sky`(sunset · stars), 쪽 프런트매터 `view` · `time` · `scene` · `orb`
- 표지의 책 정보 프런트매터는 bookpals · sticker · bookcat과 같음. 테마마다 예제 덱 두 개(독후감 · 도서리뷰)를 둠
- `bookcat`: 칸이 셋 이하인 카드형 쪽의 글을 키우고 목록을 칸 아래에 붙임

### voyage 테마와 항해 지도 컴포넌트 추가

- 이야기가 있는 강의용 테마 `voyage`를 더함. 종이 해도 위의 붉은 항로선이 모든 쪽을 잇고, 클릭 단계마다 장면의 조각이 나타남. 테마는 열네 가지가 됨. 처음 열면 밝은 바탕이고 d 키나 `colorMode: dark`로 본문이 어두워짐
- 쪽 프런트매터 `scene`(지도 쪽) · `paper`(종이 쪽) · `pose` · `who` · `poseX` · `poseY` · `poseH`(서 있는 캐릭터)를 읽음
- 공용 컴포넌트 `SeaMap` · `MapLabel` · `Standee`를 더함. 모든 테마에서 그 테마의 색으로 그려지고, 컴포넌트는 80종이 됨
- 강사 캐릭터 쭈쌤(동작 12가지)과 호쌤(동작 16가지)을 이름으로 부름. 덱 헤더 `who`로 기본 인물을 정하고, 자기 그림은 `seaSetup`의 `poses`로 넘김
- 예제 덱 `docs/examples/voyage/voyage-example.md`를 둠

### 독서 테마 bookpals · sticker · bookcat 추가

- 독후감과 도서리뷰를 발표하는 테마 세 가지를 더함. 테마는 열세 가지가 됨. 처음 열면 밝은 바탕이고 d 키나 `colorMode: dark`로 어두워짐
- `bookpals`: 얼굴 있는 책 세 권이 쪽마다 다른 몸짓으로 나옴. 장면은 쪽 프런트매터 `pal`, 색은 `tone`으로 고름
- `sticker`: 점무늬 공책에 스티커 · 마스킹 테이프 · 형광펜. 스티커는 `class: art-이름`, 형광펜은 `<mark>`
- `bookcat`: 고양이의 꼬리가 책갈피와 밑줄이 됨. 마무리 쪽은 `class: finish`
- 표지의 책 정보 프런트매터 `book` · `writer` · `published` · `reader` · `readAt` · `rating` · `eyebrow`가 세 테마에서 같음
- 테마마다 예제 덱 두 개(독후감 · 도서리뷰)를 둠. 공용 컴포넌트 77종과 레이아웃 11종은 그대로 씀

### mallang 테마 추가

- 「말랑말랑」 강의용 테마 `mallang`을 더함. 밝은 바탕(`colorMode: light`)이 기본 쓰임이고, 젤리처럼 둥근 상자와 둥근 제목 글꼴을 씀. 테마는 열 가지가 됨
- 표지 · 간지와 `_kit` 쪽의 바탕색이 파트마다 분홍 · 민트 · 살구 · 하늘 · 노랑 · 보라로 바뀜. 파트는 앞에 나온 간지의 수로 정해지고(`_core/part.ts`) 덱에 따로 적을 것은 없음
- 짜임은 hossam과 같고 겉모습은 `styles/mallang.css` 하나로 바꿈. 공용 컴포넌트 77종 · 레이아웃 11종 · 쪽 프런트매터를 그대로 씀
- `_kit`의 `kit` · `sketch` 레이아웃이 파트 번호(`data-part`)를 붙임. 이 속성을 읽는 것은 mallang뿐이라 hossam에 얹은 덱의 모양은 그대로임. 이제 `_kit`은 `_core/`와 같은 부모 폴더에 있어야 함
- `tools/capture.py`가 파일이 많은 덱을 찍다가 연결이 끊겨 멈추던 것을 고침

### 강의용 부품 모음 _kit 추가

- 말하는 호쌤 캐릭터와 움직이는 설명 그림이 든 Slidev addon `_kit/`을 더함. `hossam` 테마 위에 얹어 쓰고 과목에 관계없이 쓸 수 있음. 테마 폴더는 바뀌지 않음
- 부품 설명과 쓰는 법은 `KIT.md`

### 크롬 번역 팝업 방지 (모든 테마)

- 덱을 크롬으로 열 때마다 뜨던 번역 팝업이 뜨지 않게 함. Slidev가 문서 언어를 영어로 적어 두어 생기던 것이라, 테마 폴더의 `index.html`이 한국어로 바꾸고 번역 대상에서 뺌. `lab`에는 이미 있던 기능임

### seoga 테마와 책 쪽 컴포넌트 추가

- 이야기 · 낭독 영상용 테마 `seoga`를 더함. 기본은 짙은 나무색 바탕과 금빛 글자이고 `colorMode: light`나 d 키로 낡은 종이 바탕과 먹색 글자가 됨. 테마는 아홉 가지가 됨
- 표지는 달빛 서재, 간지는 닫은 책과 등불 그림. 제목 · 본문은 명조, 큰 한자(`.hanja`)는 붓글씨
- 다른 테마와 다른 기본값: `sidebar` 끔, `colorMode` dark. 이 테마만의 옵션 `pageNumber` · `talkBar`(둘 다 기본 끔)
- 공용 컴포넌트 `Reading` · `Shelf` · `Night` · `Moves`를 더함. 모든 테마에서 같은 모양으로 그려지고, 컴포넌트는 77종이 됨
- 책 쪽에 넣을 그림을 굽는 도구 `tools/book_art.py`

### 카드 안 목록의 글머리 겹침 수정 (jussam · cupertino · noel · mitten)

- `cards` 레이아웃의 카드 안 목록에서 글머리 가로선이 첫 글자에 겹치던 것을 고침. 고친 곳은 공용 규칙 `_core/styles/jussam.css`이고 seoga도 같은 규칙을 씀

### Trend 최댓값 잘림 수정

- 가장 큰 값이 맨 오른쪽 점일 때 숫자가 그림 밖으로 잘리던 것을 고침. 오른쪽에 자리가 없으면 점의 왼쪽 위에 씀. 자리가 있는 차트는 그대로임

### 강조색 바탕 위 글자색 수정 (hossam · jussam · lab · mitten · noel · onair)

- `Stats` 첫 칸, `Hypo` · `Lanes` 이름 칸처럼 강조색을 채운 자리의 글자가 읽히지 않던 것을 고침. 면이 어두우면 흰색, 밝으면 검정 글자가 됨. 규칙은 `_core/styles/on-accent.css` 한 곳이고 바탕색 · 배치는 그대로임

### cupertino 테마 추가

- 큰 무대 발표용 테마 `cupertino`를 더함. 기본은 순검정 바탕이고 `colorMode: light`나 d 키로 흰 바탕이 됨. 테마는 여덟 가지가 됨
- 가운데 정렬 표지 · 간지, 본문 쪽 `class: message`(큰 문장), `<Metric big>`(큰 숫자), `layout: cards` + `class: bento`(칸에 `wide` · `tall`)
- 강조색은 파랑 하나. 그라디언트 글자는 표지의 `**굵게**` · 간지 제목 · 큰 숫자에만 씀
- 다른 테마와 다른 기본값: `sidebar` 끔, `colorMode` dark
- 공용 컴포넌트 73종 · 레이아웃 11종 · 쪽 프런트매터 · 배치 클래스를 그대로 씀. `_core/`의 코드는 바꾸지 않음
- 애플과 관계없는 비공식 테마임. 애플의 글꼴 파일 · 로고 · 제품 사진을 넣지 않음

### 공용 틀 `_core/`

- 사이드바 · 원고 보기 · 넘침 표시(`global-top.vue`), 덱 헤더 옵션(`deck.ts`), 원고 보기(`manuscript.ts`), Slidev 기본 레이아웃 스타일(`styles/layouts.css`), UnoCSS 설정(`setup/unocss.ts`)을 `_core/` 한 벌로 모음
- hossam · lab · jussam · noel · mitten · editorial · onair가 상대 경로로 불러 씀. 덱 머리말과 쓰는 법은 그대로임
- 테마 폴더를 따로 옮길 때는 `_core/`를 같은 부모 폴더에 함께 둬야 함
- 코드 색 설정(`setup/shiki.ts`)도 `_core/setup/`으로 모음

### 공용 컴포넌트 `_core/components/` (hossam · onair)

- hossam과 onair가 따로 두던 컴포넌트 33종을 한 벌로 모음. 두 테마의 `components/`에는 다시 내보내기 파일(`<이름>.ts`)만 남음
- 모양은 그대로임. hossam은 직각, onair는 `html.st-round`(둥근 모서리 · 안쪽 그림자 막대)와 토큰 `--r-box`로 가름
- 새 이름 `Pill` · `NodeFlow` · `Metric`: onair의 Chip · Flow · Stat, hossam의 OnairChip · OnairFlow · OnairStat과 같은 컴포넌트. 예전 이름은 별칭으로 그대로 씀
- hossam `Host`도 `camera` 프롭으로 웹캠 영상을 띄움. 기본 그림은 토끼 그대로임
- onair CSS의 컴포넌트 클래스가 `oa-`로 시작함(`.card` → `.oa-card`, `.win` → `.oa-win` …). 덱에서 이 클래스를 직접 쓰지 않았으면 고칠 것 없음

### 공용 컴포넌트 · CSS (jussam · noel · mitten · lab)

- jussam · noel · mitten이 따로 두던 컴포넌트를 `_core/components/`로 모음. 세 테마의 `components/`에는 다시 내보내기 파일만 남음
- jussam의 Card · Bars는 공용 이름 `Panel` · `ColBars`가 생김. 예전 이름은 별칭으로 그대로 씀
- hossam과 jussam 계열이 따로 두던 `Stat` · `Chip` · `Flow` · `Timeline`이 한 벌이 됨. `Stat`의 `n` 모양과 `Timeline`의 `events` 모양도 모든 테마에서 그려짐
- `jussam.css` 사본 세 벌을 `_core/styles/jussam.css`(공용 규칙) · `jussam-extra.css`(jussam · mitten만)로 줄임. 테마에는 색 토큰(`shared.css`)과 skin css만 남음
- lab의 Callout · Chip · Core · Grid · Steps · Tile을 공용 판에 흡수함. lab 모양(옅은 색 면)은 `html.st-tint`로 가르고, `Prompt`에 `tag` 프롭이 생김
- 모든 테마의 화면은 그대로임

### 모든 테마가 같은 컴포넌트(테마는 스킨)

- 모든 테마가 `_core/components`의 같은 컴포넌트 73종을 씀. editorial의 인포그래픽 15종과 lab의 Problem도 `_core`로 옮김. 예전 이름 OnairChip · OnairFlow · OnairStat도 모든 테마에 있음
- 테마는 색 · 글꼴 · 모서리 · 그림자만 정함. 공통 토큰 `_core/styles/tokens.css`와 스킨 손잡이 `--skin-*`(모서리 · 그림자 · 글꼴 · 강조색 · 차트 색)로 다른 테마의 컴포넌트도 그 테마 모양으로 그려짐
- 같은 이름이 테마마다 다른 컴포넌트였던 Card · Bars · Flow · Stat · Chip은 받은 프롭으로 모양을 고름. 프롭이 겹치지 않아 기존 덱은 예전과 같은 모양으로 그려짐
- 모양이 같던 레이아웃 cards · infographic · magazine(과 lab default)을 `_core/layouts`로 모음. 테마마다 다른 레이아웃은 그대로 테마에 둠
- onair에 간지 레이아웃 `section`이 생김(`part` · `eyebrow`, 상단 바 `series` · `label` · `badge`). 모든 테마가 `layout: section`을 같은 이름 · 프롭으로 받음
- 매뉴얼마다 「모든 컴포넌트」 절이 생김. 갤러리는 모든 탭에 같은 칸이 같은 순서로 있음
- 다른 테마에서 온 컴포넌트는 처음 만든 테마의 글자 크기에 맞춰져 있어 쪽 안에서 크기가 조금 다르게 보일 수 있음
- `<Win dark>`: 밝은 테마에서 제목과 굵은 글자가 어두운 창에 묻히던 것을 고침(jussam · cupertino · noel · mitten). 색 글자와 작은 설명도 모든 테마에서 어두운 바탕용 색으로 보임
- editorial의 표지 · 간지에 놓은 `<Hero>`: 단위 · 제목 · 설명이 파랑 바탕에 묻히던 것을 고침

### 컴포넌트 갤러리

- 새 페이지 [components.html](https://slidev-themes.hossam.kr/components.html): 테마 탭(hossam · onair · jussam · noel · mitten · lab · editorial)을 누르면 그 테마로 실제 빌드해 찍은 컴포넌트 그림으로 바뀜. 칸마다 이름 · 한 줄 설명 · 사용 예
- 그림과 페이지는 `tools/gallery.py`가 만듦(갤러리 덱 `docs/examples/gallery-<테마>.md` → 빌드 → 640×360 jpg). 매뉴얼 사이드바에서 링크함
- 갤러리 도구가 hossam · lab의 간지 칸에 다음 쪽까지 넣던 것을 고침(표지 · 간지 뒤 칸의 그림이 한 쪽씩 밀릴 수 있었음)

### news 테마 삭제

- news 테마(폴더 · 매뉴얼 · 예제 덱 · 미리보기 그림)를 뺌. 이 맥의 덱 중 news를 쓰는 것이 없음을 확인함(2026-12-22)
- 테마는 여덟 가지가 됨. 예전 news는 `v1.0.0` 태그에 남아 있음

### explainer 테마 삭제

- explainer 테마(폴더 · 매뉴얼 · 예제 덱 · 미리보기 그림)를 뺌(주인 결정, 2026-12-22). 이 테마를 쓰던 덱은 다른 테마로 옮겨 작업함
- 테마는 일곱 가지가 됨. 예전 explainer는 `v1.0.0` 태그에 남아 있음

## 1.0.0 (2026-12-21)

- 테마 아홉 가지가 서로 독립된 폴더로 있던 마지막 판(`f8f6bcc`)
