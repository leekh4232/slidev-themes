---
theme: ../../onair
title: 양말 실종 사건
layout: cover
series: 양말 실종 사건
badge: 가상의 이야기
host: right
hostName: 진행자 토끼
talk: true
clicks: 1
head: ['우리 집에서\n**양말 한 짝**이 사라졌다', '범인은\n**집 안**에 있다']
---

<Chip kind="grn" dot>3분 생활 수사</Chip>

지어낸 집, 지어낸 숫자로 만든 예제 영상입니다

<!--
onair 테마 예제 덱. 처음부터 끝까지 이어지는 3분짜리 영상 한 편입니다(가상의 가족 · 가상의 수치).
→ 키를 한 번 누를 때마다 한 문장씩 읽습니다.

0. 안녕하세요. 오늘은 빨래만 하면 양말이 한 짝씩 사라지는 집의 이야기입니다.
1. 미리 말씀드리면, 범인은 집 안에 있습니다. 이 가족과 숫자는 모두 지어낸 것입니다.
-->

---
series: 양말 실종 사건
part: 1
label: 사건 접수
badge: 토요일 아침
clicks: 3
head: ['토요일 아침, 가족 채팅방', '또 *한 짝*이 없다', '서로 *모른다*고 한다', '이번 달만 *14짝*째']
bot: true
mood: ['', 'dots', 'sweat', 'alert']
botTag: 수사관
---

<Chat title="우리 가족" :right="'실종 ' + [12, 13, 13, 14][$clicks] + '짝'" :bar="[60, 75, 85, 100]" :msgs="[
  ['me', '내 빨간 양말 본 사람?', 0],
  ['ai', '한 짝은 건조대에 있던데', 0],
  ['me', '다른 한 짝이 없어', 1],
  ['ai', '...', 1, 2],
  ['ai', '나는 아니야. 세탁기한테 물어봐', 2],
  ['me', '회색 양말도 한 짝뿐이야', 3],
]">
<Win title="실종 목록" sub="이번 주" dot>
<ul>
<li>줄무늬 양말 왼쪽</li>
<li v-click="1">빨간 양말 오른쪽</li>
<li v-click="3" class="r">회색 양말 오른쪽</li>
</ul>
</Win>
<Stamp :at="3" :x="60" :y="300" kind="red" :rot="-8">정식 사건 접수</Stamp>
</Chat>

<Cursor :path="[[500, 455], [500, 455, true], [300, 300], [790, 190]]" />

<!--
0. 토요일 아침, 가족 채팅방에 메시지가 올라옵니다.
1. 빨간 양말이 한 짝뿐이라는 겁니다.
2. 다들 자기는 아니라고 합니다.
3. 회색 양말까지, 이번 달에만 벌써 열네 짝째입니다. 정식으로 사건을 접수합니다.
-->

---
series: 양말 실종 사건
part: 1
label: 용의자 셋
badge: 탐문 결과
---

## 양말이 지나가는 곳마다 <span class="hl">용의자</span>가 있다

<div class="g3">
<Card class="in" num="1" label="침실" title="침대 밑">

- 벗어 던진 양말이 굴러 들어감
- 손이 닿지 않아 아무도 안 봄

</Card>
<Card class="in d1" num="2" label="세탁실" title="세탁기 문 틈" kind="blu">

- 젖은 양말이 고무 틈에 낌
- 문을 열어도 잘 안 보임

</Card>
<Card class="in d2" num="3" label="옷장" title="바지 속" kind="amb">

> "저는 그냥<br>따라 들어갔을 뿐인데요"

</Card>
</div>

<Card class="in d3" label="공통점" title="눈높이 아래에 있고, 들여다봐야 보인다" kind="gray" />

<!--
양말이 지나가는 길을 따라가 보니 용의자가 셋 나왔습니다.
침대 밑, 세탁기 문 틈, 그리고 함께 빨았던 바지 속입니다.
-->

---
series: 양말 실종 사건
part: 2
label: 양말의 하루
clicks: 4
head: ['양말의 **하루**를 따라가 보자', '벗는 순간 *첫 번째 위기*', '세탁기에서 *두 번째 위기*', '널고 개는 사이 *세 번째 위기*', '서랍까지 오는 길에 **위기가 세 번**']
camera: ['1', '1.45 15% 45%', '1.45 48% 45%', '1.3 80% 50%', '1']
---

