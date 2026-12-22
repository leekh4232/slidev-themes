# _core

여러 테마가 함께 쓰는 원본 폴더. 테마가 아니므로 덱의 `theme:`으로 가리키지 않음

## 불러 쓰는 법

- 테마 파일이 상대 경로로 import함(`../_core/global-top.vue`, `../../_core/styles/layouts.css`)
- Slidev 설정은 덱 머리말에 `addons:`를 적지 않아도 됨. 테마 폴더 안의 import만으로 개발 서버 · 빌드 · PNG 내보내기에서 불러옴(2026-12-21 시험)
- 테마 폴더만 따로 옮기면 열리지 않음. 테마 폴더와 `_core/`를 같은 부모 폴더에 둠

## 파일

| 파일 | 쓰는 테마 | 테마 쪽 파일 |
|:--|:--|:--|
| `global-top.vue` | 모든 테마 | `<테마>/global-top.vue`(감싸는 파일) |
| `deck.ts` | 위와 같음 | `<테마>/deck.ts`(`useDeckBase()` + 테마 옵션) |
| `manuscript.ts` | 위와 같음 | 없음(`global-top.vue`가 부름) |
| `styles/tokens.css` | 모든 테마 | `<테마>/styles/index.ts`의 맨 앞 import. 테마가 정하지 않은 토큰의 기본값(아래 「토큰」) |
| `styles/layouts.css` | hossam · jussam · noel · mitten · editorial | `<테마>/styles/index.ts`의 import |
| `styles/jussam.css` | jussam · noel · mitten | `<테마>/styles/index.ts`의 import. 뒤에 테마의 `shared.css`(색 토큰)와 skin css가 옴 |
| `styles/jussam-extra.css` | jussam · mitten | `styles/talk.css` 바로 뒤에 import. noel에 없던 규칙(표지 머리말 크기 · vivid 모양) |
| `styles/talk.css` | 모든 테마 | jussam 계열 컴포넌트(Panel · Hero · Agenda · 차트 …)의 스타일. jussam 계열은 `jussam.css` 바로 뒤, 그 밖은 테마 CSS 뒤에 import |
| `styles/editorial-parts.css` | 모든 테마 | editorial 컴포넌트(`ed-*`)의 스타일 |
| `styles/onair-parts.css` · `styles/concept.css` · `styles/mascot.css` | onair 밖의 모든 테마 | hossam에 있던 onair 계열 컴포넌트(`oa-*`) · 개념 컴포넌트(Glyph · AgentLoop …) · 마스코트 스타일. onair는 `onair.css` · `hossam-parts.css`가 같은 일을 함 |
| `styles/enter.css` | 모든 테마 | `<테마>/styles/index.ts`의 맨 끝 import. 등장 효과 `.in` · `.d1`~`.d5` |
| `setup/unocss.ts` | hossam · lab · jussam · noel · mitten · editorial | `<테마>/setup/unocss.ts`(다시 내보내기) |
| `setup/shiki.ts` | 위와 같음 | `<테마>/setup/shiki.ts`(다시 내보내기). 코드 색(고대비 테마), 프롬프트 안 `python` 색칠 |
| `components/*.vue` | 모든 테마 | `<테마>/components/<이름>.ts`(다시 내보내기 한 줄). 모든 테마가 같은 73종을 가짐 |
| `layouts/jussam-cover.vue` · `jussam-default.vue` · `jussam-section.vue` | jussam · noel · mitten | `<테마>/layouts/cover.ts` · `default.ts` · `section.ts`(다시 내보내기 한 줄) |
| `layouts/cards.vue` · `infographic.vue` · `magazine.vue` · `default.vue` | cards · infographic · magazine: hossam · jussam · noel · mitten / cards · default: lab / default: hossam | `<테마>/layouts/<이름>.ts`(다시 내보내기 한 줄). setup에서 `useThemeDeck()`으로 테마의 덱 옵션을 부름 |
| `step.ts` · `accent.ts` · `camera.ts` · `look.ts` | 위 컴포넌트, onair 레이아웃, 모든 테마의 `setup/main.ts`(`themeSetup`) | 없음(`../_core/step`처럼 직접 import) |

## 쪽 머리말

- 모든 테마의 `cover` · `default`가 쪽 프런트매터 `series` · `part` · `label` · `badge`(상단 바, `SeriesBar`)와 `head`(단계별 제목, `StepHead`)를 읽음. `section`은 상단 바만 읽음
- 하나도 적지 않으면 아무것도 그리지 않음. jussam 계열은 `part`가 파트 색이라 `part`만으로는 바를 그리지 않음
- `head`의 크기 · 정렬은 테마의 `h1`을 따름. onair의 `default`만 `head`가 있으면 보드 쪽이 됨
- 새 레이아웃에서는 `<SeriesBar />`를 `.slidev-layout`의 첫 자식으로 둠(`:has(> .oa-bar)`가 위 여백을 넓힘)
- `head`는 목차 제목과 원고 보기에도 쓰임. `# 제목`이 없는 쪽의 목차 제목은 `label` → `head` 첫 글 순서

