---
theme: ../../mallang
addons:
  - '@/../../_kit'
colorMode: light
fontScale: 1.2
title: 말랑말랑 코딩 · 붕어빵 가게 계산기
layout: cover
---

<!--
mallang 테마 예제 덱 (가상의 가게와 수치). 표지 · 간지 · _kit 쪽(layout: kit)의 바탕색이 파트마다 바뀐다.
파트 번호는 따로 적지 않는다. 앞에 나온 간지(layout: section)의 수로 정해진다: 표지 분홍 → 1 민트 → 2 살구 → 3 하늘 → 4 노랑 → 5 보라, 여섯 번째 간지부터 분홍으로 돌아가 되풀이
_kit 부품(Teacher · Stickers · CodeTalk · Boxes · Machine · Lockers · Blanks · Record · Cells · Func · Ring)의 프런트매터는 KIT.md 에 있다
헤더 옵션: colorMode: light(이 테마의 기본 쓰임) · fontScale: 1.2(_kit 의 크기 기준) · sidebar · exportDark · manuscript
-->

# 붕어빵 가게 계산기

주문부터 마감까지, 코드로 차린 작은 가게

<p class="sub">말랑말랑 코딩 · 맛보기</p>

<Teacher pose="wave" />

---
layout: kit
at: left
pose: open
clicks: 2
title: '#01. 오늘 할 일'
cards:
  - { icon: 🐟, title: 재료 준비, text: 반죽의 양 적어 두기 }
  - { icon: 🧮, title: 가격 계산, text: 개수만 넣으면 끝 }
  - { icon: 🧾, title: 주문과 마감, text: 하루치 주문 더하기 }
steps:
  - say: '작은 붕어빵 가게를 열어 봐요. 먼저 **재료**부터!'
  - say: '손님이 몇 개를 사든 **가격**이 바로 나와야 해요.'
  - say: '문을 닫을 때는 하루 동안 받은 주문을 모두 더해요.'
---

---
layout: section
eyebrow: PART 1
---

# 재료 준비

가게 문을 열고 반죽을 세는 코드

<Teacher pose="up" />

---
layout: kit
at: right
pose: type
clicks: 2
title: '#02. 첫 인사'
file: shop.c
code: |
  #include <stdio.h>

  int main() {
      printf("어서 오세요!\n");
      return 0;
  }
steps:
  - { line: 4, say: '손님에게 건넬 인사를 **한 줄** 적었어요.' }
  - { line: 4, part: 'printf', say: '`printf`는 화면에 글을 보여 주는 명령이에요.' }
  - { line: 4, tone: green, out: "어서 오세요!\n", say: '실행하면 인사가 나와요. 가게 문이 열렸어요!' }
---

---
layout: kit
at: left
pose: think
clicks: 2
title: '#03. 반죽 세어 두기'
file: shop.c
code: |
  int dough = 40;
  int bean = 25;
  dough = dough - 3;
steps:
  - { line: 1, boxes: [{ name: dough, type: int, value: 40, tone: green }], say: '반죽 40개를 `dough` 상자에 넣어요.' }
  - { line: 2, boxes: [{ name: dough, type: int, value: 40 }, { name: bean, type: int, value: 25, tone: green }], say: '팥은 25개. 상자를 **하나 더** 만들어요.' }
  - { line: 3, boxes: [{ name: dough, type: int, value: 37, tone: green }, { name: bean, type: int, value: 25 }], say: '세 개를 구우면 반죽이 **37**로 줄어요.' }
---

---
layout: section
eyebrow: PART 2
---

# 가격 계산

개수를 넣으면 값이 나오는 기계

<Teacher pose="ok" />

---
layout: kit
at: left
pose: go
clicks: 3
title: '#04. 가격 기계'
machine: { name: 가격, rule: 개수 × 800, input: '3', calc: 3 × 800, output: '2400' }
steps:
  - say: '팥 붕어빵은 하나에 800원이에요.'
  - say: '손님이 **세 개**를 주문했어요.'
  - say: '기계 안에서 3에 800을 곱해요.'
  - say: '모두 **2400원**이에요!'
---

---
layout: kit
at: tall-right
pose: point
title: '#05. 오늘의 가격표'
say: '맛마다 가격이 달라요. **고구마**가 제일 비싸네요.'
---

| 맛 | 한 개 | 세 개 |
| --- | --- | --- |
| 팥 | 800원 | 2400원 |
| 슈크림 | 1000원 | 3000원 |
| 고구마 | 1200원 | 3600원 |

---
layout: section
eyebrow: PART 3
---

# 주문 받기

줄을 선 손님의 주문을 차례로 읽기

<Teacher pose="three" />

---
layout: kit
at: right
pose: click
clicks: 2
title: '#06. 주문 더하기'
file: shop.c
room: 150
code: |
  int order[] = {3, 5, 2, 4};
  for (int i=0; i<4; i++) {
      sum += order[i];
  }
