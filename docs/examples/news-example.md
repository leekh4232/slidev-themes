---
theme: ../../news
title: 새솔도서관 한 해 결산
layout: cover
label: 새솔도서관 · 2026년 결산
caption: 올해 주민들이 빌려 간 책이 12만 권을 넘었습니다
---

<!--
news 테마 예제 덱 (가상의 도서관 · 가상의 수치).
프런트매터: label(왼쪽 위 이름표) · caption(아래 검은 자막)
컴포넌트: Num · Box · Bars · Dots
클래스: row · col · hl · red · grn · org · mute · sm · serif · tag-red · in · d1~d5
-->

<Num class="in" big top="한 해 동안 빌려 간 책" v="12.4만 권">지난해보다 <span class="hl">18% 증가</span></Num>

---
label: 새로 시작한 서비스
caption: 앱으로 신청하면 책이 집 앞까지 옵니다
---

<div class="row">
<div class="box navy in" style="padding: 52px 36px">
<small>2026년 3월 시작</small>
<b style="font-size: 62px">문 앞 대출</b>
</div>
<div class="col" style="gap: 12px">
<Box class="in d1" top="신청">앱에서 책 고르기</Box>
<div class="in d2" style="text-align: center; font-size: 40px; font-weight: 800; line-height: 1">+</div>
<Box class="in d2" top="배달">다음 날 집 앞에 도착</Box>
</div>
</div>

---
label: 숫자로 보는 한 해
caption: 방문자와 새 회원이 함께 늘었습니다
---

<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 44px 40px">
<Num class="in" top="방문한 사람" v="21.6만 명" />
<Num class="in d1" top="새 회원" v="3,180명" color="grn" sub="목표 4,000명" />
<Num class="in d2" top="문 앞 대출" v="9,400권" color="org" />
<Num class="in d3" top="늦게 돌아온 책" v="4.2%" color="red" />
</div>

---
label: 분야별 대출 권수
caption: 문학이 전체의 40%를 넘습니다
---

<Bars :max="5.1" :rows="[['1위 문학', 5.1, '5.1만', 'yel'], ['2위 어린이', 3.4, '3.4만', 'gray'], ['3위 실용', 1.7, '1.7만', 'gray']]" />

---
label: 올해 목표 달성률
caption: 문 앞 대출은 첫해에 목표를 거의 채웠습니다
---

<Bars full :max="100" :rows="[['문 앞 대출', 94, '94%', 'grn', '9,400 / 10,000권'], ['새 회원', 79.5, '80%', 'red', '3,180 / 4,000명']]" />

---
label: 시간대별 좌석 이용률
caption: 오후 3시부터 5시 사이에는 빈자리가 거의 없습니다
---

<Bars side :max="91" :rows="[['오전 9시', 22, '22%', 'gray'], ['오전 11시', 48, '48%', 'gray'], ['오후 1시', 63, '63%', 'gray'], ['오후 3시', 88, '88%', 'red'], ['오후 5시', 91, '91%', 'red'], ['오후 7시', 57, '57%', 'gray']]" />

---
label: 문 앞 대출을 쓴 사람
caption: 100명 중 37명은 도서관을 처음 이용했습니다
---

<div class="row">
<Dots :n="100" :cols="10" :size="36" color="#ffcd33" :off="Array.from({ length: 63 }, (_, i) => i + 38)" />
<Num class="in d2" top="문 앞 대출 이용자 100명 중" v="37명" sub="도서관 첫 이용" />
</div>

---
label: 12월 행사
caption: 하루에 하나꼴로 행사가 열립니다
---

<h2>한 달 동안 <span class="hl">행사 28회</span></h2>

<Dots :n="28" :cols="14" :size="68" color="#f1f3f6" mark="★" lite />

---
label: 책을 새로 들이는 기준
caption: 많이 팔린 책보다 주민이 찾는 책을 먼저 삽니다
---

<div class="row">
<div class="col"><Box class="in" kind="soft" top="기준이 아닌 것"><s style="text-decoration-color: var(--red); text-decoration-thickness: 4px">베스트셀러 순위</s></Box><Box class="in d2" kind="yel" top="진짜 기준">주민의 신청 횟수</Box></div>
<div class="col"><p class="in d3"><b class="grn">바로 구입</b><br>세 명 넘게 신청한 책</p><p class="in d4"><b class="red">구입 보류</b><br>이웃 도서관에서 빌릴 수 있는 책</p></div>
</div>

---
label: 문 앞 대출 신청 방법
caption: 오후 6시 전에 신청하면 다음 날 받습니다
---

<div class="row" style="gap: 28px; align-items: stretch">
<div class="box in"><b class="red" style="font-size: 52px">1</b><b>회원증 등록</b><p class="sm mute" style="margin-top: 12px">앱에서 회원 번호를 입력합니다</p></div>
<div class="box in d2"><b class="red" style="font-size: 52px">2</b><b>책 고르기</b><p class="sm mute" style="margin-top: 12px">한 번에 다섯 권까지 담습니다</p></div>
<div class="box in d3"><b class="red" style="font-size: 52px">3</b><b>주소 확인</b><p class="sm mute" style="margin-top: 12px">받을 곳을 확인하고 신청합니다</p></div>
</div>

---
label: 내년 운영 시간
caption: 화요일과 목요일에는 밤 10시까지 문을 엽니다
---

| 요일 | 여는 시간 | 닫는 시간 |
|:--|:--|:--|
| 화 · 목 | 오전 9시 | **밤 10시** |
| 수 · 금 | 오전 9시 | 오후 7시 |
| 토 · 일 | 오전 10시 | 오후 5시 |

<div class="sm mute" style="margin-top: 22px">

- 월요일은 쉽니다
- 문 앞 대출은 쉬는 날에도 신청할 수 있습니다

</div>

---
layout: cover
label: 새솔도서관
---

# 내년에도 <span class="hl">새 책</span>으로 만납니다

<p class="mute" style="margin-top: 20px">이 덱의 도서관과 수치는 모두 가상입니다</p>
