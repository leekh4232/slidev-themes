---
theme: ../../seoga
title: 겨울밤 이야기 · 언덕 위 헌책방
layout: cover
eyebrow: 겨울밤 이야기
footer: 가상의 이야기 / 예제 덱
defaults:
  bar: false   # part 를 색으로만 쓰는 덱이라 상단 바를 끈다
---

<!--
seoga 테마 예제 덱 (가상의 이야기). 표지 · 간지 · 카드형 같은 보통 쪽과 책 쪽(Night · Shelf · Reading · Moves)을 함께 쓴다.
책 쪽의 그림은 그 쪽의 <script setup> 에서 import 한다. 책 그림(img/seoga/page · cover)은 tools/book_art.py 로 구웠다.
헤더 옵션: sidebar(기본 끔) · colorMode(기본 dark) · pageNumber · talkBar(둘 다 기본 끔) · exportDark · fontScale · manuscript
-->

# 언덕 위<br>**헌책방**

눈 오는 밤, 문을 닫기 전에 펼친 책 두 권

---

<Night art="study" :top="128" :moves="[{ kind: 'dust', inside: '905 232, 946 240, 856 458, 735 462', count: 34 }, { kind: 'glow', at: [1172, 392, 150] }]">
<div class="u-night-name">열두 번째 밤</div>
<div class="u-brand">헌책방</div>
<div class="u-date">눈 오는 저녁 여덟 시</div>
<div class="u-subtitle"><div>주인이 자리를 비운 사이</div><div>책장이 먼저 말을 걸었습니다</div></div>
</Night>

<!--
언덕 위 헌책방에는 눈 오는 밤에만 켜지는 등불이 있습니다. 주인이 난로에 넣을 장작을 가지러 간 사이, 손님 하나가 책장 앞에 섰습니다.
-->

---
layout: cards
cols: 3
---

# 책방에서 **지키는 것**

<div class="py">

#### 천천히 고르기
<span class="hl">표지가 아니라 첫 장</span>을 보고 정한다

- 한 번에 한 권만 꺼내기
- 꺼낸 자리에 나뭇잎 꽂기

</div>
<div class="ai">

#### 조용히 읽기
난로 옆 의자는 <span class="hl ai">먼저 온 사람</span>의 자리

- 소리 내어 읽을 때는 창가에서
- 찻잔은 책에서 한 뼘 떨어뜨리기

</div>
<div class="ok">

#### 제자리에 두기
읽은 책에는 한 줄을 남긴다

- 연필로만 쓰기
- 이름 대신 날짜 적기

</div>

---
clicks: 1
---

<script setup>
import library from './img/seoga/cover/library.webp'
import greenhouse from './img/seoga/cover/greenhouse.webp'
import yard from './img/seoga/cover/yard.webp'
import cafe from './img/seoga/cover/cafe.webp'
import gallery from './img/seoga/cover/gallery.webp'

const books = [[library, '오래된 책장', 50], [greenhouse, '유리 온실', 50], [yard, '눈사람', 40], [cafe, '따뜻한 잔', 45], [gallery, '작은 액자', 50]]
</script>

<Shelf words="오늘 밤 펼칠 책을 골라 주세요" :books="books" />

<!--
책장에는 이름 없는 책 다섯 권이 꽂혀 있습니다. 손님은 그림만 보고 두 권을 고르기로 합니다.

[click] 먼저 첫 번째 책, 그다음은 두 번째 책입니다.
-->

---
layout: section
eyebrow: 첫 번째 책
part: 1
---

# 오래된 책장

이미 읽은 책을 다시 펼치는 이야기

---
clicks: 5
---

<script setup>
import library from './img/seoga/page/library.webp'
import bookmark from './img/seoga/item/bookmark.svg'
</script>

<Reading
  volume="第一卷" title="오래된 책장" :art="library"
  verse="다 읽은 줄 알았던 책에서 / 처음 보는 문장이 나옵니다"
  source="『논어』 「위정」에서 온 말" hanja="溫故知新" sounds="온고지신"
  news="접어 둔 계획을 / 다시 꺼낼 기회"
  caution="지난 방식만 / 고집하지 않기"
  :item="bookmark" item-name="붉은 책갈피"
  last="“다시 읽는 / 사람에게는 / 새 책입니다.”"
  :moves="[{ kind: 'dust', inside: '170 45, 615 45, 622 600, 105 605', count: 34 }]"
/>

<!--
첫 번째 책을 펼치자 색색의 책이 꽂힌 책장이 나옵니다. 손님이 어릴 때 다니던 도서관과 닮았습니다.

[click] 『논어』 「위정」의 원문은 ‘溫故而知新’입니다. 옛것을 익혀 새것을 안다는 뜻이고, 흔히 네 글자로 줄여 씁니다.

[click] 여기서부터는 지어낸 풀이입니다. 접어 둔 계획을 다시 꺼낼 기회가 온다고 적혀 있습니다.

[click] 다만 지난번과 똑같이 할 필요는 없습니다.

[click] 책 사이에 붉은 책갈피가 끼워져 있습니다.

[click] 다시 읽는 사람에게는 새 책입니다.
-->

---
part: 1
eyebrow: 글자 풀이
source: 『논어』 「위정」 / 글자의 뜻은 자전의 대표 뜻
---

# 네 글자를 **하나씩** 읽기

