# Slidev Themes 작업 지침

Slidev 테마 아홉 가지를 담은 저장소입니다: `hossam`(코딩 강의용, 직각 상자) · `lab`(LAB 실습용, hossam 사이드바 + 옅은 색 면 · 문제 상자, `palette: teal`) · `jussam`(특강·발표용, 검정 바탕 메시 그라디언트 · 둥근 카드 · 차트 컴포넌트) · `editorial`(보고서 발표용 편집 디자인 · 인포그래픽 컴포넌트) · `news`(뉴스 영상풍 발표용, 이름표 · 자막) · `onair`(유튜브 영상 녹화용, 시리즈 바 · 카드 · 진행자 + 클릭 단계로 움직이는 흰 보드 · 커서 · 흐름도 · 픽셀 로봇) · `noel` · `mitten`(jussam 바탕의 시즌 테마) · `explainer`(개념 설명 영상풍, 1920×1080 점 격자 바탕 · 용어 딱지 · 클래스로 놓는 카드와 앱 창). `news` · `explainer`를 뺀 일곱 테마는 덱 헤더의 `sidebar: true | false`로 목차 사이드바를 켜고 끕니다. 사용자는 이 저장소를 받아 덱 프런트매터에 테마 폴더 경로(`theme: ./slidev-themes/hossam` 등)를 적어 씁니다.

VS Code 확장 **Open with Slidev**(`/Users/leekh/open-with-slidev`)는 테마를 내려받지 않고, 경로로 적힌 테마를 그대로 Slidev에 넘깁니다. `main`에 push한 내용은 사용자가 `git pull`할 때 반영됩니다.

**테마끼리는 서로 참조하지 않고, 공통 부분은 `_core/`에서 함께 씁니다.** 한 테마 폴더의 파일을 다른 테마 폴더에서 import하거나 경로로 참조하지 않습니다. 여러 테마가 같이 쓰는 코드는 저장소 루트의 `_core/`에 한 벌만 두고, 각 테마는 상대 경로(`../_core/…`, `../../_core/…`)로 불러 씁니다. 테마마다 다른 점은 프롭과 CSS 변수로 넘깁니다(자세한 것은 `_core/README.md`). `_core/`를 고치면 그 파일을 쓰는 모든 테마의 예제 덱을 빌드해 확인합니다. 테마 폴더만 따로 꺼내면 `_core/`가 없어 열리지 않으므로, 덱을 보관할 때는 테마 폴더와 `_core/`를 같은 부모 폴더에 함께 둡니다.

테마는 `@slidev/types` · `@slidev/theme-default` 같은 패키지를 import하지 않습니다. 테마 폴더를 경로로 열 때 그 패키지를 찾지 못해 실행이 멈추거나 스타일이 통째로 빠지기 때문입니다. 필요한 스타일은 저장소 안에 복사해 둡니다(`_core/styles/layouts.css`).

**테마를 고치면 그 테마를 설명하는 html도 반드시 함께 고칩니다.** 테마 폴더(`<테마>/`)의 파일을 하나라도 바꿨으면 같은 커밋에서 매뉴얼 `docs/<테마>.html`을 맞추고, 화면이 달라졌으면 `docs/img/`의 캡처도 다시 찍습니다. 소개 페이지 `docs/index.html`에 실린 내용이 달라졌으면 그것도 고칩니다. 겉으로 드러나는 변화가 없어 고칠 문장이 없을 때도 매뉴얼을 열어 확인한 뒤에 넘어갑니다. html을 맞추지 않은 테마 변경은 push하지 않습니다. 자세한 순서는 아래 「1. 문서 갱신」에 있습니다.

응답과 문서는 한글로 씁니다. 코드, 커밋 메시지는 원래 언어를 유지합니다.

## 폴더