steps:
  - { line: 1, lockers: [{ name: order, cells: [3, 5, 2, 4], side: [{ name: sum, value: 0 }] }], say: '손님 네 명의 주문을 사물함에 담아요.' }
  - { line: 3, lockers: [{ name: order, cells: [3, 5, 2, 4], at: { i: 0 }, on: [0], side: [{ name: sum, value: 3, tone: green }] }], say: '첫 손님은 **세 개**. `sum`이 3이 돼요.' }
  - { line: 3, tone: green, lockers: [{ name: order, cells: [3, 5, 2, 4], at: { i: 3 }, on: [3], done: [0, 1, 2], side: [{ name: sum, value: 14, tone: green }] }], say: '마지막 손님까지 더하면 모두 **14개**예요.' }
---

<Lockers />

---
layout: kit
at: left
pose: good
clicks: 3
title: '#07. 영수증 한 줄'
file: shop.c
code: |
  printf("%s %d개, %d원", name, count, total);
blank: { text: '%s %d개, %d원', vals: [{ name: name, value: 슈크림 }, { name: count, value: 2 }, { name: total, value: 2000 }] }
steps:
  - { line: 1, say: '영수증에는 **빈칸**이 세 개 있어요.' }
  - { line: 1, part: 'name', put: 1, say: '분홍 빈칸에는 맛 이름이 들어가요.' }
  - { line: 1, part: 'count', put: 2, say: '하늘색 빈칸에는 개수!' }
  - { line: 1, part: 'total', tone: green, put: 3, say: '마지막은 금액이에요. 영수증이 **완성**됐어요.' }
---

---
layout: section
eyebrow: PART 4
---

# 가게 키우기

메뉴판과 봉투도 코드로 정리

<Teacher pose="cheer" />

---
layout: kit
at: left
pose: open
clicks: 1
title: '#08. 메뉴판 만들기'
steps:
  - { rec: [[{ name: menu1, type: Menu, f: [{ name: name, v: 팥, kind: str }, { name: price, v: 800, kind: int }, { name: stock, v: 25, kind: int }] }]], say: '이름, 가격, 남은 개수를 **한 묶음**으로 만들어요.' }
  - { rec: [[{ name: menu, heads: [name, price, stock], kinds: [str, int, int], rows: [[팥, 800, 25], [슈크림, 1000, 18], [고구마, 1200, 9]], on: [2] }]], say: '묶음을 쌓으면 메뉴판! **고구마**는 아홉 개 남았어요.' }
---

<Record />

---
layout: kit
at: right
pose: tiny
clicks: 2
title: '#09. 봉투의 크기'
rows:
  - { name: small, cells: 2, note: 두 개 }
  - { name: medium, cells: 4, note: 네 개 }
  - { name: large, cells: 8, note: 여덟 개 }
steps:
  - say: '작은 봉투에는 **두 개**가 들어가요.'
  - say: '중간 봉투는 그 두 배예요.'
  - say: '큰 봉투는 **여덟 개**. 열네 개는 큰 봉투 두 장이 필요해요.'
---

---
layout: section
eyebrow: PART 5
---

# 하루 마감

번호표를 정리하고 오늘 번 돈 확인

<Teacher pose="good" />

---
layout: kit
at: left
pose: up
clicks: 2
title: '#10. 마감 함수'
steps:
  - { func: { args: [{ v: 14 }], fn: { name: close, params: [{ name: 'n', type: int, v: null }], run: 'n * 800', out: null } }, say: '오늘 판 개수를 마감 기계에 넣어요.' }
  - { func: { args: [{ v: 14 }], fn: { name: close, params: [{ name: 'n', type: int, v: 14 }], run: '14 * 800', out: null } }, say: '`n`이 **14**가 되고 곱셈이 시작돼요.' }
  - { func: { args: [{ v: 14 }], fn: { name: close, params: [{ name: 'n', type: int, v: 14 }], run: '14 * 800', out: { v: 11200, tone: green } } }, say: '모두 팥이라면 오늘 번 돈은 **11200원**이에요.' }
---

<Func />

---
layout: kit
at: right
pose: oops
clicks: 1
title: '#11. 번호표의 끝'
ring: { name: 번호표, range: '00 ~ 99', nums: ['97', '98', '99', '00', '01', '02'], far: '50' }
steps:
  - { at: 2, say: '번호표는 두 자리라서 **99**가 마지막이에요.' }
  - { at: 3, tone: red, want: '100', say: '백 번째 손님은 100이 아니라 **00**번을 받아요.' }
---

---

## 정리 — 보통 쪽도 함께

<Grid cols="2">
<div>

<Steps>
<li>반죽과 팥을 상자에 담기</li>
<li>개수에 가격을 곱하기</li>
<li>주문을 모두 더해 마감하기</li>
</Steps>

</div>
<div>

<Callout kind="tip" title="다음에 해 볼 것">남은 반죽보다 주문이 많으면 어떻게 할까?</Callout>

<Callout kind="warn" title="조심할 것">번호표는 99 다음에 00으로 돌아간다</Callout>

</div>
</Grid>

---
layout: cover
hideInToc: true
---

# 오늘 장사 끝!

내일은 붕어빵 말고 호떡을 구워 볼까요?

<p class="sub">말랑말랑 코딩 · 맛보기</p>

<Teacher pose="cheer" at="left" />