<Flow
  :nodes="[
    { id: 'off', x: 120, y: 230, label: '벗기', sub: '침실 · 거실' },
    { id: 'bag', x: 320, y: 230, label: '바구니', sub: '빨래 모으기', at: 1, w: 150 },
    { id: 'wash', x: 520, y: 230, label: '세탁기', sub: '돌리기', at: 2, w: 150 },
    { id: 'dry', x: 710, y: 130, label: '건조대', sub: '널어 말리기', at: 3, w: 150 },
    { id: 'fold', x: 710, y: 330, label: '개기', sub: '짝 맞추기', at: 3, w: 150 },
    { id: 'box', x: 900, y: 230, label: '서랍', sub: '도착', at: 4, w: 140, icon: 'none', tag: '목적지' },
  ]"
  :edges="[['off', 'bag'], ['bag', 'wash'], ['wash', 'dry'], ['dry', 'fold', 'both'], ['dry', 'box'], ['fold', 'box']]"
  :active="['off', 'off,bag', 'wash', 'dry,fold', 'box']"
  :pops="[
    { near: 'off', at: 1, kind: 'text', text: '침대 밑으로', dx: -50 },
    { near: 'wash', at: 2, kind: 'text', text: '문 틈에', dx: -30 },
    { near: 'fold', at: 3, kind: 'check', dx: -50 },
  ]" />

<Cursor :path="[[160, 265, true], [130, 320, true], [530, 320, true], [720, 365, true], [910, 265, true]]" />
<Stamp :at="4" :x="380" :y="410" :rot="-4">위기 세 번 확인</Stamp>

<!--
0. 양말 한 짝이 하루 동안 다니는 길입니다.
1. 벗는 순간이 첫 번째 위기입니다. 바구니에 못 들어가면 침대 밑으로 갑니다.
2. 세탁기에서는 문 틈에 낍니다.
3. 널고 개는 사이에 짝이 갈라집니다.
4. 서랍에 도착하기까지 위기가 세 번 있습니다.
-->

---
layout: video
series: 양말 실종 사건
part: 2
label: 현장 영상
badge: 재연 화면
clip: /clips/onair-demo.mp4
start: 0
end: 8
loop: false
clicks: 2
head: ['바닥에 쏟아 놓고 **짝**을 맞춰 보면', '네 켤레는 *금방* 맞지만', '*한 짝*은 끝까지 혼자다']
title: 양말 아홉 짝의 짝 맞추기
note: 이 예제를 위해 그린 애니메이션입니다
tag: 8초
tagTop: 재연
---

<Cursor :path="[[640, 600], [300, 360, true], [1066, 360, true]]" />
<Stamp :at="2" :x="930" :y="150" kind="red">짝 없음</Stamp>

<!--
0. 남은 양말을 바닥에 쏟아 놓고 짝을 맞춰 봤습니다.
1. 네 켤레는 금방 맞습니다.
2. 그런데 빨간 양말 한 짝은 끝까지 혼자 남습니다.
-->

---
series: 양말 실종 사건
part: 2
label: 장면 분석
badge: 다시 보기
---

<div class="row fill">
<Clip class="in" src="/clips/onair-demo.mp4" contain :start="4" :end="8" title="짝이 갈라지는 순간" note="4초부터 8초까지 되풀이" tag="1짝" tag-top="남은 양말" />
<div class="col" style="flex: .6; gap: 14px">
<Card class="in d1" num="1" title="색으로 먼저 모은다">같은 색끼리 모으면 짝이 보인다</Card>
<Card class="in d2" num="2" title="남은 것을 센다" kind="blu">홀수로 남으면 한 짝이 빠진 것</Card>
<Card class="in d3" num="3" title="지나온 길을 되짚는다" kind="amb">바구니 → 세탁기 → 건조대 순서</Card>
</div>
</div>

<!--
다시 보면 순서가 있습니다.
색으로 모으고, 남은 것을 세고, 양말이 지나온 길을 거꾸로 되짚습니다.
-->

---
series: 양말 실종 사건
part: 3
label: 발견 장소
badge: 한 달 14짝
clicks: 1
head: ['되짚어 찾은 **14짝**이 있던 자리', '*침대 밑*이 가장 많았다']
board: false
---

