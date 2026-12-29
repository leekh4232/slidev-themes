# _kit 사용 지침

`_kit`은 말하는 호쌤과 움직이는 설명 그림이 들어 있는 강의용 부품 모음입니다. `mallang`이나 `hossam` 테마 위에 얹어 쓰며, 과목에 관계없이 어느 Slidev 덱에서나 쓸 수 있습니다. 덱을 새로 만들 때는 「연결 방법」과 「쪽의 기본 틀」을 먼저 읽고, 부품은 「부품 고르기」에서 찾습니다.

## 연결 방법

덱의 첫 프런트매터에 테마와 `_kit`을 경로로 적습니다. 경로는 덱 md 파일이 있는 폴더에서 시작합니다. 아래는 `강의/NN강-제목/교안/덱.md`에서 `강의/slidev-themes`를 쓰는 예입니다.

```yaml
theme: ../../slidev-themes/mallang
addons:
  - '@/../../slidev-themes/_kit'   # '@/'는 덱 md가 있는 폴더
colorMode: light
sidebar: true
fontScale: 1.2
layout: cover
```

- `fontScale: 1.2` 고정, 글자와 창의 크기를 모두 이 배율에 맞춰 둠
- 말랑말랑 과목은 `mallang`과 `colorMode: light`, 어두운 코딩 교안은 `hossam`과 `colorMode: dark`, 그 밖의 테마와 함께 쓴 적 없음
- 표지는 `layout: cover`, 간지는 `layout: section`과 `eyebrow: PART 1`, 둘 다 본문 끝에 `<Teacher pose="wave" />`

## 부품 고르기

| 보여 줄 것 | 부품 | 적는 곳 | 맞는 과목 |
| --- | --- | --- | --- |
| 말하는 호쌤 | `Teacher`, 말풍선 | `pose`, `at`, `say` | 모든 과목 |
| 할 일, 특징, 정리 카드 | `Stickers` | `cards` | 모든 과목 |
| 손그림 한 장을 조각씩 | `layout: sketch` | 본문의 `<img>` | 모든 과목 |
| 그림 위의 이름표 | `.pic`, `.tag` | 본문 | 모든 과목 |
| 표 | 마크다운 표 | 본문 | 모든 과목 |
| 입력, 계산, 출력 | `Machine` | `machine` | 모든 과목 |
| 크기나 자릿수의 비교 | `Cells` | `rows` | 모든 과목 |
| 끝이 이어지는 범위 | `Ring` | `ring` | 컴퓨터의 수 표현 |
| 코드와 실행 결과 | `CodeTalk` | `code`, `steps` | 프로그래밍(색칠은 C언어 기준) |
| 변수에 든 값 | `Boxes` | `steps[].boxes` | 프로그래밍 |
| 배열, 리스트, 2차원 표 | `Lockers` | `steps[].lockers` | 프로그래밍, 자료구조, 데이터 분석 |
| 글자 하나하나의 자리 | `Slots` | `steps[].slots` | 프로그래밍 |
| 함수의 입력과 결과 | `Func` | `steps[].func` | 프로그래밍 |
| 묶음 자료, 객체, 표의 행 | `Record` | `steps[].rec` | 프로그래밍, 데이터베이스 |
| 문장 속 `%d` 빈칸 | `Blanks` | `blank` | C언어처럼 형식문자를 쓰는 언어 |
| 메모리 주소와 포인터 | `Memory` | `steps[].mem` | C언어, 컴퓨터 구조 |

## 쪽의 기본 틀

본문 쪽은 모두 `layout: kit`입니다. 제목, 내용, 호쌤, 말풍선의 자리를 틀이 정하고, 내용은 프런트매터에 적습니다.

```yaml
layout: kit
at: left
pose: open
clicks: 1
title: '#01. 이번 강에서 할 일'
steps:
  - say: '클릭 전 첫 화면의 말'
  - say: '한 번 누른 뒤의 말, **굵게**와 `코드`만 꾸밈'
```

