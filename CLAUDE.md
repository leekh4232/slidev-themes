# Slidev Themes 작업 지침

Slidev 테마 열일곱 가지를 담은 저장소입니다: `hossam`(코딩 강의용, 직각 상자) · `mallang`(「말랑말랑」 강의용, 밝은 바탕 · 젤리 상자 · 파트마다 바뀌는 바탕색, `_kit` 부품과 함께 씀) · `lab`(LAB 실습용, hossam 사이드바 + 옅은 색 면 · 문제 상자, `palette: teal`) · `jussam`(특강·발표용, 검정 바탕 메시 그라디언트 · 둥근 카드 · 차트 컴포넌트) · `cupertino`(큰 무대 발표용, 순검정 바탕 가운데 정렬 큰 제목 · 큰 숫자 · 벤토 카드, 사이드바 기본 끔) · `editorial`(보고서 발표용 편집 디자인 · 인포그래픽 컴포넌트) · `onair`(유튜브 영상 녹화용, 시리즈 바 · 카드 · 진행자 + 클릭 단계로 움직이는 흰 보드 · 커서 · 흐름도 · 픽셀 로봇) · `noel` · `mitten`(jussam 바탕의 시즌 테마) · `seoga`(이야기 · 낭독 영상용, 어두운 서재 바탕 · 명조 · 붓글씨 한자, 사이드바 기본 끔) · `bookpals` · `sticker` · `bookcat`(독후감 · 도서리뷰용 독서 테마, 밝은 바탕, 같은 책 정보 프런트매터) · `tiles` · `cutout` · `ridge`(선명한 색의 독서 테마: 도형 타일 · 색종이 풍경 · 노을 능선) · `voyage`(이야기가 있는 강의용, 종이 해도 · 쪽마다 이어지는 항로선 · 서 있는 강사 캐릭터, 밝은 바탕). 모든 테마는 덱 헤더의 `sidebar: true | false`로 목차 사이드바를 켜고 끕니다. 사용자는 이 저장소를 받아 덱 프런트매터에 테마 폴더 경로(`theme: ./slidev-themes/hossam` 등)를 적어 씁니다.

VS Code 확장 **Open with Slidev**(`/Users/leekh/open-with-slidev`)는 테마를 내려받지 않고, 경로로 적힌 테마를 그대로 Slidev에 넘깁니다. `main`에 push한 내용은 사용자가 `git pull`할 때 반영됩니다.

**테마끼리는 서로 참조하지 않고, 공통 부분은 `_core/`에서 함께 씁니다.** 한 테마 폴더의 파일을 다른 테마 폴더에서 import하거나 경로로 참조하지 않습니다. 여러 테마가 같이 쓰는 코드는 저장소 루트의 `_core/`에 한 벌만 두고, 각 테마는 상대 경로(`../_core/…`, `../../_core/…`)로 불러 씁니다. 테마마다 다른 점은 프롭과 CSS 변수로 넘깁니다(자세한 것은 `_core/README.md`). 모든 테마가 `_core/components`의 같은 컴포넌트 80종과 같은 레이아웃 11종 · 쪽 프런트매터 · 배치 클래스를 쓰고, 테마는 Bootstrap 테마처럼 색 · 글꼴 · 모서리 · 그림자(스킨)만 정합니다. 새 컴포넌트는 `_core/components`에 두고 모든 테마의 `components/`에 다시 내보내기를 더합니다. `_core/`를 고치면 그 파일을 쓰는 모든 테마의 예제 덱을 빌드해 확인합니다. 테마 폴더만 따로 꺼내면 `_core/`가 없어 열리지 않으므로, 덱을 보관할 때는 테마 폴더와 `_core/`를 같은 부모 폴더에 함께 둡니다.

테마는 `@slidev/types` · `@slidev/theme-default` 같은 패키지를 import하지 않습니다. 테마 폴더를 경로로 열 때 그 패키지를 찾지 못해 실행이 멈추거나 스타일이 통째로 빠지기 때문입니다. 필요한 스타일은 저장소 안에 복사해 둡니다(`_core/styles/layouts.css`).

