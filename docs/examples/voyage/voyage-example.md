---
theme: ../../../voyage
title: 처음 만나는 지도 읽기
layout: cover
who: 쭈쌤
pose: wave
---

# 처음 만나는<br>지도 읽기

종이 한 장으로 길을 찾는 법

<!--
voyage 테마 예제 덱. 덱 헤더의 who 가 이 덱의 기본 강사 캐릭터이고, 쪽마다 pose(동작)만 적으면 선다.
장면은 art/scenes.ts 에서 만들어 setup/main.ts 로 넘긴다. 표지와 간지는 장면을 적지 않아도 테마가 그린다.
-->

---
layout: section
---

# #01<br>지도의 약속

---
scene: promises
pose: three
clicks: 3
---

## 1. 누구나 같은 뜻으로 읽는 약속

지도는 땅을 그대로 옮긴 그림이 아니다. 세 가지 약속을 알면 처음 보는 곳의 지도도 읽힌다.

<MapLabel x="222" y="446" at="1" d="0.4" size="32">방위</MapLabel>
<MapLabel x="582" y="446" at="2" d="0.4" size="32">축척</MapLabel>
<MapLabel x="942" y="446" at="3" d="0.4" size="32">기호</MapLabel>

<!--
세 가지 약속이 있습니다. [click] 어느 쪽이 북쪽인지 알려 주는 방위, [click] 얼마나 줄였는지 알려 주는 축척, [click] 산과 건물을 대신하는 기호입니다.
-->

---
scene: contour
clicks: 3
---

## 2. 높이를 그리는 등고선

등고선은 높이가 같은 곳을 이은 선이다.

<p v-click="1">옆에서 본 산과 견주면 선의 간격이 무엇을 뜻하는지 드러난다.</p>

<MapLabel x="340" y="250" size="24" tone="muted">위에서 본 산</MapLabel>
<MapLabel x="860" y="250" size="24" tone="muted" at="1">옆에서 본 산</MapLabel>
<MapLabel x="590" y="400" w="200" at="2" tone="sea">간격이 넓으면<br>완만한 길</MapLabel>
<MapLabel x="1130" y="400" w="230" at="3" tone="route">간격이 좁으면<br>가파른 길</MapLabel>

<!--
위에서 내려다본 산입니다. [click] 같은 산을 옆에서 보면 이렇습니다. [click] 선의 간격이 넓은 왼쪽은 완만하고, [click] 촘촘한 오른쪽은 가파릅니다.
-->

---

# 3. 길을 찾는 순서

<Timeline>
<li><b>지도 돌리기</b>나침반의 북쪽과 지도의 북쪽 맞추기</li>
<li><b>지금 자리</b>눈에 띄는 건물이나 봉우리 두 곳 찾기</li>
<li><b>거리 재기</b>축척으로 남은 거리 가늠하기</li>
<li class="now"><b>걷기</b>갈림길마다 지도와 풍경 견주기</li>
</Timeline>

<Callout kind="eli5">길을 잃었다면 마지막으로 자리를 확인한 곳까지 되돌아간다</Callout>

---
layout: cards
cols: 3
---

# 4. 쓰임에 따라 고르는 지도

<div>

#### 지형도

산과 강, 땅의 높낮이를 자세히 담는다.

- 등산과 답사
- 등고선과 기호

</div>
<div>

#### 노선도

거리와 방향을 버리고 이어진 순서만 남긴다.

- 지하철과 버스
- 갈아타는 곳

</div>
<div>

#### 해도

뱃길에 필요한 물의 깊이와 등대를 담는다.

- 항해와 낚시
- 수심과 암초

</div>

---
layout: section
who: 호쌤
pose: open
---

# #02<br>지도 들고<br>나가기

---
scene: scale
who: 호쌤
pose: up
clicks: 2
---

## 1. 같은 1cm에 담기는 거리

축척의 숫자가 커질수록 더 넓은 땅이 담기고, 하나하나는 작아진다.

<MapLabel x="202" y="548" size="28" tone="white">1:5,000</MapLabel>
<MapLabel x="202" y="586" size="22" tone="white">1cm가 50m</MapLabel>
<MapLabel x="542" y="548" size="28" tone="white" at="1">1:25,000</MapLabel>
<MapLabel x="542" y="586" size="22" tone="white" at="1">1cm가 250m</MapLabel>
<MapLabel x="882" y="548" size="28" tone="white" at="2">1:50,000</MapLabel>
<MapLabel x="882" y="586" size="22" tone="white" at="2">1cm가 500m</MapLabel>

<!--
1 대 5,000 지도에서는 1cm가 50m입니다. [click] 1 대 25,000 지도에서는 250m, [click] 1 대 50,000 지도에서는 500m입니다.
-->

---

# 2. 지도에서 4cm, 걸으면 얼마나

<HBar title="지도 위 4cm의 실제 거리 · 단위 m" :rows="[['1:5,000', 200], ['1:25,000', 1000], ['1:50,000', 2000, true]]" :max="2200" />

<Core>축척을 보지 않고 잰 길이는 거리가 아니다</Core>

---
paper: true
who: 호쌤
pose: good
clicks: 2
---

## 3. 가방에 넣을 세 가지

<img src="./img/pack-1.svg" alt="길을 표시한 종이 지도, 나침반, 등산화 손그림">
<img v-click src="./img/pack-2.svg" alt="">
<img v-click src="./img/pack-3.svg" alt="">

<!--
길을 미리 그려 둔 종이 지도, [click] 나침반, [click] 발에 익은 신발입니다.
-->

---
layout: cover
scene: end
pose: heart
poseX: 1110
---

# 이제 지도를<br>펼쳐 보세요

가까운 산책길부터 시작하는 지도 읽기

<Standee who="호쌤" pose="wave" x="900" y="32" h="370" shadow />