| 항목 | 뜻 |
| --- | --- |
| `title` | 쪽 제목 |
| `level: 3` | 하위 쪽(`#02-1.`)의 작은 제목 |
| `at` | 호쌤의 자리. `left`(기본)와 `right`는 아래에 허리 위, `tall-left`와 `tall-right`는 옆에 온몸 |
| `pose` | 호쌤의 동작 |
| `steps` | 단계 배열. 0번이 클릭 전 화면 |
| `clicks` | `steps` 개수에서 1을 뺀 수 |
| `steps[].say` | 말풍선의 글 |
| `steps[].tone: red` | 문제를 알리는 분홍 말풍선과 빨강 형광펜 |
| `say` | 클릭이 없는 쪽의 말. `steps` 대신 사용 |
| `room` | 코드 창에 줄 높이. 창이 넘칠 때 줄여 씀 |

### 키 한 번의 규칙

- 키 한 번에 그림 변화 하나와 그것을 설명하는 말 하나, 말만 바뀌거나 그림만 바뀌는 단계 금지
- `cards`와 `rows`의 `steps` 개수는 카드나 줄의 개수와 같음
- 그림 위 이름표(`v-click`)가 있는 쪽의 `steps` 개수는 이름표 개수 + 1
- 슬라이드 노트의 `[click]` 수는 `clicks`와 같음
- `boxes`, `lockers`, `mem`처럼 단계에 적는 그림은 다시 적을 때까지 앞 단계의 모습 유지

### 적을 때 조심할 것

- `say`는 언제나 따옴표로 감싸기, `{ }` 안에서 쉼표나 콜론이 있으면 값이 잘림
- `tall-left`, `tall-right`에서는 내용 폭 736px 이하
- 숫자처럼 보이는 글자(`'007'`, `'000'`)는 따옴표로 감싸기

## 모든 과목에서 쓰는 부품

### 호쌤 캐릭터 (Teacher)

`layout: kit`에서는 `pose`와 `at`만 적으면 나옵니다. 표지와 간지에는 본문 끝에 직접 넣습니다.

```html
<Teacher pose="wave" at="right" />
```

| 동작 | 모습 | 동작 | 모습 |
| --- | --- | --- | --- |
| `wave` | 손 인사 | `good` | 엄지 척 |
| `point` | 옆 가리키기(`tall-` 자리에서만) | `ok` | 손가락 동그라미 |
| `up` | 위 가리키기 | `three` | 손가락 셋 |
| `click` | 앞으로 콕 누르기 | `cross` | 두 팔로 X |
| `type` | 자판 치는 손짓 | `stop` | 손바닥 내밀기 |
| `open` | 두 손 벌려 설명 | `tiny` | 작다는 손짓 |
| `think` | 턱에 손 | `go` | 주먹 쥐고 힘내기 |
| `oops` | 머리 감싸고 당황 | `cheer` | 만세 |

- 한 쪽 안에서는 동작 하나만 사용, 이웃한 쪽과는 다른 자리와 동작 권장
- 새 동작은 배경이 투명한 그림을 `_kit/assets/<동작>.webp`로 추가, 파일 이름이 `pose` 값

### 스티커 카드 (Stickers)

첫 장은 처음부터 보이고 클릭마다 한 장씩 늘어납니다. 두 장에서 네 장이 알맞습니다.

```yaml
clicks: 1
cards:
  - { icon: 📦, title: 선언, text: 자리 만들기 }
  - { icon: ⬅️, title: 할당, text: 값 넣기 }
steps:
  - say: '먼저 자리를 만들어요.'
  - say: '그다음 값을 넣어요.'
```

### 손그림 쪽 (layout: sketch)

쪽 전체가 밝은 종이 질감이 되고, 배경이 투명한 그림 조각을 겹쳐 하나씩 띄웁니다. 호쌤과 말풍선은 나오지 않으므로 설명은 슬라이드 노트에 적습니다.