<Bars class="in" :max="6" :rows="[
  ['침대 밑', 5, '5짝', 'on', '침실'],
  ['세탁기 문 틈', 4, '4짝', 'blu', '세탁실'],
  ['바지 속', 3, '3짝', 'amb', '옷장'],
  ['소파 틈', 2, '2짝', 'gray', '거실'],
]" />

<div class="g3">
<Stat class="in d1" top="찾은 양말" v="14짝" sub="이번 달 사라진 양말 전부" />
<Stat class="in d2" top="가장 먼 곳" v="소파 틈" kind="gray" sub="쿠션을 들어내야 보임" />
<Stat v-click="1" top="침실에서 나온 양말" v="5짝" kind="red" sub="전체의 3분의 1 이상" />
</div>

<p class="sm mute">지어낸 집의 지어낸 숫자입니다</p>

<!--
0. 그렇게 찾아낸 열네 짝입니다.
1. 침대 밑이 다섯 짝으로 가장 많았습니다.
-->

---
series: 양말 실종 사건
part: 3
label: 역할 나누기
badge: 가족회의
host: right
hostName: 진행자 토끼
talk: true
clicks: 5
head: ['가족회의를 열었다', '구역을 **한 명씩** 맡는다']
---

<Flow
  :nodes="[
    { id: 'boss', x: 500, y: 100, label: '양말 반장', sub: '짝 맞추기 확인', tag: '매주 교대', w: 200, icon: 'bot' },
    { id: 'a', x: 140, y: 340, label: '침실', sub: '침대 밑', at: 1, ghost: true },
    { id: 'b', x: 380, y: 340, label: '세탁실', sub: '문 틈', at: 2, ghost: true },
    { id: 'c', x: 620, y: 340, label: '옷장', sub: '바지 속', at: 3, ghost: true },
    { id: 'd', x: 860, y: 340, label: '거실', sub: '소파 틈', at: 4, ghost: true },
  ]"
  :edges="[['boss', 'a', 'v'], ['boss', 'b', 'v'], ['boss', 'c', 'v'], ['boss', 'd', 'v']]"
  :active="['boss', 'a', 'b', 'c', 'd', 'boss']" />

<Cursor :path="[[720, 140], [180, 375, true], [420, 375, true], [660, 375, true], [900, 375, true], [560, 130, true]]" />
<Stamp :at="5" :x="650" :y="40">담당 정하기 끝</Stamp>

<!--
0. 장소를 알았으니 가족회의를 열었습니다.
1. 침실은 첫째가 맡습니다.
2. 세탁실은 아빠,
3. 옷장은 엄마,
4. 거실은 막내입니다.
5. 양말 반장은 매주 돌아가며 짝을 확인합니다.
-->

---
series: 양말 실종 사건
part: 3
label: 토요일 빨래 순서
clicks: 3
head: ['토요일 오전을 이렇게 나눴다', '돌리기 **전에** 구역부터 확인', '널면서 **짝끼리** 나란히', '갤 때 *남은 짝*을 센다']
---

<Gantt title="토요일 오전" :legend="[['빨래', 'grn'], ['양말 확인', 'red']]" :now="[4, 24, 66, 94]" :rows="[
  ['침실 · 거실', [[0, 12, '모으기', 'soft', 0], [13, 24, '틈 확인', 'red', 1]]],
  ['세탁기', [[25, 56, '돌리기', 'grn', 1], [57, 66, '문 틈', 'red', 2]]],
  ['건조대', [[60, 88, '짝끼리 널기', 'grn', 2]]],
  ['서랍', [[88, 100, '세기', 'red', 3]]],
]" />

<Cursor :path="[[500, 470], [325, 190, true], [650, 300, true], [905, 415, true]]" />
<Stamp :at="3" :x="720" :y="18">확인은 세 번만</Stamp>

<!--
0. 토요일 오전 빨래 순서입니다.
1. 세탁기를 돌리기 전에 침대 밑과 소파 틈부터 봅니다.
2. 다 돌면 문 틈을 보고, 널 때 짝끼리 나란히 넙니다.
3. 갤 때 남은 짝을 셉니다. 확인은 딱 세 번입니다.
-->

