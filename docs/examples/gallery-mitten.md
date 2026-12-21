---
theme: ../../mitten
title: mitten 컴포넌트 갤러리
sidebar: false
colorMode: light
---

<!-- tools/gallery.py 가 만든 파일. 고치려면 그 도구의 사용 예를 고친 뒤 다시 만든다 -->

# mitten


---

<Agenda>
<Item part="1" title="배포 파이프라인">자동화 전후, 배포 주기와 실패율</Item>
<Item part="2" title="코드 리뷰">리뷰 대기 시간과 리뷰어 분포</Item>
</Agenda>

---
bars:
  labels: ['7월', '8월', '9월']
  max: 60
  unit: 시간
  groups:
    - { name: web, legend: web 리뷰 대기, values: [52, 31, 18] }
    - { name: mobile, legend: mobile 리뷰 대기, values: [null, 58, 49] }
---

<Bars v-bind="$frontmatter.bars" />

---

<BeforeAfter>
<Side from k="before" v="빨리 끄기">복구 시간만 재고 끝<br>같은 장애가 다음 달에 또 난다</Side>
<Side to k="after" v="다시 안 나게">포스트모템 액션 아이템을 추적<br>재발 건수를 지표로 본다</Side>
</BeforeAfter>

---

<Branch src="알림 184건">
<Card k="01" t="자동 복구 가능">재시도로 해결</Card>
<Card k="02" t="정보성">일일 요약으로 묶는다</Card>
<Card k="03" t="즉시 대응">온콜에게만 보낸다</Card>
</Branch>

---

<Callout kind="eli5">상자에 이름표를 붙여 두면 이름만으로 찾을 수 있다</Callout>

<Callout kind="warn" title="자주 틀리는 것">글자와 숫자는 더할 수 없다</Callout>

---

<Card lg acc k="why it matters" t="리뷰가 빨라진 이유">

테스트가 있으면 리뷰어가 직접 돌려 보지 않아도 된다

</Card>

---

<p><Chip color="ai">자료형</Chip> int · float · str · <Chip kind="fill">함수</Chip> type()</p>

<p><Chip kind="outline" color="ink">필수</Chip> <Chip kind="dashed" color="muted">선택</Chip></p>

---

<Core>값에 이름표를 붙이면, 이름만으로 값을 꺼내 쓴다</Core>

---
eras:
  ticks: ["1950's", "1960's", "1970's", "1980's", "1990's", "2000's", "2010's", "2020's"]
  height: 320
  step: 56
  layers:
    - { title: Artificial<br>Intelligence, from: 0, items: [Rule-Based Systems, Computer Vision] }
    - { title: Machine<br>Learning, from: 3, items: [Supervised Learning, Unsupervised Learning] }
    - { title: Deep<br>Learning, from: 6, items: ['ANN, CNN, RNN'] }
---

<Eras v-bind="$frontmatter.eras" />

---

<Figure h="380" caption="표지 그림">
<img src="./img/jussam-cover.jpg" alt="표지 그림" />
</Figure>

---

<Flow color="ok">
<li>📥<b>수집</b>관찰 · 설문 · 실험</li>
<li>🧮<b>요약</b>표 · 그래프 · 통계량</li>
<li>🔍<b>분석</b>추론 · 예측</li>
</Flow>

---

<Formula :tokens="['자동화', '×', '가시성', '×', '0', '=', '0']" note="하나라도 0이면 결과도 0" />

---

<Funnel title="분기 장애 처리 단계 · 건수" :rows="[['알림 발생', '184', 100], ['사람이 확인', '61', 72], ['장애로 분류', '12', 46], ['포스트모템', '5', 30]]" />

---

<Gauge :value="91" label="자동 배포 비율" note="수동 배포는 핫픽스뿐" />

---

<Grid cols="2" gap="18">
<Card acc k="web" t="리뷰어 쏠림">리뷰의 70%가 두 사람에게 몰린다</Card>
<Card acc k="mobile" t="큰 PR">PR 평균 900줄, 리뷰 대기 2.5일</Card>
</Grid>

---

<HBar title="운영 시간 중 비중 · 단위 %" :rows="[['알림 확인', 18.5, true], ['배포 작업', 6.2], ['장애 대응', 11.8]]" :max="25" />

---
layout: cover
mesh: soft
---

<Hero n="42" unit="회" caption="7월 11회 → 9월 42회">

## 한 달 배포 횟수, 세 달 만에 네 배

</Hero>