**소개 페이지 · 매뉴얼 · 갤러리 · 화면 캡처는 이 저장소에 없습니다.** 원본은 `leekh4232/hossam-main` 저장소의 `slidev-themes/`이고, 그 저장소의 `main`에 push하면 https://hossam.kr/slidev-themes/ 에 공개됩니다. 아래에서 `<사이트>/`는 그 폴더(이 맥은 `~/orca/repos/hossam-main/slidev-themes/`)를 뜻합니다.

**테마를 고치면 그 테마를 설명하는 html도 반드시 함께 고칩니다.** 테마 폴더(`<테마>/`)의 파일을 하나라도 바꿨으면 매뉴얼 `<사이트>/<테마>.html`도 맞추고, 화면이 달라졌으면 `<사이트>/img/`의 캡처도 다시 찍습니다. 소개 페이지 `<사이트>/index.html`에 실린 내용이 달라졌으면 그것도 고칩니다. 겉으로 드러나는 변화가 없어 고칠 문장이 없을 때도 매뉴얼을 열어 확인한 뒤에 넘어갑니다. html을 맞추지 않은 테마 변경은 push하지 않고, 두 저장소를 이어서 push합니다. 자세한 순서는 아래 「1. 문서 갱신」에 있습니다.

응답과 문서는 한글로 씁니다. 코드, 커밋 메시지는 원래 언어를 유지합니다.

## 폴더