| 경로 | 내용 |
|:--|:--|
| `_core/` | 여러 테마가 함께 쓰는 원본. `global-top.vue`(목차 사이드바 · 원고 보기 · 넘침 표시 · 쪽 번호 · 진행 막대, 테마는 `<테마>/global-top.vue`에서 프롭으로 켜고 끔) · `deck.ts`(`useDeckBase`: 덱 헤더 공통 옵션, `<html>`에 테마 클래스와 `st-base`) · `manuscript.ts`(원고 보기) · `styles/layouts.css`(`html.st-base` 아래) · `styles/jussam.css` · `jussam-extra.css`(jussam 계열 공용 규칙, `html.st-jussam` 아래. noel은 앞 파일만) · `setup/unocss.ts` · `setup/shiki.ts`(코드 색) · `components/`(hossam · onair · jussam 계열 · lab이 함께 쓰는 컴포넌트 59종, 테마 `components/`에는 `<이름>.ts` 다시 내보내기만 둠. 모양 차이는 `useDeckBase`가 붙이는 모양 클래스로 가름: `html.st-round`(onair, 둥근 모서리 · 토큰 `--r-box`), `html.st-jussam`(jussam 계열), `html.st-tint`(lab, 옅은 색 면. 마크업 차이는 `lab/setup/main.ts`가 주고 `_core/look.ts`의 `useTint()`가 읽음). 컴포넌트 스타일이 테마 CSS에 있는 것은 `oa-` 클래스(`.oa-card` …)) · `step.ts` · `accent.ts` · `camera.ts` · `look.ts`(컴포넌트 도우미). 테마가 아니라서 `theme:`으로 가리키지 않음. 구조와 CSS 변수는 `_core/README.md` |
| `hossam/` | 테마 본체 (layouts · components · styles · deck.ts · global-top.vue · package.json). 컴포넌트는 Host(토끼 기본으로 감싼 것)만 테마에 있고 나머지는 `_core/components`. onair에서 온 Chip · Flow · Stat은 `Pill` · `NodeFlow` · `Metric`(예전 이름 `OnairChip` · `OnairFlow` · `OnairStat`도 별칭). CSS는 `styles/lecture.css`(`html.lecture` 아래, `:where()`로 감싸 우선순위를 올리지 않음) · 공통 토큰 `styles/shared.css` |
| `lab/` | hossam 사이드바(`global-top.vue`)에 별도 디자인의 스타일. `html.lecture` 아래. 컴포넌트는 고유한 `Problem`(문제 상자)만 테마에 있고, Callout · Chip · Core · Grid · Steps · Tile …은 `_core/components`의 옅은 색 면 모양(`html.st-tint`), 덱 헤더 `palette: teal` → `deck.ts`가 `html.palette-teal`을 붙이고 `styles/shared.css` 끝의 토큰이 색을 바꿈. 출처: ai-learning-activity 13번 테마(파랑) + 14번 stat14 테마(청록). 두 테마의 원본은 2026-11-27에 그 저장소에서 지웠고 이 폴더가 원본임 |
| `jussam/` | 테마 본체 (구조는 hossam과 같음). CSS는 공용 규칙 `_core/styles/jussam.css` · `jussam-extra.css`(`html.st-jussam` 아래, `:where()`)와 색 토큰 `styles/shared.css`(`html.jussam`). 컴포넌트는 모두 `_core/components`. 발표 컴포넌트(Card · Hero · Agenda · 차트 …)가 더 있고(Card · Bars는 공용 이름 `Panel` · `ColBars`의 별칭), `Stat`(n/value) · `Timeline`(events/li)은 프롭에 따라 두 모양을 그립니다 |
| `editorial/` | 보고서 발표 테마. `html.editorial` 아래. 레이아웃 blocks, 인포그래픽 컴포넌트 15종(차트는 등장 애니메이션). `feedback-viz-followup` 스킬이 씁니다 |
| `news/` | 뉴스 영상풍 발표 테마. `.slidev-layout.news` 아래(`styles/news.css`). 쪽 프런트매터 `label`(이름표) · `caption`(자막), 컴포넌트 Num · Box · Bars · Dots. 사이드바 · 원고 보기 · 넘침 표시 · 어두운 바탕이 없어 공통 기능을 고칠 때 대상이 아님. `news/sample/`은 개인 보관용 덱이라 `.gitignore`로 뺌 |
| `onair/` | 유튜브 영상 녹화용 테마. `html.onair` 아래(`styles/onair.css`), 사이드바는 `_core/global-top.vue`를 `board` 프롭으로 씀(목차 제목 `label` · `head`, 보드 넘침 판정, 원고 보기의 프런트매터 글). 사이드바 색 · 모서리는 `onair.css`의 `--toc-*` 변수. 색은 `--oa-*` 토큰 두 벌(밝음 · 어두움)이고 흰 보드(`.oa-board`) 안은 늘 밝은 색, 영상 위(`.oa-video`) · `.oa-win.dark`는 늘 어두운 색. 레이아웃 cover · default · video. default는 쪽 프런트매터 `head` · `camera` · `board`가 없으면 카드 쪽, 있으면 보드 쪽(1000×500, 좌표는 보드 기준 px. 자리 · 배율은 `layouts/default.vue`가 계산). 움직임은 Slidev 클릭 수(`$clicks`)로 하고 도우미는 `_core/step.ts`(`useStep`: 배열 값을 단계로 고르기 · `at`/`until`, `at()`: 확대한 본문에서 좌표 맞추기, `mark`: 제목의 `**초록**` `*주황*`). 쪽 프런트매터 `clicks`(테마 컴포넌트는 Slidev가 셀 수 없어 반드시 적음). 영상 키는 `clip`(`src`는 Slidev의 md 불러오기 키라 쓰면 쪽이 사라짐). 컴포넌트는 모두 `_core/components`(`deck.ts`가 `html.st-round`를 붙여 둥근 모양). 13종(Card · Stat · Bars · Clip · Host · Chip · Flow · Chat · Gantt · Cursor · Bot · Stamp · Win, 스타일은 `onair.css`의 `.oa-*`. Chip · Flow · Stat은 `Pill` · `NodeFlow` · `Metric`의 별칭)과 레이아웃이 쓰는 SeriesBar · StepHead, hossam과 같은 컴포넌트 18종(Callout · Prompt · Output · Steps · Timeline · Tile · Core · Grid · YoutubeCard · Punch · Strike · Versus · Quote · DoDont · Pick · Mascot · Glyph · AgentLoop, 스타일 `styles/hossam-parts.css`가 hossam 색 이름(`--py` …)을 `--oa-*` 토큰에 이음). 목차 제목은 `# 제목`이 없으면 `title` → `label` → `head` 첫 글. 원래 코드와 다른 점: 쪽 번호는 레이아웃이 그림, 넘침은 보드 안을 따로 잼. 매뉴얼 머리의 움직이는 모습은 `docs/img/onair-motion.mp4`. 예제 영상은 `docs/examples/public/clips/`(덱 옆 `public/`만 빌드에 복사됨) |
| `noel/` · `mitten/` | jussam 계열 공용 규칙(`_core/styles/jussam.css`, mitten은 `jussam-extra.css`도)을 쓰는 시즌 테마. 색 · 장식은 `styles/noel-skin.css` · `styles/mitten-skin.css`. mitten은 `place` · `photos` 레이아웃이 더 있음 |
| `explainer/` | 개념 설명 영상풍 테마. `.slidev-layout.explainer` 아래(`styles/explainer.css`), 캔버스 1920×1080이라 px 값은 그 화면 기준. 레이아웃 default(`term` 딱지) · section(`term` · `active` · `thumbs`) · blank(cover도 같은 모양). 컴포넌트 없이 `ex-*` 클래스로 쓰며 이름은 덱 `ai-agent-terms-15`의 약속 문서와 맞춤. 글꼴 Pretendard subset woff2 네 굵기를 `fonts/`에 담음(OFL.txt). 사이드바 · 원고 보기 · 넘침 표시 · 어두운 바탕이 없어 공통 기능을 고칠 때 대상이 아님. 영상에서 잘라 낸 그림(캐릭터 · 앱 아이콘)은 넣지 않음 |
| `docs/index.html` | 소개 페이지 https://slidev-themes.hossam.kr (`docs/CNAME`). 라이트, 한 페이지. 테마 고르기 표와 테마별 미리보기 썸네일 |
| `docs/llms.txt` · `docs/robots.txt` · `docs/sitemap.xml` | AI · 크롤러용. `llms.txt`는 사이트 요약(마크다운)과 문서 링크. 각 html `<head>`에는 JSON-LD 구조화 데이터와 `llms.txt` 링크가 있습니다 |
| `docs/<테마>.html` | 테마 매뉴얼(미리보기 · 설정 · 사이드바 · 글쓰기 · 레이아웃 · 컴포넌트). 맨 위 `#preview`에 쪽 모양 미리보기 격자(`.gallery`). 스타일은 `docs/manual.css`(라이트, 왼쪽 사이드바에 문서 링크와 목차). 코드 블록은 Prism.js로 칠하고 색은 `docs/code.css`(html 공통) |
| `docs/lightbox.js` | 매뉴얼 미리보기 격자(`.gallery`)의 그림을 누르면 jpg로 이동하지 않고 그 자리에서 크게 띄움(← → 앞뒤, Esc · 바깥 누르기로 닫기). 스타일은 `docs/manual.css` 끝. 매뉴얼 html마다 `</body>` 앞에서 불러오므로 새 매뉴얼을 만들 때도 넣습니다 |
| `docs/img/` | 매뉴얼과 소개 페이지의 화면 캡처 (960×540 jpg, `<테마>-<이름>.jpg`. hossam의 옛 캡처는 `lecture-*`). Open with Slidev 소개 페이지도 여기 그림을 씁니다 |
| `docs/examples/` | 예제 덱 `lecture-example.md`(hossam) · `lab-example.md` · `lab-teal-example.md` · `jussam-example.md` · `editorial-example.md` · `news-example.md` · `onair-example.md` · `noel-example.md` · `mitten-example.md` · `explainer-example.md`. 예제 그림은 `img/`, 예제 영상은 `public/clips/` |
| `tools/capture.py` | 빌드한 예제 덱에서 미리보기 그림을 찍는 도구(사용법은 파일 머리 주석) |
| `README.md` | 배지, 테마 고르기 표, 쓰는 법, 예제 덱, 폴더 구조 |