---

<NumList>
<Item title="PR은 400줄 이하">넘으면 자동으로 분할 요청 코멘트</Item>
</NumList>

---

<Kicker>알림 확인이 배포 작업의 세 배</Kicker>

<Kicker muted>규칙보다 먼저, 기다리는 시간이 보이게 만든다</Kicker>

---

<Meter label="서비스 저장소" value="64%" :fill="64" scale="전체 100%" foot="분기 초 41%" />
<Meter label="라이브러리 저장소" value="83%" :fill="83" scale="전체 100%" foot="분기 초 70%" />

---

<Mul>
<Card lg acc k="axis 01" t="자동화">사람이 반복하는 일을 없앤다</Card>
<Card lg acc k="axis 02" t="가시성">보이지 않으면 고칠 수 없다</Card>
<Card lg acc k="axis 03" t="규칙">PR 크기 · 리뷰 배정</Card>
</Mul>

---
nodemap:
  w: 600
  h: 200
  height: 300
  nodes:
    - { label: 알림, x: 0, y: 70, w: 120, h: 60, kind: term }
    - { label: 분류, x: 240, y: 70, w: 120, h: 60 }
    - { label: 대응, x: 480, y: 70, w: 120, h: 60, kind: io }
  edges: ['M120,100 L240,100', 'M360,100 L480,100']
---

<NodeMap v-bind="$frontmatter.nodemap" />

---

<Note>참고 · 설문 응답 31명, 주 단위 자기 보고 기준<br>회의 시간은 캘린더 집계와 10% 안팎 차이</Note>

---

<NumList>
<Item title="PR은 400줄 이하">넘으면 자동으로 분할 요청 코멘트</Item>
<Item title="리뷰어 자동 배정">최근 2주 리뷰 수가 적은 사람부터</Item>
</NumList>

---

<Output>
하늘님은 20살
</Output>

<Output label="오류">
TypeError: can only concatenate str (not "int") to str
</Output>

---

<Prompt>

````text
변수 이름을 지을 때 지켜야 할 규칙 3가지를
초등학생도 이해할 수 있게 설명해 줘.
````

</Prompt>

---
roadmap:
  stages: ['계획', '개발', '리뷰', '배포']
  bands:
    - { label: 개발팀, from: 0, to: 2.4, row: 1 }
    - { label: 플랫폼팀, from: 2.4, to: 4, row: 1 }
  rows:
    - { label: 설계 문서, from: 0, to: 1 }
    - { label: 자동 테스트, from: 1, to: 4 }
---

<Roadmap v-bind="$frontmatter.roadmap" />

---

<BeforeAfter>
<Side from k="before" v="빨리 끄기">복구 시간만 재고 끝</Side>
<Side to k="after" v="다시 안 나게">재발 건수를 지표로 본다</Side>
</BeforeAfter>

---

<Slope k="deploy frequency" t="주당 배포 횟수" :from="['7월', 3]" :to="['9월', 11]" :max="12" unit="회" />

---

<Grid cols="3">
<Stat n="42" unit="회" label="9월 배포 횟수" :fill="84" :mark="50" scale="50회" />
<Stat n="2.1" unit="%" label="배포 실패율" :fill="21" scale="10%" />
<Stat n="40" unit="분" label="핫픽스 리드타임" :fill="33" scale="2시간" />
</Grid>

---

<Steps color="py">
<li>이름과 나이를 변수에 넣는다</li>
<li>f-문자열로 한 줄을 만든다</li>
<li><code>print()</code> 로 출력한다</li>
</Steps>

---

<Grid cols="3" gap="12">
<Tile tag="입력" title="값 하나" kind="soft">age = 20 처럼 = 로 넣는다</Tile>
<Tile tag="변환" title="이름표 붙이기" kind="fill" color="ai">변수 이름으로 값을 꺼낸다</Tile>
<Tile tag="결과" value="4" color="ok">기본 자료형의 수</Tile>
</Grid>

---
timeline:
  start: 2026-07-01
  end: 2026-10-01
  events:
    - { date: 2026.07.14, name: CI 캐시 도입, org: platform, desc: 빌드 시간 14분 → 6분 }
    - { date: 2026.09.22, name: 카나리 배포, org: platform · sre, desc: 5% 트래픽으로 먼저 검증, hl: true }
---

<Timeline v-bind="$frontmatter.timeline" />

---

<YoutubeCard id="3VG2OgkRJK0" width="100%" height="360" />
