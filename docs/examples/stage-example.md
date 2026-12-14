---
theme: ../../stage
title: 혼자 하던 카페가 셋이 되자
layout: cover
clicks: 1
head: ['혼자 다 하던 카페가', '**셋**이 되자 생긴 일']
bot: true
mood: ['', 'happy']
botTag: 사장
---

<!--
stage 테마 예제 덱 (가상의 카페 · 가상의 수치).
쪽 프런트매터: clicks(단계 수) · head(단계별 제목, **초록** *주황*) · camera(단계별 확대) · bot · mood · botTag · board
레이아웃: cover · default · screen(화면 녹화 한 쪽 가득: clip · start · end)
컴포넌트: Flow · Chat · Gantt · Cursor · Bot · Stamp · Win · Clip
→ 키를 누를 때마다 단계가 하나씩 넘어갑니다. 한 단계 = 한 문장 녹음.
-->

<p class="mute">가상의 동네 카페 이야기 · 2분</p>

---
clicks: 3
head: ['주문이 *밀리기* 시작하면', '*답답*하고 실수가 늘고', '고치느라 *몇 시간*']
bot: true
mood: ['', 'dots', 'sweat', 'alert']
---

<Chat title="주문 메신저" :right="'대기 ' + [3, 7, 12, 12][$clicks] + '건'" :bar="[20, 45, 80, 100]" :msgs="[
  ['me', '아이스 아메리카노 2잔이요', 0],
  ['ai', '네, 바로 준비할게요 ✓', 0],
  ['me', '라떼 하나 추가요!', 1],
  ['ai', '...', 1, 2],
  ['me', '아까 주문 아직인가요?', 2],
  ['ai', '죄송해요, 다시 만들게요', 3],
]">
<Win title="주문 대기" :at="0" :w="300" class="side-win">
<ul>
<li>아메리카노 × 2</li>
<li v-click="1">라떼 × 1</li>
<li v-click="2" class="r">바닐라 라떼 × 3</li>
</ul>
</Win>
<Stamp :at="3" :x="40" :y="300" kind="red" :rot="-8">주문 누락 2건</Stamp>
</Chat>

<Cursor :path="[[520, 455], [520, 455, true], [790, 200], [700, 330]]" />

---
clicks: 3
head: ['**주문**: 무엇을 받을지', '**바리스타**: 음료 만들기', '**서빙 · 포장** 나눠 맡기', '**계산**: 마지막 확인']
camera: ['1', '1.3 30% 50%', '1.1 60% 50%', '1']
---

<Flow
  :nodes="[
    { id: 'order', x: 110, y: 250, label: '주문', sub: '무엇을 받을지' },
    { id: 'bar', x: 330, y: 250, label: '바리스타', sub: '음료 만들기', at: 1 },
    { id: 'serve', x: 570, y: 150, label: '서빙', sub: '자리로 전달', at: 2 },
    { id: 'pack', x: 570, y: 350, label: '포장', sub: '들고 가는 손님', at: 2 },
    { id: 'pay', x: 820, y: 250, label: '계산', sub: '마지막 확인', at: 3 },
  ]"
  :edges="[['order', 'bar'], ['bar', 'serve'], ['bar', 'pack'], ['serve', 'pack', 'both'], ['serve', 'pay'], ['pack', 'pay']]"
  :active="['order', 'bar', 'serve,pack', 'pay']"
  :pops="[
    { near: 'order', at: 0, until: 1, kind: 'doc', text: '주문서' },
    { near: 'bar', at: 1, until: 2, kind: 'check' },
    { near: 'serve', at: 2, until: 3, kind: 'ui', dx: 70, dy: -10 },
    { near: 'pay', at: 3, kind: 'code', dx: -40 },
  ]" />

<Cursor :path="[[150, 280, true], [370, 280, true], [610, 180, true], [860, 280, true]]" />

---
clicks: 5
head: ['총괄 **사장** 한 명', '역할별 직원 **4명**']
---

<Flow
  :nodes="[
    { id: 'boss', x: 500, y: 100, label: '사장', sub: '전체 총괄', tag: '총괄', w: 180, icon: 'bot' },
    { id: 'a', x: 170, y: 340, label: '주문', at: 1, ghost: true, icon: 'bot' },
    { id: 'b', x: 390, y: 340, label: '바리스타', at: 2, ghost: true, icon: 'bot' },
    { id: 'c', x: 610, y: 340, label: '서빙', at: 3, ghost: true, icon: 'bot' },
    { id: 'd', x: 830, y: 340, label: '계산', at: 4, ghost: true, icon: 'bot' },
  ]"
  :edges="[['boss', 'a', 'v'], ['boss', 'b', 'v'], ['boss', 'c', 'v'], ['boss', 'd', 'v']]"
  :active="['boss', 'a', 'b', 'c', 'd', 'boss']" />

<Cursor :path="[[700, 140], [210, 370, true], [430, 370, true], [650, 370, true], [870, 370, true], [560, 130, true]]" />
<Stamp :at="5" :x="640" :y="40">팀 구성 완료</Stamp>

---
clicks: 3
head: ['하루 일정을 나누면', '**겹치는** 시간이 줄어든다']
---

<Gantt title="하루 일정" :legend="[['평일', 'grn'], ['주말', 'red']]" :now="[18, 45, 72, 92]" :rows="[
  ['주문', [[0, 28, '오픈 준비', 'soft', 0], [30, 98, '주문 받기', 'grn', 1]]],
  ['바리스타', [[8, 60, '음료 · 디저트', 'grn', 1], [64, 96, '마감 청소', 'gray', 3]]],
  ['서빙', [[32, 90, '서빙 · 포장', 'grn', 2]]],
  ['계산', [[30, 70, '계산', 'red', 2], [72, 100, '정산', 'grn', 3]]],
]" />

<Stamp :at="3" :x="760" :y="22">검증된 순서</Stamp>
<Cursor :path="[[600, 450], [300, 170, true], [480, 300, true], [880, 340, true]]" />

---
clicks: 2
head: ['실수가 *얼마나* 줄었을까', '주문 실수 **1/4** 수준']
---

<Win title="혼자 할 때" sub="한 달" :x="60" :y="70" :w="420">
<div class="big r">12건</div>
<p class="sm">주문 누락 · 잘못 만든 음료</p>
</Win>
<Win title="셋이 나눠서" sub="한 달" :at="1" :x="520" :y="70" :w="420">
<div class="big g">3건</div>
<p class="sm">대부분 계산 단계에서 바로잡음</p>
</Win>
<Stamp :at="2" :x="400" :y="330" :rot="-4">실수 1/4</Stamp>

---
layout: screen
clip: /clips/studio-demo.mp4
start: 0
end: 6
clicks: 1
head: ['실제 주문 화면에서 **확인**해 보면', '대기 줄이 *이렇게* 움직입니다']
---

<Cursor :path="[[1100, 600], [640, 380, true]]" />
<Stamp :at="1" :x="560" :y="300">여기가 병목</Stamp>

---
layout: cover
clicks: 1
head: ['여러분 가게는 **몇 명**이서 하나요?', '댓글로 들려주세요']
bot: true
mood: ['talk', 'happy']
---