| 경로 | 내용 |
|:--|:--|
| `_core/` | 여러 테마가 함께 쓰는 원본. `global-top.vue`(목차 사이드바 · 원고 보기 · 넘침 표시 · 쪽 번호 · 진행 막대, 테마는 `<테마>/global-top.vue`에서 프롭으로 켜고 끔) · `deck.ts`(`useDeckBase`: 덱 헤더 공통 옵션) · `manuscript.ts`(원고 보기) · `styles/tokens.css`(모든 테마의 공통 토큰과 스킨 손잡이 `--skin-*`, 모든 `styles/index.ts`가 맨 앞에 import) · `styles/layouts.css`(`html.st-base` 아래) · `styles/jussam.css` · `jussam-extra.css`(jussam 계열 쪽 규칙, `html.st-jussam` 아래. noel은 앞 파일만) · 컴포넌트 계열별 CSS `styles/talk.css`(jussam 계열) · `editorial-parts.css` · `onair-parts.css` · `concept.css` · `mascot.css`(모든 테마가 테마 CSS 뒤에 import) · `styles/on-accent.css`(강조색 면 위의 글자색, editorial · cupertino · seoga를 뺀 테마가 `pages.css` 바로 앞에 import) · `styles/pages.css`(쪽 부품 · 배치 클래스 · 공용 레이아웃, `enter.css` 바로 앞에 import) · `styles/enter.css`(등장 `.in` · `.d1`~`.d5`, 모든 테마) · `styles/book.css`와 `assets/book/`(책 쪽 컴포넌트 Night · Shelf · Reading이 직접 import하는 스타일과 바탕 그림. 글자색은 테마 토큰에 잇지 않고 어느 테마에서나 같음) · `page.ts` · `components/parts/PageChrome.vue`(쪽 프런트매터와 쪽 부품) · `layouts/`(cards · magazine · infographic · blocks · stage · place · photos · video · default와 jussam 계열의 `jussam-cover` · `jussam-default` · `jussam-section`, 테마는 `.ts` 다시 내보내기. 모든 레이아웃이 상단 바 · `head` · 진행자 · 로봇 프런트매터를 읽음. 자세한 것은 `_core/README.md` 「쪽 부품」) · `setup/unocss.ts` · `setup/shiki.ts`(코드 색) · `components/`(모든 테마가 쓰는 컴포넌트 80종, 테마 `components/`에는 `<이름>.ts` 다시 내보내기만 둠. Card · Bars · Flow · Stat · Chip은 받은 프롭으로 모양을 고르고 그 구현은 `components/parts/`. 모양 차이는 테마 `setup/main.ts`의 `themeSetup`(`_core/look.ts`)이 붙이는 모양 클래스로 가름: `html.st-round`(onair, 둥근 모서리 · 토큰 `--r-box`), `html.st-jussam`(jussam 계열), `html.st-tint`(lab, 옅은 색 면. 마크업 차이는 `themeSetup`이 provide하고 `_core/look.ts`의 `useTint()`가 읽음). 컴포넌트 스타일이 테마 CSS에 있는 것은 `oa-` 클래스(`.oa-card` …)) · `step.ts` · `accent.ts` · `camera.ts` · `look.ts`(`themeSetup` · `usePick` · `useThemeDeck`) · `part.ts`(`usePart`: 앞에 나온 간지의 수. mallang의 표지 · 간지와 `_kit`의 레이아웃이 `data-part`로 붙임) · `sea.ts`(항해 지도의 그림 조각과 덱이 장면 · 그림을 넘기는 `seaSetup`) · `cast.ts`와 `assets/cast/`(강사 캐릭터 쭈쌤 · 호쌤의 동작. 그림 파일 이름이 동작 이름이고 호쌤은 `_kit/assets`의 그림을 씀. 그림을 더하면 매뉴얼 `voyage.html`의 동작 이름 표도 고침). 테마가 아니라서 `theme:`으로 가리키지 않음. 구조와 CSS 변수는 `_core/README.md` |
| `_kit/` | 말하는 호쌤과 움직이는 설명 그림이 든 강의용 부품(Slidev addon). `mallang`이나 `hossam` 테마 위에 얹어 쓰고 과목에 관계없이 쓸 수 있음. `_core/part.ts`를 불러 쓰므로 `_core/`와 같은 부모 폴더에 둠. `kit` · `sketch` 레이아웃이 붙이는 `data-part`는 `mallang.css`만 읽음. 부품 설명과 쓰는 법은 `KIT.md`, 이 부품을 쓰는 덱을 만들거나 고치기 전에 읽음 |
| `hossam/` | 테마 본체 (layouts · components · styles · deck.ts · global-top.vue · package.json). 레이아웃은 cover · section만 테마에 있음. 진행자 기본 그림(토끼)은 `setup/main.ts`가 정함. 예전 이름 `OnairChip` · `OnairFlow` · `OnairStat`은 모든 테마에서 `Pill` · `NodeFlow` · `Metric`의 별칭. CSS는 `styles/lecture.css`(`html.lecture` 아래, `:where()`로 감싸 우선순위를 올리지 않음) · 공통 토큰 `styles/shared.css` |
| `mallang/` | 「말랑말랑」 강의 테마. `html.lecture.mallang` 아래. 파일 구성과 `styles/lecture.css` · `shared.css` · `stage.css`는 hossam과 같은 사본이고, 겉모습은 `styles/index.ts`의 맨 끝에 import하는 `styles/mallang.css` 하나로 바꿈. 레이아웃은 cover · section만 테마에 있고 `data-part`(파트 번호를 6으로 나눈 나머지)를 붙임. 색은 `[data-part]`마다 `--milk`(바탕) · `--hill`(언덕) · `--jelly`(젤리 · 상자 아랫선) · `--deep`(짙은 글자) 네 변수이고, 표지 · 간지 · `_kit` 쪽(`.kit`)에만 걸림. 그 밖의 쪽은 hossam의 밝은 모양. 내보내기가 그림자를 끄므로 두께는 그림자가 아니라 테두리로 그림. 덱에는 `colorMode: light` · `fontScale: 1.2` · `addons`의 `_kit`을 적음. `_kit`에 새 부품을 더하면 어두운 바탕에 맞춘 색을 `mallang.css` 끝의 「설명 그림」에서 밝은 바탕에 맞춤 |
| `lab/` | hossam 사이드바(`global-top.vue`)에 별도 디자인의 스타일. `html.lecture` 아래. 컴포넌트는 문제 상자 `Problem`을 포함해 모두 `_core/components`이고, Callout · Chip · Core · Grid · Steps · Tile …은 옅은 색 면 모양(`html.st-tint`), 덱 헤더 `palette: teal` → `deck.ts`가 `html.palette-teal`을 붙이고 `styles/shared.css` 끝의 토큰이 색을 바꿈. 출처: ai-learning-activity 13번 테마(파랑) + 14번 stat14 테마(청록). 두 테마의 원본은 2026-11-27에 그 저장소에서 지웠고 이 폴더가 원본임 |
| `jussam/` | 테마 본체 (구조는 hossam과 같음). CSS는 공용 규칙 `_core/styles/jussam.css` · `jussam-extra.css`(`html.st-jussam` 아래, `:where()`)와 색 토큰 `styles/shared.css`(`html.jussam`). 컴포넌트는 모두 `_core/components`. 발표 컴포넌트(Card · Hero · Agenda · 차트 …)가 더 있고(Card · Bars는 `k` · `t`, `labels` · `groups` 프롭으로 `Panel` · `ColBars` 모양을 고름), `Stat`(n/value) · `Timeline`(events/li)은 프롭에 따라 두 모양을 그립니다 |
| `cupertino/` | 큰 무대 발표 테마. `html.cupertino` 아래. jussam 계열 공용 규칙(`_core/styles/jussam.css` · `jussam-extra.css`)을 쓰고 색 토큰은 `styles/shared.css`, 겉모습은 `styles/cupertino.css`. `deck.ts`에서 `sidebar` 기본값을 끔, `colorMode` 기본값을 dark로 바꿈. 이 테마만의 쪽 클래스 `message`(큰 문장) · `bento`(cards 레이아웃, 칸에 `wide` · `tall`). 강조색은 파랑 하나이고 그라디언트 글자는 표지의 굵게 · 간지 제목 · 큰 숫자에만. 애플 글꼴 파일 · 로고 · 제품 사진 · 사이트 CSS는 넣지 않음. 사이드바가 꺼져 있어 `tools/capture.py`가 애니메이션을 끄지 못하므로 단계가 있는 쪽은 `?clicks=`로 찍음 |
| `editorial/` | 보고서 발표 테마. `html.editorial` 아래. 인포그래픽 컴포넌트 15종(차트는 등장 애니메이션, 원본은 `_core/components`, Bars · Flow는 `items` · `steps` 프롭 모양). `feedback-viz-followup` 스킬이 씁니다 |
| `onair/` | 유튜브 영상 녹화용 테마. `html.onair` 아래(`styles/onair.css`), 사이드바는 `_core/global-top.vue`를 `board` 프롭으로 씀(원고 보기의 프런트매터 글). 사이드바 색 · 모서리는 `onair.css`의 `--toc-*` 변수. 색은 `--oa-*` 토큰 두 벌(밝음 · 어두움)이고 흰 보드(`.oa-board`) 안은 늘 밝은 색, 영상 위(`.oa-video`) · `.oa-win.dark`는 늘 어두운 색. 레이아웃 cover · section(간지, `part` · `eyebrow`) · default · video. default는 쪽 프런트매터 `head` · `camera` · `board`가 없으면 카드 쪽, 있으면 보드 쪽(1000×500, 좌표는 보드 기준 px. 자리 · 배율은 `_core/components/parts/Board.vue`가 계산). 움직임은 Slidev 클릭 수(`$clicks`)로 하고 도우미는 `_core/step.ts`(`useStep`: 배열 값을 단계로 고르기 · `at`/`until`, `at()`: 확대한 본문에서 좌표 맞추기, `mark`: 제목의 `**초록**` `*주황*`). 쪽 프런트매터 `clicks`(테마 컴포넌트는 Slidev가 셀 수 없어 반드시 적음). 영상 키는 `clip`(`src`는 Slidev의 md 불러오기 키라 쓰면 쪽이 사라짐). 컴포넌트는 모두 `_core/components`(`setup/main.ts`가 `html.st-round`를 붙여 둥근 모양). 13종(Card · Stat · Bars · Clip · Host · Chip · Flow · Chat · Gantt · Cursor · Bot · Stamp · Win, 스타일은 `onair.css`의 `.oa-*`. Chip · Flow · Stat은 프롭 없이 쓰면 `Pill` · `NodeFlow` · `Metric` 모양)과 레이아웃이 쓰는 SeriesBar · StepHead, hossam과 같은 컴포넌트 18종(Callout · Prompt · Output · Steps · Timeline · Tile · Core · Grid · YoutubeCard · Punch · Strike · Versus · Quote · DoDont · Pick · Mascot · Glyph · AgentLoop, 스타일 `styles/hossam-parts.css`가 hossam 색 이름(`--py` …)을 `--oa-*` 토큰에 이음). 목차 제목은 `# 제목`이 없으면 `title` → `label` → `head` 첫 글. 원래 코드와 다른 점: 쪽 번호는 레이아웃이 그림, 넘침은 보드 안을 따로 잼. 매뉴얼 머리의 움직이는 모습은 `docs/img/onair-motion.mp4`. 예제 영상은 `docs/examples/public/clips/`(덱 옆 `public/`만 빌드에 복사됨) |
| `noel/` · `mitten/` | jussam 계열 공용 규칙(`_core/styles/jussam.css`, mitten은 `jussam-extra.css`도)을 쓰는 시즌 테마. 색 · 장식은 `styles/noel-skin.css` · `styles/mitten-skin.css`. |
| `seoga/` | 이야기 · 낭독 영상 테마(jussam 계열). `html.seoga` 아래. 색 토큰은 `styles/shared.css`(표지 · 간지는 밝은 테마에서도 어두운 색 묶음), 겉모습은 `styles/seoga.css`. `deck.ts`에서 `sidebar` · `pageNumber` · `talkBar` 기본값을 끔, `colorMode` 기본값을 dark로 바꿈. 표지 · 간지 그림은 `setup/main.ts`가 `_core/assets/book/`에서 import해 CSS 변수로 넘김. 작은 글이 쓰는 `--mono`는 Pretendard이고 코드 글꼴은 `--code`. 책 쪽 컴포넌트 Reading · Shelf · Night · Moves는 `_core/components`에 있고, 바탕 그림을 바꾸면 컴포넌트의 좌표와 `tools/book_art.py`의 `PAGE`도 고침. `Reading`의 `data-box` 이름과 클릭 0~5의 뜻, `Moves`의 움직임이 `loop`초마다 처음으로 돌아오는 규칙은 바깥 도구가 기대므로 바꾸지 않음 |
| `bookpals/` · `sticker/` · `bookcat/` · `tiles/` · `cutout/` · `ridge/` | 독서 테마(jussam 계열). `html.<테마>` 아래. 표지 프런트매터 `book` · `writer` · `published` · `reader`(없으면 `author`) · `readAt` · `rating` · `eyebrow`는 여섯 테마가 같으므로 하나를 고치면 여섯을 함께 고침. `deck.ts`에서 `colorMode` 기본값을 light로 바꿈. 레이아웃은 cover · section만 테마에 있음. 색 토큰은 `styles/shared.css`, 겉모습은 `styles/<테마>.css`. 내보내기가 그림자를 끄므로 테두리는 border · outline으로 그림 |
| `bookpals/` | 책 친구 세 권. 장면 목록과 좌표는 `art/scenes.ts`(쪽 프런트매터 `pal`의 이름), 그리는 것은 `art/Pal.vue`(한 권) · `Scene.vue`(장면) · `shapes.ts`. 본문 쪽의 색 띠와 친구와 흰 종이는 `slide-bottom.vue`가 레이아웃 아래에 깔고, 글은 투명한 레이아웃에 놓임. 색은 `[data-tone]`마다 `--tone` · `--tone-2` · `--tone-3`(쪽 프런트매터 `tone`, 없으면 간지 차례) |
| `sticker/` | 스티커 다이어리. 스티커는 `art/<이름>.svg` 한 장이고 `sticker.css` 맨 위의 `.art-<이름>` 한 줄이 이름을 `--art`에 이음. 스티커를 더하면 svg와 그 줄, 매뉴얼의 이름 표를 함께 고침. 표지 그림(`cover-*`)의 viewBox는 `470 30 430 480`, 나머지는 `0 0 200 200` |
| `bookcat/` | 책갈피 고양이. 표지 · 간지의 고양이는 `art/Cat.vue`(`pose`: sleep · stretch · hide), 인용 쪽 `peek.svg` · 마무리 쪽(`class: finish`) `sit.svg` · 제목 밑 꼬리 `tail.svg`는 `bookcat.css`가 배경으로 넣음. 인용 쪽의 글은 꼬리 선(y=470) 바로 위에 붙고 `--rows`가 글자 크기를 정하므로 그림을 바꾸면 그 비율도 고침 |
| `tiles/` | 도형 타일. 무늬는 `art/tiles.ts`가 씨앗 값(덱 헤더 `seed`)과 쪽 번호로 만들고(같은 값이면 늘 같은 무늬), `slide-bottom.vue`가 바탕색과 함께 레이아웃 아래에 깖. 타일 자리는 `PLACES`의 이름이고 쪽 프런트매터 `tiles`로 고름. `tiles.css`가 `.ground`의 자리 이름을 형제 선택자로 읽어 글의 여백을 정하므로 자리를 더하거나 옮기면 둘을 함께 고침. 색 차례 `--h0`~`--h4`는 `deck.ts`가 정함 |
| `cutout/` | 색종이 풍경. 장면 묶음은 `art/buckwheat.ts` · `stars.ts`이고 `art/scenes.ts`의 `packs`에 이름을 더함(덱 헤더 `scene`). 조각 함수는 `art/pieces.ts`, 좌표는 1280×720 px. 쪽 프런트매터 `art`의 이름마다 그림이 비워 두는 글 자리가 정해져 있고 그 자리는 `cutout.css` 「그림에 맞춘 글자리」에 있으므로, 새 묶음도 같은 자리를 비움 |
| `ridge/` | 노을 능선. 풍경은 `art/Scene.vue`가 씨앗 값(쪽 번호)으로 그리고 `slide-bottom.vue`의 `windows`가 자리마다 크기 · 산의 높이 · 달의 자리를 정함. 쪽 프런트매터 `view` · `time`의 풀이는 `art/view.ts`, 글의 자리는 `ridge.css` 「창마다 글의 자리」, 시간마다 다른 하늘색은 `styles/shared.css` 맨 아래. 창의 크기를 바꾸면 세 곳을 함께 고침. 덱 헤더 `sky: stars`는 `html.sky-stars` |
| `voyage/` | 항해 지도 강의 테마(jussam 계열). `html.voyage` 아래. 항로선은 모든 쪽에서 (0, 640)으로 들어와 (1280, 640)으로 나가야 하고, 이 높이를 바꾸면 `_core/sea.ts`의 `EDGE` · `SeaMap.vue`의 `.sea-stage` 기준점 · 본문 아래 여백을 함께 고침. 표지 · 간지 · 지도 쪽(`scene`) · 종이 쪽(`paper`)은 어두운 모드에서도 늘 밝은 색이고 `zoom: 1`로 묶음. 캐릭터가 선 지도 쪽은 그림판이 0.86배(`--sea-fit`). 표지 · 간지의 기본 장면은 `art/scenes.ts`, 일반 본문의 바탕은 `slide-bottom.vue`, 지도 그림의 색은 `styles/shared.css`의 `--sea-*`(다른 테마의 기본값은 `SeaMap.vue`). 쪽 md에서는 `_core`를 import할 수 없어 장면은 덱의 ts 파일에서 만듦 |
| `<사이트>/index.html` | 소개 페이지 https://hossam.kr/slidev-themes/ . 라이트, 한 페이지. 테마 고르기 표와 테마별 미리보기 썸네일 |
| `<사이트>/llms.txt` | AI용 사이트 요약(마크다운)과 문서 링크. 각 html `<head>`에는 JSON-LD 구조화 데이터와 `llms.txt` 링크가 있습니다. 페이지 주소는 hossam-main 루트의 `sitemap.xml`에 적습니다 |
| `<사이트>/<테마>.html` | 테마 매뉴얼(미리보기 · 설정 · 사이드바 · 글쓰기 · 레이아웃 · 컴포넌트). 맨 위 `#preview`에 쪽 모양 미리보기 격자(`.gallery`). 스타일은 `manual.css`(라이트, 왼쪽 사이드바에 문서 링크와 목차). 코드 블록은 Prism.js로 칠하고 색은 `code.css`(html 공통). 맨 위 「hossam.kr · 블로그」 메뉴의 모양은 hossam-main의 `apps/hossam-nav.css` |
| `<사이트>/lightbox.js` | 매뉴얼 미리보기 격자(`.gallery`)의 그림을 누르면 jpg로 이동하지 않고 그 자리에서 크게 띄움(← → 앞뒤, Esc · 바깥 누르기로 닫기). 스타일은 `manual.css` 끝. 매뉴얼 html마다 `</body>` 앞에서 불러오므로 새 매뉴얼을 만들 때도 넣습니다 |
| `<사이트>/img/` | 매뉴얼 · 소개 페이지 · 이 저장소 README의 화면 캡처 (960×540 jpg, `<테마>-<이름>.jpg`. hossam의 옛 캡처는 `lecture-*`). |
| `docs/examples/` | 예제 덱 `lecture-example.md`(hossam) · `mallang-example.md`(`_kit`을 `addons`로 함께 씀) · `lab-example.md` · `lab-teal-example.md` · `jussam-example.md` · `cupertino-example.md` · `editorial-example.md` · `onair-example.md` · `noel-example.md` · `mitten-example.md` · `seoga-example.md` · `bookpals-example.md` · `sticker-example.md` · `bookcat-example.md` · `tiles-example.md` · `cutout-example.md` · `ridge-example.md`(독후감)와 `<테마>-review-example.md`(도서리뷰) · `voyage/voyage-example.md`(`setup/main.ts`가 같은 폴더의 모든 덱에 적용되므로 따로 둠). 갤러리 덱의 지도 장면은 `art/gallery-scenes.ts`. 예제 그림은 `img/`(seoga의 책 그림은 `img/seoga/`), 예제 영상은 `public/clips/` |
| `docs/index.html` · `docs/404.html` | https://leekh4232.github.io/slidev-themes/ 로 온 사람을 https://hossam.kr/slidev-themes/ 의 같은 이름 쪽으로 보내는 안내 쪽. 이 저장소의 GitHub Pages(`main`의 `/docs`)가 띄웁니다 |
| `tools/capture.py` | 빌드한 예제 덱에서 미리보기 그림을 찍는 도구(사용법은 파일 머리 주석) |
| `<사이트>/components.html` · `tools/gallery.py` | 테마 탭으로 바꿔 보는 컴포넌트 갤러리(모든 탭에 같은 칸, 모양이 여럿인 이름은 모양마다 칸). 그림은 테마마다 갤러리 덱(`docs/examples/gallery-<테마>.md`, 도구가 만듦)을 빌드해 찍은 640×360 jpg(`<사이트>/img/gallery/`). 컴포넌트를 더하거나 사용 예를 바꾸면 `tools/gallery.py`의 `add()`를 고치고 decks → 빌드 → shots → page 순서로 다시 만듭니다(사용법은 파일 머리 주석). 저장 위치는 환경 변수 `SLIDEV_THEMES_SITE`로 바꿉니다. 스타일 `gallery.css`, 외부 자원 · 스크립트 없음 |
| `tools/book_art.py` | 책 쪽에 넣을 그림을 굽는 도구(사용법은 파일 머리 주석) |
| `README.md` | 배지, 테마 고르기 표, 쓰는 법, 예제 덱, 폴더 구조 |