```markdown
---
layout: sketch
title: '#02. 프로그래밍 언어'
---

<img src="./img/language-1.webp" alt="그림 전체의 설명" />
<img v-click src="./img/language-2.webp" alt="" />
<img v-click src="./img/language-3.webp" alt="" />
```

- 조각은 모두 같은 크기(1280×600), 겹치면 그림 한 장이 되도록 자리를 비워 둠
- 노트의 `[click]` 수는 조각 수보다 하나 적음
- `paper: false`를 적으면 종이 대신 원래 슬라이드 배경

### 이름표가 붙는 그림 (.pic, .tag)

```html
<div class="pic">
<img src="./img/stuck.webp" />
<b v-click class="tag real" style="left:43%;top:45%">실수 98.2</b>
<b v-click class="tag bad" style="left:37%;top:65%">잘못된 값</b>
</div>
```

- 자리는 그림에 대한 비율(`left`, `top`)
- 색은 `int` 하늘, `real` 민트, `char` 노랑, `str` 분홍, `bad` 빨강, 테두리 없는 글자는 `bare`
- 가로로 긴 그림은 `<div class="pic wide">`

### 함수 기계 (Machine)

입력, 계산, 출력이 세 번의 클릭으로 차례로 나타납니다. `clicks: 3`과 `steps` 네 개가 필요합니다.

```yaml
machine: { name: f(x), rule: 2x + 1, input: '1', calc: 2 × 1 + 1, output: '3' }
```

### 크기 칸 (Cells)

칸 수로 크기를 견줍니다. 클릭마다 한 줄씩 늘어납니다. 칸은 여덟 개까지이며 `at`은 `left`나 `right`만 씁니다.

```yaml
rows:
  - { name: int, cells: 4, note: 4바이트 }
  - { name: '3.', cells: ['1', '4', '0'], note: '칸마다 글자' }
```

### 숫자 고리 (Ring)

끝까지 가면 처음으로 돌아가는 범위를 보여 줍니다.

```yaml
ring: { name: 계수기, range: '000 ~ 999', nums: ['997', '998', '999', '000', '001', '002'], far: '500' }
steps:
  - say: '세 자리까지 세는 계수기예요.'
  - { at: 3, want: '1000', say: '1000이 아니라 **000**으로 돌아가요.' }
```

- `nums`: 이음매 왼쪽 셋, 오른쪽 셋, 모두 여섯 개
- `far`: 맨 아래 숫자
- `steps[].at`: 불을 켤 숫자의 번호(0~5), `steps[].want`: 넣으려던 값

## 프로그래밍 과목에서 쓰는 부품

### 코드 창 (CodeTalk)

```yaml
clicks: 1
file: hello.c
code: |
  int age = 20;
  printf("%d\n", age);
steps:
  - { line: 1, part: '20', say: '20을 넣어요.' }
  - { line: 2, tone: green, out: "20\n", say: '실행하면 20이 나와요.' }
```

| 항목 | 뜻 |
| --- | --- |
| `line` | 칠할 줄. `5`, `'4-9'`, `[1, 2]` |
| `part` | 그 줄에서 칠할 글자. 줄마다 다르면 배열 |
| `tone` | `yellow`(기본), `red`(문제), `green`(정상, 새 내용) |
| `code` | 그 단계부터 바뀌는 코드 |
| `out` | 그 단계부터 보이는 실행 결과, `''`는 빈 창 |
| `outTitle` | 결과 창 이름, 기본 「실행 결과」 |

**글자 색은 C언어 문법에 맞춰져 있습니다.** 파이썬, 자바, SQL 코드도 창과 형광펜은 그대로 쓸 수 있지만 예약어 색과 `#` 주석 색이 맞지 않습니다. 다른 언어에서 쓰려면 `components/CodeTalk.vue`의 `RULES`에 그 언어의 예약어와 주석을 더합니다.

### 변수 상자 (Boxes)

```yaml
steps:
  - { line: 1, boxes: [{ name: num, type: int }], say: '아직 값이 없어요.' }
  - { line: 2, boxes: [{ name: num, type: int, value: 100, tone: green }], say: '100을 넣었어요.' }
```

