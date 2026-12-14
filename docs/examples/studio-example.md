---
theme: ../../studio
title: 노바 3 출시 정리
layout: cover
series: NOVA 3
badge: 2026.12 업데이트
host: right
hostName: 진행자 토끼
talk: true
---

<!--
studio 테마 예제 덱 (가상의 회사 · 가상의 모델 · 가상의 수치).
쪽 프런트매터: series · part · label · badge(상단 바) · host: right | left(진행자 칸) · hostSrc · hostName · talk
레이아웃: cover · default · video(동영상 한 쪽 가득: clip · start · end · muted · title · note · tag · tagTop)
컴포넌트: Card · Stat · Bars · Clip · Host · Chip
클래스: row · col · g2 · g3 · g4 · fill · hl · grn · amb · blu · red · mute · mono · sm · in · d1~d5
-->

<Chip kind="grn" dot class="in">새 모델 발표</Chip>

# 노바 3 출시!<br><span class="grn">사용량 3배</span>

가상의 회사 루멘랩스가 낸 새 모델을 8분에 정리합니다

---
series: NOVA 3
part: 1
label: 발표 직후 반응
badge: 커뮤니티
---

<div class="g3">
<Card class="in" label="공식 발표" title="노바 2.5 대비 개선">

- 긴 작업을 끊지 않고 이어 감
- 영상 · 소리를 함께 이해
- 가격은 그대로

</Card>
<Card class="in d1" label="개발자 반응" title="첫날 사용 후기" kind="blu">

> "드디어 하루 종일<br>맡겨 둘 수 있겠다"

</Card>
<Card class="in d2" label="비교 리뷰" title="경쟁 모델과 비교" kind="amb">

> "속도는 비슷하고<br>값은 절반"

</Card>
</div>

---
series: NOVA 3
part: 2
label: 공식 벤치마크
badge: 루멘랩스 발표 기준
---

## 경쟁 모델 대비 점수와 작업당 비용

<Bars class="in" :max="90" :rows="[
  ['노바 3', 84.6, '84.6', 'on', '$0.42 / 작업'],
  ['노바 2.5', 71.2, '71.2', '', '$0.40 / 작업'],
  ['경쟁 모델 A', 79.8, '79.8', 'gray', '$0.95 / 작업'],
  ['경쟁 모델 B', 76.1, '76.1', 'gray', '$0.71 / 작업'],
  ['경쟁 모델 C', 68.4, '68.4', 'gray', '$0.33 / 작업'],
]" />

<p class="sm mute">점수는 코딩 · 터미널 · 문서 작업 평균(가상의 수치)</p>

---
layout: video
series: NOVA 3
part: 3
label: 시연 영상
clip: /clips/studio-demo.mp4
start: 0
end: 6
title: 화면 녹화 한 편으로 규칙을 찾아낸 시연
note: 셀의 움직임만 보고 다음 장면을 예측했습니다
tag: 비용 1/20
tagTop: API 기준
---

---
series: NOVA 3
part: 3
label: 영상 이해
badge: 시연
---

<div class="row fill">
<Clip class="in" src="/clips/studio-demo.mp4" :start="2" :end="7" title="입력: 8초짜리 화면 녹화" />
<div class="col" style="flex: .8">
<Card class="in d1" num="1" title="장면을 프레임으로 나눔">초당 24장을 받아 움직임을 추적</Card>
<Card class="in d2" num="2" title="규칙을 문장으로 설명" kind="blu">이웃이 셋이면 살아남는다</Card>
<Card class="in d3" num="3" title="다음 장면을 그려 냄" kind="amb">정답과 97% 일치</Card>
</div>
</div>

---
series: NOVA 3
part: 4
label: 사용량과 가격
badge: 요금제
---

<div class="row" style="flex: 1.1">
<Stat class="in" glow big top="ULTRA + FAST 1.5X 풀가동 소모량" v="겨우 2%" kind="amb" sub="3D 게임 한 편을 만드는 동안 쓴 양" />
</div>
<div class="g3" style="flex: 1">
<Stat class="in d1" top="구독 사용량" v="3배" sub="노바 2.5 대비" />
<Stat class="in d2" top="응답 속도" v="+25%" kind="blu" sub="같은 요금제 기준" />
<Stat class="in d3" top="API 가격(100만 토큰)" v="$8 · $40" kind="gray" sub="입력 · 출력" />
</div>

---
series: NOVA 3
part: 5
label: 새로 생긴 기능
badge: 4가지
---

## 시키지 않았는데 <span class="hl">스스로</span> 기획 · 제작 · 검수까지

<div class="g4">
<Card class="in" num="1" title="장시간 작업">밤새 이어지는 작업을 스스로 쪼개고 이어 갑니다</Card>
<Card class="in d1" num="2" title="3D 제작" kind="blu">설명만으로 움직이는 장면을 만듭니다</Card>
<Card class="in d2" num="3" title="영상 · 소리" kind="amb">녹화 화면과 목소리를 함께 읽습니다</Card>
<Card class="in d3" num="4" title="스스로 검수" kind="red">결과를 다시 돌려 보고 고칩니다</Card>
</div>

---
series: NOVA 3
part: 6
label: 이번엔 진짜 믿어도 돼?
badge: 진행자 한마디
host: right
hostName: 진행자 토끼
talk: true
---

<Card class="in fill" label="한 줄 정리" title="새 휴대폰이 옛 휴대폰보다 좋은 건 당연하다!" glow>

> "매번 역대 최고라면서, 이번엔 진짜 믿어도 돼?"

새 모델이 늘 '역대 최고'인 건 당연한 일입니다. 중요한 건 **내 작업에서** 얼마나 나아졌는지, 그리고 그 값을 낼 만한지입니다.

</Card>

---
series: NOVA 3
part: 7
label: 요금제별 정리
---

## 어떤 요금제에서 얼마나 쓸 수 있나

| 요금제 | 노바 2.5 | 노바 3 | 바뀐 점 |
|:--|:--|:--|:--|
| 무료 | 하루 10회 | 하루 10회 | <span class="mute">같음</span> |
| 플러스 | 주 200회 | 주 600회 | <span class="grn">3배</span> |
| 프로 | 무제한* | 무제한* | <span class="grn">빠른 모드 추가</span> |
| 팀 | 주 300회 | 주 900회 | <span class="grn">3배</span> |

<p class="sm mute">* 공정 사용 정책 적용 · 가상의 요금제</p>

---
layout: cover
series: NOVA 3
badge: 주말 챌린지
host: left
hostName: 진행자 토끼
talk: true
---

<Chip kind="amb" dot class="in">이번 주말에 해 볼 것</Chip>

## 프롬프트 한 줄로<br><span class="grn">게임 하나</span> 만들어 보기

결과는 댓글로 남겨 주세요 · 다음 영상에서 소개합니다