| 글자 | 소리 | 뜻 | 이야기 속 장면 |
|:--|:--|:--|:--|
| <span class="hanja">溫</span> | 온 | 따뜻하다, 익히다 | 난로 옆에서 책을 펼침 |
| <span class="hanja">故</span> | 고 | 옛, 연고 | 어릴 때 다니던 도서관 |
| <span class="hanja">知</span> | 지 | 알다 | 밑줄 친 까닭이 떠오름 |
| <span class="hanja">新</span> | 신 | 새롭다 | 처음 보는 문장 |

<Kicker>원문은 가운데에 而를 넣은 다섯 글자, <span class="hanja">溫故而知新</span></Kicker>

---
part: 1
eyebrow: 창밖의 마당
---

<script setup>
import yard from './img/seoga/cover/yard.webp'
</script>

# 그 사이 **눈은 계속 내리고**

<Grid cols="380px 1fr" gap="44">
<div style="position:relative; height:437px; overflow:hidden; border-radius:var(--radius)">
<img :src="yard" alt="눈 쌓인 마당의 눈사람" style="position:absolute; inset:0; width:100%; height:100%; object-fit:cover">
<Moves :moves="[{ kind: 'snow', inside: '0 0, 380 0, 380 437, 0 437', count: 40 }]" />
</div>
<div>

장작을 안고 돌아온 주인이 문 앞에서 눈을 털었다. 손님은 책을 덮지 않은 채 한 권을 더 읽어도 되는지 물었다.

<Quote from="책방 주인">눈이 그칠 때까지는 문을 닫지 않아요</Quote>

</div>
</Grid>

---
layout: section
eyebrow: 두 번째 책
part: 2
---

# 유리 온실

서로 다른 것이 한 지붕 아래 자라는 이야기

---
clicks: 5
---

<script setup>
import greenhouse from './img/seoga/page/greenhouse.webp'
import teacups from './img/seoga/item/teacups.svg'
</script>

<Reading
  volume="第二卷" title="유리 온실" :art="greenhouse"
  verse="눈 덮인 지붕 아래에서 / 저마다 다른 잎이 자랍니다"
  source="『논어』 「자로」" hanja="和而不同" sounds="화이부동"
  news="생각이 다른 사람과 / 함께 할 일"
  caution="맞추느라 / 내 뜻을 지우지 않기"
  :item="teacups" item-name="모양이 다른 찻잔 두 개"
  last="“같지 않아도 / 함께 따뜻할 / 수 있습니다.”"
  :moves="[{ kind: 'snow', inside: '170 45, 615 45, 622 600, 105 605' }]"
/>

<!--
두 번째 책에는 눈 속의 온실이 그려져 있습니다.

[click] 『논어』 「자로」의 ‘君子和而不同’에서 온 네 글자입니다. 어울리되 똑같아지지는 않는다는 뜻입니다.

[click] 여기서부터는 지어낸 풀이입니다. 생각이 다른 사람과 함께 할 일이 생긴다고 적혀 있습니다.

[click] 맞추려고 자기 뜻을 지울 필요는 없습니다.

[click] 온실 탁자 위에는 모양이 다른 찻잔 두 개가 놓여 있습니다.

[click] 같지 않아도 함께 따뜻할 수 있습니다.
-->

---
part: 2
eyebrow: 책방 장부
source: 헌책방 장부 (가상의 수치)
---

# 눈 오는 날에 **더 오래 머문다**

<Grid cols="3">
<Stat n="48" unit="분" label="눈 오는 날" :fill="80" scale="60분">맑은 날의 두 배</Stat>
<Stat n="24" unit="분" label="맑은 날" :fill="40" scale="60분">대부분 한 권만 봄</Stat>
<Stat n="2" unit="권" label="다시 꺼낸 책" :fill="40" scale="5권">오늘 밤의 기록</Stat>
</Grid>

<HBar title="손님이 앉은 자리 · 단위 명" :rows="[['난로 옆', 18, true], ['창가', 11], ['책장 앞 바닥', 7], ['계단', 3]]" :max="20" />

---
part: 2
eyebrow: 문 닫는 순서
---

# 책방의 **마지막 십 분**

<Flow>
<li><b>차 치우기</b>찻잔 두 개 씻기</li>
<li><b>책 꽂기</b>나뭇잎 꽂은 자리로</li>
<li><b>난로 끄기</b>재를 덮고 문 닫기</li>
<li><b>등불 끄기</b>눈이 그친 뒤에</li>
</Flow>

<Callout kind="tip">

책에 남긴 한 줄은 **연필**로 쓴다. 다음 사람이 이어 쓸 수 있다.

</Callout>

<Core>오늘 고른 두 권은 창가 자리에 그대로 남겨 두었다</Core>

---

<Night art="closed" :top="190" :moves="[{ kind: 'glow', at: [1152, 305, 190] }]">
<div class="u-end-title">언덕 위 헌책방</div>
<div class="u-end-line"><div>책을 덮어도</div><div>등불은 조금 더 켜 둡니다</div></div>
<div class="u-end-source">네 글자의 출처 『논어』 「위정」 · 「자로」, 이야기는 지어낸 것</div>
</Night>

<!--
눈이 그쳤습니다. 손님은 책 두 권을 제자리에 꽂고 언덕을 내려갔습니다.
-->
