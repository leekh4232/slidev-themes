---
theme: ../../cupertino
title: 산들 · 새 버전 발표
author: 산들 팀
layout: cover
eyebrow: 산들 2.0
footer: 2026년 겨울 발표회
---

<!--
cupertino 테마 예제 덱 (가상의 앱과 수치). 한 쪽에 메시지 하나만 둔다.
머리말 옵션: sidebar(이 테마는 기본 끔) · colorMode(이 테마는 기본 dark) · exportDark · fontScale · manuscript
표지 layout: cover · 간지 layout: section · 큰 문장 class: message · 큰 숫자 <Metric big> · 비교 <BeforeAfter> · 벤토 layout: cards + class: bento(칸에 wide · tall)
-->

# 걷는 길이<br>**달라집니다**

동네 산책 지도 앱, 두 번째 이야기

---
class: message
---

# 지도는 빠른 길만 알려 줍니다

걷고 싶은 길은 알려 주지 않습니다

---

<Metric top="지난 1년, 함께 걸은 거리" v="42만" sub="킬로미터" big />

---
layout: section
eyebrow: 첫 번째
---

# 그늘 길 안내

햇빛을 피해 걷는 길을 먼저 보여 줍니다

---
layout: cards
class: bento
cols: 4
---

# 한눈에 보는 산들 2.0

<div class="wide tall">
<div class="big">2배</div>

#### 더 넓어진 그늘 지도

가로수와 건물 그림자를 시간대별로 계산

</div>

<div class="wide">

#### 조용한 길

차가 적은 골목을 먼저 추천

</div>

<div>
<div class="big">3초</div>

경로 찾기

</div>

<div class="py">

#### 오프라인

지하에서도 지도 그대로

</div>

---

# 같은 15분, 다른 길

<BeforeAfter>
<Side from k="이전" v="가장 빠른 길">

큰길 옆 인도<br>그늘 구간 18%

</Side>
<Side to k="산들 2.0" v="가장 걷기 좋은 길">

공원과 골목<br>그늘 구간 71%

</Side>
</BeforeAfter>

---
source: 가상의 이용 기록 (2026년 1~11월)
---

# 더 자주, 더 오래

<Grid cols="3">
<Stat n="2.4" unit="배" label="한 주 산책 횟수" />
<Stat n="38" unit="분" label="한 번에 걷는 시간" />
<Stat n="91" unit="%" label="다음 달에도 쓰는 사람" />
</Grid>

---
source: 가상의 이용 기록 (2026년 11월)
---

# 사람들이 고른 길

<HBar title="이번 달에 한 번 이상 고른 이용자 비율(%)" :rows="[['그늘 길', 64, true], ['조용한 길', 48], ['물가 길', 31], ['빠른 길', 17]]" :max="80" />

---

<Quote from="석 달째 쓰는 이용자">

퇴근길이 하루에서<br><b>가장 좋은 시간</b>이 됐어요

</Quote>

---
layout: section
eyebrow: 두 번째
---

# 함께 걷기

한 사람이 고른 길을 모두의 화면에

---
layout: magazine
---

# 링크 하나로 같이 출발

앱이 없어도 됩니다

- 받은 사람은 브라우저로 바로 참여
- 늦게 온 사람에게는 만나는 지점 안내

::right::

<Card k="초대" t="토요일 아침 산책" acc>

오전 8시 · 4명 참여<br>느티나무 길 3.2km

</Card>

<Card k="지금" t="600m 앞에서 만나요">

도착까지 9분

</Card>

---
layout: cards
cols: 3
---

# 세 가지 약속

<div>

#### 위치는 기기에만

걸은 길을 서버에 남기지 않음

</div>

<div>

#### 광고 없음

지도 위에는 길만 표시

</div>

<div>

#### 모두 무료

그늘 길과 함께 걷기 포함

</div>

---

<Punch color="py" lead="산들 2.0">

오늘부터 <b>무료</b>

</Punch>

---
layout: cover
eyebrow: 산들
---

# 이제,<br>**걸어 볼까요**