## 테마를 고친 뒤에는 항상 아래 1~3을 이 순서로 합니다

### 1. 문서 갱신

- 레이아웃 · 컴포넌트 · 프롭 · 프런트매터가 바뀌면 그 테마의 매뉴얼(`docs/<테마>.html`), 예제 덱, README를 맞춥니다. 화면이 달라졌으면 `tools/capture.py`로 `docs/img/`의 캡처를 다시 찍고, 매뉴얼의 미리보기 격자도 맞춥니다. 새 테마를 더하면 매뉴얼(미리보기 포함) · 예제 덱 · 소개 페이지 카드 · 모든 매뉴얼의 사이드바 문서 링크를 함께 만듭니다.
- 매뉴얼 페이지의 목차(`<nav class="toc">`)는 그 페이지의 `<h2 id>` 목록과 같아야 합니다.
- **제거된 기능은 "제거됨"이라고 쓰지 않고 아예 언급하지 않습니다.**
- 기능 · 명령 · 메뉴 · 요구 버전이 바뀌면 `docs/llms.txt`의 요약과 html `<head>`의 JSON-LD(`description` · `softwareRequirements`)도 맞춥니다. 페이지를 더하거나 빼면 `docs/sitemap.xml`도 고칩니다.
- 소개 페이지는 테마가 무엇인지만 짧게 씁니다. 자세한 내용은 매뉴얼에 둡니다.

### 2. 테스트

push 전에 반드시 확인합니다. 예제 덱은 프런트매터에 `theme: ../../hossam`처럼 이 저장소의 테마 폴더를 경로로 적어 두었으므로, 빌드하면 고친 테마가 그대로 쓰입니다. `--theme` 플래그는 쓰지 않습니다(프런트매터의 테마가 우선해 플래그가 무시됩니다). 고친 테마의 예제 덱을 빌드하고, 공통 기능을 고쳤으면 모든 예제 덱을 빌드합니다.

```sh
for f in lecture lab lab-teal jussam editorial news onair noel mitten explainer; do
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
- 테스트에 실패하면 push하지 않습니다.
