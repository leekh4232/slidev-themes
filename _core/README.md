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
| `styles/layouts.css` | hossam · jussam · noel · mitten · editorial | `<테마>/styles/index.ts`의 import |
| `setup/unocss.ts` | hossam · lab · jussam · noel · mitten · editorial | `<테마>/setup/unocss.ts`(다시 내보내기) |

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

- `useDeckBase(themeClass)`: `sidebar` · `exportDark` · `colorMode` · `fontScale` · `manuscript`와 덱 헤더 전체(`fm`)를 돌려줌
- `<html>`에 `themeClass`와 `st-base`를 붙임. `styles/layouts.css`가 `html.st-base` 아래에 걸림
