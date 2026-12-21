# 변경 기록

## 1.1.0 (작업 중)

### 공용 틀 `_core/`

- 사이드바 · 원고 보기 · 넘침 표시(`global-top.vue`), 덱 헤더 옵션(`deck.ts`), 원고 보기(`manuscript.ts`), Slidev 기본 레이아웃 스타일(`styles/layouts.css`), UnoCSS 설정(`setup/unocss.ts`)을 `_core/` 한 벌로 모음
- hossam · lab · jussam · noel · mitten · editorial · onair가 상대 경로로 불러 씀. 덱 머리말과 쓰는 법은 그대로임
- 테마 폴더를 따로 옮길 때는 `_core/`를 같은 부모 폴더에 함께 둬야 함

### 공용 컴포넌트 `_core/components/` (hossam · onair)

- hossam과 onair가 따로 두던 컴포넌트 33종을 한 벌로 모음. 두 테마의 `components/`에는 다시 내보내기 파일(`<이름>.ts`)만 남음
- 모양은 그대로임. hossam은 직각, onair는 `html.st-round`(둥근 모서리 · 안쪽 그림자 막대)와 토큰 `--r-box`로 가름
- 새 이름 `Pill` · `NodeFlow` · `Metric`: onair의 Chip · Flow · Stat, hossam의 OnairChip · OnairFlow · OnairStat과 같은 컴포넌트. 예전 이름은 별칭으로 그대로 씀
- hossam `Host`도 `camera` 프롭으로 웹캠 영상을 띄움. 기본 그림은 토끼 그대로임
- onair CSS의 컴포넌트 클래스가 `oa-`로 시작함(`.card` → `.oa-card`, `.win` → `.oa-win` …). 덱에서 이 클래스를 직접 쓰지 않았으면 고칠 것 없음

## 1.0.0 (2026-12-21)

- 테마 아홉 가지가 서로 독립된 폴더로 있던 마지막 판(`f8f6bcc`)