---
series: 양말 실종 사건
part: 4
label: 한 달 뒤
clicks: 2
head: ['규칙을 정하기 전 한 달', '규칙을 정한 뒤 한 달', '14짝에서 **3짝**으로']
bot: true
mood: ['sad', '', 'happy']
botTag: 수사관
---

<Win title="규칙 전" sub="한 달" right="가상의 수치" :x="60" :y="110" :w="420">
<div class="big r">14짝</div>
<p class="sm">어디로 갔는지 아무도 모름</p>
</Win>
<Win title="규칙 후" sub="한 달" right="가상의 수치" dark :at="1" :x="520" :y="110" :w="420">
<div class="big g">3짝</div>
<p class="sm">세 짝 모두 그날 안에 찾음</p>
</Win>
<Stamp :at="2" :x="430" :y="360" :rot="-4">사건 해결</Stamp>

<!--
0. 규칙을 정하기 전에는 한 달에 열네 짝이 사라졌습니다.
1. 규칙을 정한 뒤에는 세 짝입니다.
2. 그 세 짝도 그날 바로 찾았습니다. 사건 해결입니다.
-->

---
series: 양말 실종 사건
part: 4
label: 숫자로 정리
badge: 가상의 수치
---

<div class="row" style="flex: 1.15">
<Stat class="in" glow big top="한 달 동안 사라진 양말" v="14 → 3짝" sub="찾지 못한 양말은 0짝" />
</div>
<div class="g3" style="flex: 1">
<Stat class="in d1" top="확인 횟수" v="3번" kind="blu" sub="돌리기 전 · 널 때 · 갤 때" />
<Stat class="in d2" top="더 들인 시간" v="5분" kind="amb" sub="빨래 한 번에" />
<Stat class="in d3" top="새로 산 양말" v="0켤레" kind="gray" sub="짝이 돌아와서" />
</div>

<!--
빨래 한 번에 오 분, 확인 세 번. 양말은 한 켤레도 새로 사지 않았습니다.
-->

---
series: 양말 실종 사건
part: 4
label: 방법 비교
---

## 우리 집에 맞는 방법 고르기

| 방법 | 준비물 | 걸리는 시간 | 어울리는 집 |
|:--|:--|:--|:--|
| 세 번 확인하기 | 없음 | 빨래마다 5분 | <span class="grn">식구가 여럿인 집</span> |
| 양말 집게로 묶기 | 집게 | 벗을 때 5초 | <span class="blu">집게를 잊지 않는 집</span> |
| 빨래망에 모으기 | 빨래망 | 벗을 때 5초 | <span class="amb">세탁기 틈이 문제인 집</span> |
| 같은 양말만 사기 | 새 양말 | 처음 한 번 | <span class="mute">짝 맞추기가 싫은 집</span> |

<p class="sm mute">이야기 속 가족이 정리한 표입니다</p>

<!--
다른 방법도 있습니다. 집게로 묶거나, 빨래망에 모으거나, 아예 같은 양말만 살 수도 있습니다.
-->

---
series: 양말 실종 사건
part: 4
label: 진행자 한마디
host: left
hostName: 진행자 토끼
talk: true
---

<Card class="in fill" label="한 줄 정리" title="양말은 사라지지 않는다. 덜 본 곳에 있을 뿐이다" glow>

> "범인을 찾지 말고<br>지나온 길을 되짚어 보세요"

물건이 없어졌을 때 먼저 할 일은 **지나온 순서**를 적어 보는 것입니다. 순서가 보이면 확인할 곳은 몇 군데로 줄어듭니다.

</Card>

<!--
양말은 사라지지 않습니다. 덜 본 곳에 있을 뿐입니다.
무언가 없어졌을 때는 범인을 찾기보다 지나온 길을 되짚어 보세요.
-->

---
layout: cover
title: 마무리
clicks: 1
head: ['여러분 집의 **양말 도둑**은', '댓글로 **제보**해 주세요']
bot: true
mood: ['talk', 'happy']
botTag: 수사관
---

<p>다음 영상: 리모컨 실종 사건</p>

<!--
0. 여러분 집에서는 양말이 어디에 숨어 있었나요.
1. 댓글로 제보해 주세요. 다음 사건은 사라진 리모컨입니다.
-->