## 테마를 고친 뒤에는 항상 아래 1~3을 이 순서로 합니다

### 1. 문서 갱신

- 레이아웃 · 컴포넌트 · 프롭 · 프런트매터가 바뀌면 그 테마의 매뉴얼(`<사이트>/<테마>.html`), 예제 덱, README를 맞춥니다. 화면이 달라졌으면 `tools/capture.py`로 `<사이트>/img/`의 캡처를 다시 찍고, 매뉴얼의 미리보기 격자도 맞춥니다. 새 테마를 더하면 매뉴얼(미리보기 포함) · 예제 덱 · 소개 페이지 카드 · 모든 매뉴얼의 사이드바 문서 링크를 함께 만듭니다.
- 매뉴얼 페이지의 목차(`<nav class="toc">`)는 그 페이지의 `<h2 id>` 목록과 같아야 합니다.
- **제거된 기능은 "제거됨"이라고 쓰지 않고 아예 언급하지 않습니다.**
- 기능 · 명령 · 메뉴 · 요구 버전이 바뀌면 `<사이트>/llms.txt`의 요약과 html `<head>`의 JSON-LD(`description` · `softwareRequirements`)도 맞춥니다. 페이지를 더하거나 빼면 hossam-main 루트의 `sitemap.xml`도 고칩니다.
- 소개 페이지는 테마가 무엇인지만 짧게 씁니다. 자세한 내용은 매뉴얼에 둡니다.

