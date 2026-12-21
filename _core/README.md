# _core

여러 테마가 함께 쓰는 원본 폴더. 테마가 아니므로 덱의 `theme:`으로 가리키지 않음

## 불러 쓰는 법

- 테마 파일이 상대 경로로 import함(`../_core/global-top.vue`, `../../_core/styles/layouts.css`)
- Slidev 설정은 덱 머리말에 `addons:`를 적지 않아도 됨. 테마 폴더 안의 import만으로 개발 서버 · 빌드 · PNG 내보내기에서 불러옴(2026-12-21 시험)
- 테마 폴더만 따로 옮기면 열리지 않음. 테마 폴더와 `_core/`를 같은 부모 폴더에 둠

## 파일

| 파일 | 쓰는 테마 | 테마 쪽 파일 |
|:--|:--|:--|
| `global-top.vue` | hossam · lab · jussam · noel · mitten · editorial · onair | `<테마>/global-top.vue`(감싸는 파일) |
| `deck.ts` | 위와 같음 | `<테마>/deck.ts`(`useDeckBase(<클래스>)` + 테마 옵션) |
| `manuscript.ts` | 위와 같음 | 없음(`global-top.vue`가 부름) |
| `styles/tokens.css` | 모든 테마 | `<테마>/styles/index.ts`의 맨 앞 import. 테마가 정하지 않은 토큰의 기본값(아래 「토큰」) |
| `styles/layouts.css` | hossam · jussam · noel · mitten · editorial | `<테마>/styles/index.ts`의 import |
| `styles/jussam.css` | jussam · noel · mitten | `<테마>/styles/index.ts`의 import. 뒤에 테마의 `shared.css`(색 토큰)와 skin css가 옴 |
| `styles/jussam-extra.css` | jussam · mitten | `styles/jussam.css` 바로 뒤에 import. noel에 없던 규칙(표지 머리말 크기 · Figure · Roadmap · NodeMap · Eras · vivid · Grid 칸 안 Card 아래 여백) |
| `setup/unocss.ts` | hossam · lab · jussam · noel · mitten · editorial | `<테마>/setup/unocss.ts`(다시 내보내기) |
| `setup/shiki.ts` | 위와 같음 | `<테마>/setup/shiki.ts`(다시 내보내기). 코드 색(고대비 테마), 프롬프트 안 `python` 색칠 |
| `components/*.vue` | hossam · onair · jussam · noel · mitten · lab | `<테마>/components/<이름>.ts`(다시 내보내기 한 줄) |
| `step.ts` · `accent.ts` · `camera.ts` · `look.ts` | 위 컴포넌트, onair 레이아웃, lab `setup/main.ts` | 없음(`../_core/step`처럼 직접 import) |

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
| `board` | 끔 | onair 보드 쪽: 목차 제목을 `label` · `head`에서도 찾음, 보드 안 넘침 따로 잼, `html.has-toc`, 원고 보기에 쪽 프런트매터 글 |

## 사이드바 CSS 변수

- 정하지 않으면 hossam 값을 씀(괄호 안은 그 대체값)
- `--toc-panel`(`--surface`) · `--toc-btn`(`--card-bg`) · `--toc-ink`(`--text`) · `--toc-mute`(`--muted`) · `--toc-line`(`--line`)
- `--toc-accent`(`--py`) · `--toc-warn`(`--ai`) · `--toc-current`(`--py-soft`) · `--toc-danger`(`--danger`)
- `--toc-hover` · `--toc-caret-hover` · `--toc-resizer`: 목록 · 접기 단추 · 폭 손잡이의 마우스 올림 색
- `--toc-r`: 단추 · 목록 모서리(기본 0) · `--toc-hint-bg` · `--toc-hint-fg` · `--toc-hint-r` · `--toc-hint-btn-line`: 스마트폰 세로 안내
- 예: onair는 `styles/onair.css`의 `html.onair`에서 `--oa-*` 토큰으로 정함

## deck.ts