## 토큰

- `styles/tokens.css`가 모든 컴포넌트가 읽는 토큰 이름과 기본값을 한곳에 둠. 선택자가 `:where(html)`이라 특이도가 0이고, 테마가 같은 이름을 정하면 늘 테마 값이 이김
- 스킨 손잡이 `--skin-*`: `radius` · `radius-sm` · `radius-lg`(모서리, sm · lg 기본은 `radius`), `shadow` · `shadow-lo`(그림자), `font`(본문 글꼴), `accent-1` · `accent-2`(강조 두 색, 그라디언트 양 끝), `chart-1` · `chart-2` · `chart-mute`(차트 색). 기본값은 hossam 모양(직각 · 그림자 없음 · `--py`)
- 공통 색 이름은 hossam 이름(`--py` · `--ai` · `--ok` · `--yellow` · `--warn` · `--danger` · `--vi`와 `-soft` · `-inv`, `--bg` · `--surface` · `--surface-2` · `--card` · `--line` · `--text` · `--heading` · `--muted` · `--pastel-1..6` · `--code-bg` · `--mono` …). `tokens.css`에는 정하지 않은 테마가 있는 이름의 기본값만 둠(hossam의 밝은 · 어두운 색)
- 계열 이름은 스킨 손잡이와 공통 색에 이어 둠: jussam 계열 `--radius` · `--sh-lo` · `--sans` · `--g1` · `--g2` · `--c1` · `--c2` · `--c-mute` · `--card-2` · `--fg-3` · `--fg-4` · `--track`, lab `--r` · `--r-sm` · `--r-lg`, onair `--r-box` · `--oa-*`, editorial `--blue` · `--blue-2` · `--blue-3` · `--blue-soft` · `--gold` · `--silver` · `--ink` · `--paper` · `--on-blue`
- 테마는 자기 계열 이름을 직접 정하고, 기본값과 다른 `--skin-*`만 그 이름에 이음(jussam 계열은 `styles/jussam.css`, lab은 `shared.css`, onair · editorial은 테마 css). 그러면 다른 계열 컴포넌트도 그 테마의 모서리 · 그림자 · 강조색으로 그려짐
- **주의:** `--skin-*`를 계열 이름에 이을 때는 그 계열 이름을 테마가 직접 정해야 함. 안 정하면 `tokens.css`의 반대 방향 잇기와 맞물려 순환 참조가 되어 두 변수가 모두 무효가 됨
- 변수 안의 `var()`는 `<html>`에서 한 번 풀림. onair처럼 흰 보드 · 영상 위에서 색을 다시 정하는 자리는 그 자리에서 계열 이름도 다시 정해야 함

## global-top 프롭

| 프롭 | 기본 | 뜻 |
|:--|:--|:--|
| `deck` | 필수 | 테마의 `useDeckOptions` |
| `page-number` | 켬 | 오른쪽 아래 쪽 번호 |
| `tables` | 켬 | 표 첫 열이 길면 `table.first-long`을 붙임 |
| `talk-bar` | 끔 | 맨 아래 2px 진행 막대(`--g1` · `--g2` 그라디언트, 바탕 `--track`) |
| `text-icons` | 끔 | 버튼에 이모지 대신 글자 |
| `board` | 끔 | onair 보드 쪽: 보드 안 넘침 따로 잼, `html.has-toc`, 원고 보기에 쪽 프런트매터 `label` · `title` · `note` 글 |

## 사이드바 CSS 변수

- 정하지 않으면 hossam 값을 씀(괄호 안은 그 대체값)
- `--toc-panel`(`--surface`) · `--toc-btn`(`--card-bg`) · `--toc-ink`(`--text`) · `--toc-mute`(`--muted`) · `--toc-line`(`--line`)
- `--toc-accent`(`--py`) · `--toc-warn`(`--ai`) · `--toc-current`(`--py-soft`) · `--toc-danger`(`--danger`)
- `--toc-hover` · `--toc-caret-hover` · `--toc-resizer`: 목록 · 접기 단추 · 폭 손잡이의 마우스 올림 색
- `--toc-r`: 단추 · 목록 모서리(기본 0) · `--toc-hint-bg` · `--toc-hint-fg` · `--toc-hint-r` · `--toc-hint-btn-line`: 스마트폰 세로 안내
- 예: onair는 `styles/onair.css`의 `html.onair`에서 `--oa-*` 토큰으로 정함

## deck.ts

- `useDeckBase()`: `sidebar` · `exportDark` · `colorMode` · `fontScale` · `manuscript`와 덱 헤더 전체(`fm`)를 돌려줌
- `<html>`의 테마 클래스 · `st-base` · 모양 클래스는 테마의 `setup/main.ts`가 `themeSetup('<클래스>', '<모양>', useDeckOptions)`로 앱이 뜰 때 붙임. `styles/layouts.css`가 `html.st-base` 아래에 걸림
- 모양 클래스: onair `st-round`, jussam · noel · mitten `st-jussam`(`styles/jussam.css`도 이 클래스 아래에 걸림), lab `st-tint`