### 2. 테스트

push 전에 반드시 확인합니다. 예제 덱은 프런트매터에 `theme: ../../hossam`처럼 이 저장소의 테마 폴더를 경로로 적어 두었으므로, 빌드하면 고친 테마가 그대로 쓰입니다. `--theme` 플래그는 쓰지 않습니다(프런트매터의 테마가 우선해 플래그가 무시됩니다). 고친 테마의 예제 덱을 빌드하고, 공통 기능을 고쳤으면 모든 예제 덱을 빌드합니다.

```sh
for f in lecture mallang lab lab-teal jussam cupertino editorial onair noel mitten seoga bookpals bookpals-review sticker sticker-review bookcat bookcat-review tiles tiles-review cutout cutout-review ridge ridge-review voyage/voyage; do
  npx -y -p @slidev/cli -p @slidev/theme-default slidev build docs/examples/$f-example.md --out /tmp/$f-dist
done
python3 tools/capture.py /tmp/lab-dist /tmp/lab-check "1:cover,2:section"   # 넘친 쪽은 ⚠ 내용 넘침 으로 알려 줌
```

- 빌드 결과 폴더를 루트로 띄워(`python3 -m http.server`) 바뀐 슬라이드를 눈으로 확인합니다. 하위 경로로 열면 자원 경로가 깨져 빈 화면이 나옵니다.
- 또는 VS Code에서 예제 덱을 우클릭 → **Open with Slidev**로 엽니다.

### 3. push

```sh
git add -A && git commit -m "<type>: <요약>" && git push origin main
```

- 커밋 메시지는 영어 Conventional Commits 형식(`feat:` · `fix:` · `docs:`)을 씁니다.
- `<사이트>/`를 고쳤으면 이어서 hossam-main에서도 커밋하고 push합니다. 다른 작업의 변경이 섞이지 않게 `slidev-themes/`와 `sitemap.xml`만 골라 커밋하고, 커밋 메시지는 그 저장소의 관례(한글)를 따릅니다. 그 폴더에 다른 작업의 변경이 남아 있으면 임시 워크트리에서 고칩니다.
- 테스트에 실패하면 push하지 않습니다.