- `value`를 빼면 값이 없는 상자(`?`), `type`은 생략 가능
- 코드는 다섯 줄 이하, `out`과 함께 쓰지 않음

### 배열 사물함 (Lockers)

본문에 `<Lockers />`를 두고 내용은 `steps`에 적습니다. 정렬처럼 값이 자리를 바꾸는 쪽은 `<Lockers move />`를 쓰며, 겹치는 값이 없어야 합니다.

```yaml
steps:
  - { lockers: [{ name: arr, cells: [5, 2, 6], at: { i: 0, j: 1 }, on: [0, 1] }], say: '두 칸을 견줘요.' }
  - { lockers: [{ name: arr, cells: [2, 5, 6], at: { i: 0, j: 1 }, done: [0] }], say: '작은 값이 앞으로 왔어요.' }
```

| 항목 | 뜻 |
| --- | --- |
| `cells` | 칸의 값. `''`는 빈칸, 2차원은 `[[90, 72], [80, 82]]` |
| `at`, `row` | 칸을 가리키는 화살표, 행을 가리키는 화살표 |
| `on`, `tone` | 테를 두를 칸(2차원은 `[행, 열]`)과 그 색 |
| `done`, `off` | 자리가 정해진 칸, 흐리게 할 칸 |
| `heads`, `rows` | 번호 대신 적을 열 이름과 행 이름 |
| `kind`, `w` | 값의 종류, 칸의 너비 |
| `side`, `note` | 옆에 따로 놓는 변수, 오른쪽 설명 |

코드와 함께 쓸 때 코드는 여섯 줄 이하이고 `room`은 150 안팎입니다.

### 글자 칸 (Slots)

본문에 `<Slots />`를 둡니다.

```yaml
steps:
  - { slots: [{ name: '%5d', text: '  100', pad: 2, note: '다섯 칸' }], say: '앞의 두 칸은 빈칸이에요.' }
```

- `text`: 글자마다 한 칸, 한 칸에 두 글자는 배열로 적기(`['A', '\n']`)
- `pad`: 앞에서 채운 칸 수, `gone`: 이미 꺼내 간 칸 수, `kind`, `tone: red`, `note`
- 코드와 함께 쓸 때 `room`은 60~93

### 함수와 값의 이동 (Func)

본문에 `<Func />`를 둡니다. 깔때기로 값이 들어가고 출구로 결과가 나옵니다.

```yaml
steps:
  - { func: { args: [{ v: 5 }], fn: { name: f, params: [{ name: x, type: int, v: 5 }], run: 'x + 1', out: null } }, say: '5를 넣으면' }
  - { func: { args: [{ v: 5 }], fn: { name: f, params: [{ name: x, type: int, v: 5 }], run: '5 + 1', out: { v: 6, tone: green } } }, say: '**6**이 나와요.' }
```

| 항목 | 뜻 |
| --- | --- |
| `main` | 왼쪽 `main()` 방의 변수. `args`와 함께 쓰지 않음 |
| `args` | 깔때기 앞에 놓인 값 |
| `fn.params` | 받은 값이 담기는 칸. 빈 배열이면 깔때기 없음 |
| `fn.run`, `fn.off` | 하는 일, 아직 부르지 않은 기계 |
| `fn.out` | 결과. `null`은 빈 출구, 빼면 출구 없음 |
| `fn.back` | 결과를 받는 `main` 변수의 이름 |
| `params`의 `from`, `to` | 값을 복사해 온 점선 화살표, 주소를 가리키는 보라 화살표 |

코드와 함께 쓸 때 코드는 세 줄 이하이고 `room`은 60~100입니다. 방 이름은 `main()`으로 정해져 있어 C언어 밖에서는 `args`를 쓰는 편이 알맞습니다.

### 묶음 자료 (Record)

본문에 `<Record />`를 둡니다. 구조체, 객체, 표의 행을 테두리 하나로 묶어 보여 줍니다.