## 컴포넌트

- Slidev는 테마 `components/` 폴더만 찾으므로, 테마마다 `<이름>.ts`에 `export { default } from '../../_core/components/<이름>.vue'` 한 줄을 둠
- 테마가 기본값만 바꿔 쓸 때는 감싸는 `.vue`를 둠. 예: `hossam/components/Host.vue`가 `figure="bunny"`(토끼)를 줌
- 컴포넌트 안에서 다른 컴포넌트를 쓸 때는 `./Pill.vue`처럼 직접 import함. 이름만 적으면 그 테마에서 같은 이름의 다른 컴포넌트가 잡힘

### 이름 하나, 모양 여럿

- `Card` · `Bars` · `Flow` · `Stat` · `Chip`은 받은 프롭으로 그릴 컴포넌트를 고름(`look.ts`의 `usePick`). 고른 컴포넌트에 프롭 · 슬롯을 그대로 넘기므로 그려지는 마크업은 고른 컴포넌트와 같음
- 고르는 데 쓰는 구현은 `components/parts/`에 둠. 테마는 다시 내보내지 않음

| 이름 | 프롭 → 그리는 것 | 프롭만으로 못 가를 때 |
|:--|:--|:--|
| `Card` | `k` · `t` · `acc` · `sm` · `lg` · `dim` → `Panel` / `num` · `label` · `title` · `kind` · `glow` → `parts/CardOnair` | jussam 계열은 `Panel`, 그 밖은 `CardOnair` |
| `Bars` | `labels` · `groups` → `ColBars` / `items` → `parts/BarsEditorial` / `rows` → `parts/BarsOnair` | `BarsOnair` |
| `Flow` | `nodes` → `NodeFlow` / `steps` → `parts/FlowEditorial` / 슬롯 `<li>` → `Steps type="flow"` | `Steps type="flow"` |
| `Stat` | `value` · `n` · `unit` · `label` · `fill` → `parts/StatBase` / `v` · `top` · `sub` → `Metric` | onair는 `Metric`, 그 밖은 `StatBase` |
| `Chip` | `kind`=soft · outline · dashed · fill, `color` → `parts/ChipBase` / `kind`=grn · amb · blu · red · gray, `dot` → `Pill` | onair는 `Pill`, 그 밖은 `ChipBase` |

- 프롭만으로 못 가를 때 쓰는 테마 모양은 테마의 `setup/main.ts`가 `app.provide(LOOK_KEY, …)`로 줌(lab `st-tint`, jussam · noel · mitten `st-jussam`, onair `st-round`)
- 예전 이름 `OnairChip` · `OnairFlow` · `OnairStat`(hossam)은 `Pill` · `NodeFlow` · `Metric`을 바로 가리킴
- `Timeline`(Steps 별칭, `events`를 주면 날짜 축)도 같은 방식으로 한 컴포넌트 안에서 두 모양을 그림

### 모양

- 기본은 직각(hossam). 테마 `setup/main.ts`가 `themeSetup('<클래스>', 'st-round', …)`로 부르면 `<html>`에 `st-round`가 붙고 Callout · Tile · Steps가 둥근 모서리와 안쪽 그림자 막대로 그림
- `--r-box`: `st-round`일 때 상자 모서리(Callout · Tile · Steps flow · YoutubeCard)
- `st-jussam`: Callout · Tile · Stat · YoutubeCard의 모서리는 `styles/jussam.css`가 주고, Stat은 컴포넌트 안 `:where(html.st-jussam)` 규칙으로 그림자 · 고정폭 숫자를 씀
- `st-tint`(lab): Callout · Chip · Core · Grid · Steps · Tile이 옅은 색 면 모양. 컴포넌트의 scoped 규칙은 `:where(html:not(.st-tint))`로 이 모양에서 빠지고, lab 규칙은 맨 아래 scoped 아닌 `<style>`의 `html.st-tint` 아래에 있음. 우선순위는 옮기기 전과 같음
- 마크업 · 기본값까지 다른 곳(Callout 머리말 · 아이콘 칸, Grid 기본 간격 · 제목 클래스, Tile 색 변수)은 `look.ts`의 `useTint()`로 가름. 값은 `lab/setup/main.ts`가 `app.provide(LOOK_KEY, 'st-tint')`로 줌.
- 스타일이 테마 CSS에 있는 컴포넌트(Card · Metric · Bars · Pill · NodeFlow · Clip · Host · Chat · Gantt · Win · Stamp · Cursor · Bot)는 바깥 클래스가 `oa-`로 시작함(`.oa-card` …). 테마 CSS가 그 이름으로 모양을 정함