- `useDeckBase(themeClass, ...looks)`: `sidebar` · `exportDark` · `colorMode` · `fontScale` · `manuscript`와 덱 헤더 전체(`fm`)를 돌려줌
- `<html>`에 `themeClass` · `st-base`와 모양 클래스(`looks`)를 붙임. `styles/layouts.css`가 `html.st-base` 아래에 걸림
- 모양 클래스: onair `st-round`, jussam · noel · mitten `st-jussam`(`styles/jussam.css`도 이 클래스 아래에 걸림), lab `st-tint`

## 컴포넌트

- Slidev는 테마 `components/` 폴더만 찾으므로, 테마마다 `<이름>.ts`에 `export { default } from '../../_core/components/<이름>.vue'` 한 줄을 둠
- 테마가 기본값만 바꿔 쓸 때는 감싸는 `.vue`를 둠. 예: `hossam/components/Host.vue`가 `figure="bunny"`(토끼)를 줌
- 테마마다 가진 컴포넌트가 다름. noel에는 Eras · Figure · NodeMap · Roadmap이 없음
- 컴포넌트 안에서 다른 컴포넌트를 쓸 때는 `./Pill.vue`처럼 직접 import함. 이름만 적으면 그 테마에서 같은 이름의 다른 컴포넌트가 잡힘

### 이름 나누기

| 공용 이름 | onair 이름 | hossam 이름 | 뜻 |
|:--|:--|:--|:--|
| `Pill` | `Chip` | `OnairChip` | `kind`=grn · amb · blu · red, `dot` 작은 딱지 |
| `NodeFlow` | `Flow` | `OnairFlow` | `nodes` · `edges` 좌표 흐름도 |
| `Metric` | `Stat` | `OnairStat` | `top` · `v` · `sub` 큰 숫자 칸 |

| 공용 이름 | jussam 계열 이름 | 뜻 |
|:--|:--|:--|
| `Panel` | `Card` | `k` · `t` · `acc` 머리말 카드 |
| `ColBars` | `Bars` | `labels` · `groups` 세로 막대 |

- `Chip`(soft · outline) · `Stat`(value · unit, jussam 계열은 `n` 큰 숫자 카드도) · `Flow`(Steps 별칭) · `Timeline`(Steps 별칭, jussam 계열은 `events` 날짜 축도)은 hossam · jussam 계열 · lab이 함께 씀
- `Stat`의 `n` 모양과 `Timeline`의 `events` 모양은 스타일이 `styles/jussam.css`에 있어 jussam 계열에서만 그려짐

### 모양

- 기본은 직각(hossam). 테마 `deck.ts`가 `useDeckBase('<클래스>', 'st-round')`로 부르면 `<html>`에 `st-round`가 붙고 Callout · Tile · Steps가 둥근 모서리와 안쪽 그림자 막대로 그림
- `--r-box`: `st-round`일 때 상자 모서리(Callout · Tile · Steps flow · YoutubeCard)
- `st-jussam`: Callout · Tile · Stat · YoutubeCard의 모서리는 `styles/jussam.css`가 주고, Stat은 컴포넌트 안 `:where(html.st-jussam)` 규칙으로 그림자 · 고정폭 숫자를 씀
- `st-tint`(lab): Callout · Chip · Core · Grid · Steps · Tile이 옅은 색 면 모양. 컴포넌트의 scoped 규칙은 `:where(html:not(.st-tint))`로 이 모양에서 빠지고, lab 규칙은 맨 아래 scoped 아닌 `<style>`의 `html.st-tint` 아래에 있음. 우선순위는 옮기기 전과 같음
- 마크업 · 기본값까지 다른 곳(Callout 머리말 · 아이콘 칸, Grid 기본 간격 · 제목 클래스, Tile 색 변수)은 `look.ts`의 `useTint()`로 가름. 값은 `lab/setup/main.ts`가 `app.provide(LOOK_KEY, 'st-tint')`로 줌. Slidev는 GlobalTop을 쪽보다 늦게 붙여 `<html>` 클래스만으로는 첫 화면에서 가를 수 없음
- 스타일이 테마 CSS에 있는 컴포넌트(Card · Metric · Bars · Pill · NodeFlow · Clip · Host · Chat · Gantt · Win · Stamp · Cursor · Bot)는 바깥 클래스가 `oa-`로 시작함(`.oa-card` …). 테마 CSS가 그 이름으로 모양을 정함