```yaml
steps:
  - { rec: [[{ name: s1, type: Student, f: [{ name: grade, v: 3, kind: int }, { name: name, v: 철수, kind: str }] }]], say: '한 사람의 정보를 묶었어요.' }
  - { rec: [[{ name: p, heads: [grade, name], kinds: [int, str], rows: [[3, 철수], [1, 영희]], on: [0] }]], say: '여러 사람은 표가 돼요.' }
```

- 칸 `{ name, type, v, kind }`, 묶음 `{ name, type, f: [칸] }`, 표 `{ name, heads, kinds, rows, on }`
- 공통 항목 `id`, `hot`(강조), `tone: red`, `gone`, `addr`(번호표), `w`(최소 너비)
- 코드와 함께 쓸 때 `room`은 묶음 하나면 110~120, 표면 60 안팎

## C언어에 맞춘 부품

### 형식문자 빈칸 (Blanks)

문장의 `%d`, `%f`, `%c`, `%s` 자리에 모양이 다른 빈칸을 뚫고 값을 채웁니다.

```yaml
blank: { text: '나는 %d세 입니다.', vals: [{ name: myAge, value: 20 }] }
steps:
  - { say: '`%d`가 빈칸이에요.' }
  - { put: 1, say: '20이 쏙 들어가요.' }
```

- `steps[].put`: 앞에서부터 채운 빈칸의 수, `%%`도 하나로 셈
- `vals`의 `show`(다르게 보일 글자), `kind`(모양이 다른 값), `tone: red`(잘못 들어간 값)
- `ask: true`: 빈칸을 `?`로 가린 문제

### 메모리와 주소 (Memory)

본문에 `<Memory />`를 둡니다. 보라색은 모두 주소입니다.

```yaml
steps:
  - { mem: [[{ name: p, type: 'int*', v: 2000, kind: addr, to: a }, { id: a, name: num, type: int, v: 100, addr: 2000 }]], say: '`p`에는 `num`의 주소가 들어 있어요.' }
```

- `mem`: 줄마다 칸 묶음의 배열, `null`은 빈자리
- `v`: 값(배열이면 이어진 칸, `null`은 `?`), `addr`: 번호표, `split`: 한 칸 안에 그을 바이트 수
- `to`: 화살표가 가리키는 `id`(두 번째 칸은 `a.1`), `bad`: 끊긴 화살표
- 가리키는 쪽을 왼쪽에 배치, 오른쪽에 두면 화살표가 화면 밖으로 잘림
- `hot`(강조), `tone: red`, `gone`(돌려준 칸)
- 코드와 함께 쓸 때 `room`은 한 줄 그림이면 110~130, 두 줄이면 60 안팎

## 색과 모양의 약속

값의 종류는 모든 부품에서 `kind` 하나로 정하며, 색과 모양이 같습니다. 강의 안에서 뜻을 바꾸지 않습니다.

| `kind` | 뜻 | 모양 |
| --- | --- | --- |
| `int` | 정수 | 하늘색 네모 |
| `real` | 실수 | 민트색 알약 |
| `char` | 글자 하나 | 노란 동그라미 |
| `str` | 문장 | 분홍 긴 막대 |
| `addr` | 주소 | 보라색 접힌 쪽지 |

`tone`은 `red`가 문제, `green`이 정상이나 새 내용입니다.

## 고칠 때의 규칙

- 부품을 고치면 `_kit`을 쓰는 모든 덱에 반영, 이미 만든 덱의 항목 이름과 기본값 유지
- 새 부품은 `components/<이름>.vue`로 추가하고 맨 위 주석과 이 문서에 쓰는 법 기록
- 클릭 단계는 `step.ts`의 `useStep`(지금 단계), `lastWith`(마지막으로 적은 값), `inline`(굵게와 코드)으로 처리
- 과목 하나에만 쓰는 그림은 `_kit` 대신 그 덱의 `img/`나 `components/`에 보관
