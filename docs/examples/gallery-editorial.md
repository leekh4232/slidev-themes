---
theme: ../../editorial
sidebar: false
colorMode: light
title: 프로젝트 평가 및 후속 분석 가이드
author: 데이터 분석 과정 강사
layout: cover
eyebrow: 파랑새조 · 시각화 프로젝트 지도
date: 2026.11.26
---

<!-- tools/gallery.py 가 만든 파일. 고치려면 그 도구의 사용 예를 고친 뒤 다시 만든다 -->


# 프로젝트 평가와 다음 프로젝트 방향

서울시 공공자전거 대여량과 날씨 · 생활 여건의 관계 분석

<div class="mt-10 px-4 py-3 border-l-4 border-[var(--gold)] bg-white/10 text-sm leading-relaxed text-white/85">
<div class="font-bold text-[var(--gold)] mb-1">읽기 전에</div>
이 자료는 팀의 다음 결정을 돕기 위한 가이드입니다. 지금 주제를 이어 가는 갈래와 새 주제를 고르는 갈래를 함께 담았고, 어느 쪽으로 갈지는 팀이 스스로 정합니다.
</div>

---
layout: section
no: 1
---


## 갈래 A. 지금 주제 이어 가기

날씨와 생활 여건을 자치구 · 월 단위로 묶어 선형회귀로 발전시키는 방향입니다.

---

<Grid cols="2">
<Callout kind="eli5">왼쪽 칸</Callout>
<Callout kind="warn" title="오른쪽 칸">칸 수와 간격은 cols · gap</Callout>
</Grid>

---

<Callout kind="eli5">상자에 이름표를 붙여 두면 이름만으로 찾을 수 있다</Callout>

<Callout kind="warn" title="자주 틀리는 것">글자와 숫자는 더할 수 없다</Callout>

---

<Prompt>

````text
변수 이름을 지을 때 지켜야 할 규칙 3가지를
초등학생도 이해할 수 있게 설명해 줘.
````

</Prompt>

---

<Output>
하늘님은 20살
</Output>

<Output label="오류">
TypeError: can only concatenate str (not "int") to str
</Output>

---

<Steps color="py">
<li>이름과 나이를 변수에 넣는다</li>
<li>f-문자열로 한 줄을 만든다</li>
<li><code>print()</code> 로 출력한다</li>
</Steps>

---

<Flow color="ok">
<li>📥<b>수집</b>관찰 · 설문 · 실험</li>
<li>🧮<b>요약</b>표 · 그래프 · 통계량</li>
<li>🔍<b>분석</b>추론 · 예측</li>
</Flow>

---

<Flow :steps="[
  {kicker:'출발점', title:'따로 그린 날씨와 생활인구', text:'둘을 함께 맞춘 관계에는 아직 답하지 않았습니다.'},
  {kicker:'필요한 결론', title:'다른 조건을 맞춘 관계', text:'대여소 수가 같을 때, 기온이 높은 달에 대여가 더 많은가'},
  {kicker:'필요한 분석', title:'선형회귀', text:'여러 요인을 한 모델에 함께 넣습니다.'}
]" />

---
clicks: 2
---

<div class="oa-stage">
<Flow
  :nodes="[
    { id: 'boss', x: 500, y: 100, label: '양말 반장', sub: '짝 맞추기 확인', tag: '매주 교대', icon: 'bot' },
    { id: 'a', x: 330, y: 340, label: '침실', at: 1, icon: 'bot' },
    { id: 'b', x: 670, y: 340, label: '세탁실', at: 2, icon: 'bot' },
  ]"
  :edges="[['boss', 'a', 'v'], ['boss', 'b', 'v']]" />
</div>

---

<Timeline>
<li><b>1991</b>귀도 반 로섬이 첫 버전을 공개</li>
<li><b>2008</b>파이썬 3.0</li>
<li class="now"><b>오늘</b>3강 변수와 자료형</li>
</Timeline>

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

<Grid cols="2">
<Stat value="1,024" unit="TB" label="= 1 페타바이트" />
<Stat value="4" unit="PB" label="페이스북이 하루에 만드는 데이터" color="ai">2021년 기준</Stat>
</Grid>

---

<Grid cols="3">
<Stat n="42" unit="회" label="9월 배포 횟수" :fill="84" :mark="50" scale="50회" />
<Stat n="2.1" unit="%" label="배포 실패율" :fill="21" scale="10%" />
<Stat n="40" unit="분" label="핫픽스 리드타임" :fill="33" scale="2시간" />
</Grid>

---

<Stat glow big top="한 달 동안 사라진 양말" v="14 → 3짝" sub="찾지 못한 양말은 0짝" />
<Stat top="확인 횟수" v="3번" sub="돌리기 전 · 널 때 · 갤 때" />

---

<Grid cols="3" gap="12">
<Tile tag="입력" title="값 하나" kind="soft">age = 20 처럼 = 로 넣는다</Tile>
<Tile tag="변환" title="이름표 붙이기" kind="fill" color="ai">변수 이름으로 값을 꺼낸다</Tile>
<Tile tag="결과" value="4" color="ok">기본 자료형의 수</Tile>
</Grid>

---

<Core>값에 이름표를 붙이면, 이름만으로 값을 꺼내 쓴다</Core>

---

<p><Chip color="ai">자료형</Chip> int · float · str · <Chip kind="fill">함수</Chip> type()</p>

<p><Chip kind="outline" color="ink">필수</Chip> <Chip kind="dashed" color="muted">선택</Chip></p>

---

<p><Chip kind="grn" dot>3분 생활 수사</Chip> <Chip kind="blu">2편</Chip></p>

---

<YoutubeCard id="3VG2OgkRJK0" width="100%" height="360" />

---

<Punch lead="이번 단원의 한 줄">AI가 <mark>직접 일한다</mark></Punch>

---

<Strike lead="에이전트는" wrong="더 똑똑한 챗봇" right="도구로 일을 끝내는 AI" />

---

<Versus title="만드는 데 걸리는 시간" :rows="[
  { label: '예전', value: 100, text: '몇 달', color: 'muted' },
  { label: '지금', value: 8, text: '몇 시간', color: 'ok' },
]" />

---

<Quote from="개발자의 글">"코드를 <b>읽는 시간</b>이 더 길어졌다"</Quote>

---

<DoDont lead="비밀번호는" bad="프롬프트에 붙여 넣기" good="환경 변수로 넘기기" />

---

<Pick lead="어느 테마를 쓸까" items="default, seriph, hossam" pick="hossam" note="직각 상자가 코드와 잘 맞는다" />

---

<Mascot pose="wave" :size="260" name="Claude Code" />

---

<p><Glyph name="folder" /> → <Glyph name="file" :size="120" /></p>

---

<AgentLoop />

---

<div class="g3">
<Card label="침실" title="침대 밑">

- 벗어 던진 양말이 굴러 들어감
- 손이 닿지 않아 아무도 안 봄

</Card>
<Card label="옷장" title="바지 속" kind="blu">

> "저는 그냥 따라 들어갔을 뿐인데요"

</Card>
</div>

---

<Grid cols="2" gap="18">
<Card acc k="web" t="리뷰어 쏠림">리뷰의 70%가 두 사람에게 몰린다</Card>
<Card acc k="mobile" t="큰 PR">PR 평균 900줄, 리뷰 대기 2.5일</Card>
</Grid>

---

<Metric glow big top="한 달 동안 사라진 양말" v="14 → 3짝" sub="찾지 못한 양말은 0짝" />
<Metric top="확인 횟수" v="3번" sub="돌리기 전 · 널 때 · 갤 때" />

---

<Bars :max="6" :rows="[
  ['침대 밑', 5, '5짝', 'on', '침실'],
  ['세탁기 문 틈', 4, '4짝', 'blu', '세탁실'],
  ['소파 틈', 2, '2짝', 'gray', '거실'],
]" />

---

<Bars title="맑은 날 대여 비율" :items="[{label:'도심권',value:71.2},{label:'동남권',value:82.9}]" note="최종 보고서 p.12" />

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

<Clip src="/clips/onair-demo.mp4" :start="2" :end="7" title="짝 맞추기" />

---

<div class="h-[380px] w-[340px] mx-auto">
<Host talk name="진행자" class="h-full" />
</div>

---

<p><Pill kind="grn" dot>3분 생활 수사</Pill> <Pill kind="blu">2편</Pill></p>

---
clicks: 2
---

<div class="oa-stage">
<NodeFlow
  :nodes="[
    { id: 'boss', x: 500, y: 100, label: '양말 반장', sub: '짝 맞추기 확인', tag: '매주 교대', icon: 'bot' },
    { id: 'a', x: 330, y: 340, label: '침실', at: 1, icon: 'bot' },
    { id: 'b', x: 670, y: 340, label: '세탁실', at: 2, icon: 'bot' },
  ]"
  :edges="[['boss', 'a', 'v'], ['boss', 'b', 'v']]" />
</div>

---
clicks: 2
---

<div class="oa-stage">
<Win title="설정" :x="80" :y="60" :w="320">알림 켜기</Win>
<Cursor :path="[[700, 380], [240, 150, true], [600, 300]]" />
</div>

---
clicks: 2
---

<div class="oa-stage">
<Chat title="우리 가족" right="실종 14짝" :bar="[20, 45, 80]" :msgs="[
  ['me', '내 빨간 양말 본 사람?', 0],
  ['ai', '나는 아니야. 세탁기한테 물어봐', 1],
  ['me', '세탁기는 말을 못 하잖아', 2],
]" />
</div>

---
clicks: 2
---

<div class="oa-stage">
<Gantt title="토요일 오전" :now="[18, 45, 72]" :rows="[
  ['세탁기', [[0, 28, '모으기', 'soft', 0], [30, 98, '돌리기', 'grn', 1]]],
  ['양말 확인', [[30, 70, '양말 확인', 'red', 2]]],
]" />
</div>

---

<div class="oa-stage">
<Win title="실종 목록" sub="이번 주" dot :x="60" :y="70" :w="420"><div class="big r">14짝</div></Win>
<Win title="규칙 후" dark :x="520" :y="70" :w="420"><div class="big g">3짝</div></Win>
</div>

---
clicks: 1
---

<div class="oa-stage">
<Win title="규칙 후" :x="300" :y="70" :w="420"><div class="big g">3짝</div></Win>
<Stamp :at="1" :x="460" :y="300" :rot="-4">사건 해결</Stamp>
</div>

---

<p><Bot mood="happy" tag="신입" /> <Bot mood="sweat" tag="선배" /></p>

---

<Problem tier="맛보기" level="0" id="120806" time="15">

정수 `num1`과 `num2`가 주어질 때, `num1`을 `num2`로 나눈 값에 1,000을 곱한 뒤 정수 부분을 return 하세요.

</Problem>

---

<Panel lg acc k="why it matters" t="리뷰가 빨라진 이유">

테스트가 있으면 리뷰어가 직접 돌려 보지 않아도 된다

</Panel>

---

<Kicker>알림 확인이 배포 작업의 세 배</Kicker>

<Kicker muted>규칙보다 먼저, 기다리는 시간이 보이게 만든다</Kicker>

---

<Note>참고 · 설문 응답 31명, 주 단위 자기 보고 기준<br>회의 시간은 캘린더 집계와 10% 안팎 차이</Note>

---
layout: cover
mesh: soft
---

<Hero n="42" unit="회" caption="7월 11회 → 9월 42회">

## 한 달 배포 횟수, 세 달 만에 네 배

</Hero>

---

<Agenda>
<Item part="1" title="배포 파이프라인">자동화 전후, 배포 주기와 실패율</Item>
<Item part="2" title="코드 리뷰">리뷰 대기 시간과 리뷰어 분포</Item>
</Agenda>

---

<NumList>
<Item title="PR은 400줄 이하">넘으면 자동으로 분할 요청 코멘트</Item>
<Item title="리뷰어 자동 배정">최근 2주 리뷰 수가 적은 사람부터</Item>
</NumList>

---

<NumList>
<Item title="PR은 400줄 이하">넘으면 자동으로 분할 요청 코멘트</Item>
</NumList>

---

<BeforeAfter>
<Side from k="before" v="빨리 끄기">복구 시간만 재고 끝<br>같은 장애가 다음 달에 또 난다</Side>
<Side to k="after" v="다시 안 나게">포스트모템 액션 아이템을 추적<br>재발 건수를 지표로 본다</Side>
</BeforeAfter>

---

<BeforeAfter>
<Side from k="before" v="빨리 끄기">복구 시간만 재고 끝</Side>
<Side to k="after" v="다시 안 나게">재발 건수를 지표로 본다</Side>
</BeforeAfter>

---

<Gauge :value="91" label="자동 배포 비율" note="수동 배포는 핫픽스뿐" />

---

<Slope k="deploy frequency" t="주당 배포 횟수" :from="['7월', 3]" :to="['9월', 11]" :max="12" unit="회" />

---

<Funnel title="분기 장애 처리 단계 · 건수" :rows="[['알림 발생', '184', 100], ['사람이 확인', '61', 72], ['장애로 분류', '12', 46], ['포스트모템', '5', 30]]" />

---

<Branch src="알림 184건">
<Card k="01" t="자동 복구 가능">재시도로 해결</Card>
<Card k="02" t="정보성">일일 요약으로 묶는다</Card>
<Card k="03" t="즉시 대응">온콜에게만 보낸다</Card>
</Branch>

---

<HBar title="운영 시간 중 비중 · 단위 %" :rows="[['알림 확인', 18.5, true], ['배포 작업', 6.2], ['장애 대응', 11.8]]" :max="25" />

---

<Meter label="서비스 저장소" value="64%" :fill="64" scale="전체 100%" foot="분기 초 41%" />
<Meter label="라이브러리 저장소" value="83%" :fill="83" scale="전체 100%" foot="분기 초 70%" />

---
bars:
  labels: ['7월', '8월', '9월']
  max: 60
  unit: 시간
  groups:
    - { name: web, legend: web 리뷰 대기, values: [52, 31, 18] }
    - { name: mobile, legend: mobile 리뷰 대기, values: [null, 58, 49] }
---

<ColBars v-bind="$frontmatter.bars" />

---

<Mul>
<Card lg acc k="axis 01" t="자동화">사람이 반복하는 일을 없앤다</Card>
<Card lg acc k="axis 02" t="가시성">보이지 않으면 고칠 수 없다</Card>
<Card lg acc k="axis 03" t="규칙">PR 크기 · 리뷰 배정</Card>
</Mul>

---

<Formula :tokens="['자동화', '×', '가시성', '×', '0', '=', '0']" note="하나라도 0이면 결과도 0" />

---

<Figure h="380" caption="표지 그림">
<img src="./img/jussam-cover.jpg" alt="표지 그림" />
</Figure>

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

<Review :good="[
  '세 자료를 날짜와 자치구로 맞춰 한 표로 묶었습니다.',
  '그래프마다 자치구별 표와 기술통계를 함께 실었습니다.'
]" :limits="[
  {text:'날씨와 생활인구를 따로 보여 주었습니다.'},
  {text:'어느 쪽이 대여를 늘렸는지 가를 수 없습니다.'}
]" foot="이 한계는 그래프를 더 그려서는 풀리지 않습니다." />

---

<Trend title="월별 대여 건수(만 건)" :points="[
  {label:'25.01',value:82},{label:'25.02',value:88},{label:'25.03',value:121},{label:'25.04',value:168}
]" :marks="[{at:2,text:'대여소 증설'}]" :min="50" :max="250" unit="만 건"
  factsTitle="월평균 기온과의 상관계수" :facts="[{value:'0.62',label:'2025년'}]" />

---

<Dumbbell title="요인과 월 대여 건수의 상관계수" aLabel="25개 자치구" bLabel="1위 구 제외" :rows="[
  {label:'대여소 수',a:0.78,b:0.52},{label:'생활인구',a:0.61,b:0.34}
]" />

---

<Lanes :heads="['출발점','필요한 결론','필요한 분석']" :lanes="[
  {tag:'Q1', title:'날씨', steps:[
    {kicker:'맑은 날 비율 비교', text:'기온과 강수가 함께 움직입니다.'},
    {kicker:'다른 조건을 맞춘 관계', text:'기온이 같을 때 강수일이 많은 달에 대여가 적은가'},
    {kicker:'선형회귀', text:'기온과 강수일을 함께 넣습니다.'}
  ]}
]" />

---

<VarGrid :target="{name:'1천 명당 월 대여 건수', type:'연속형', src:'새로 만듦', text:'월 대여 건수를 생활인구로 나눔.'}" :items="[
  {name:'월평균 기온', type:'연속형', src:'원본', text:'기상청 서울 관측소 값임.'},
  {name:'자전거도로 길이', type:'연속형', src:'새로 가져옴', text:'서울 열린데이터광장 자료임.'}
]" :cols="2" />

---

<Hypo :items="[
  {label:'월평균 기온', tag:'Q1', h0:'다른 조건이 같으면 기온이 높아도 대여 건수는 같다.', h1:'다른 조건이 같아도 기온에 따라 대여 건수가 다르다.'},
  {label:'생활인구', tag:'Q2', h0:'생활인구가 달라도 대여 건수는 같다.', h1:'생활인구에 따라 대여 건수가 다르다.'}
]" />

---

<HypoGrid :items="[
  {label:'월평균 기온', tag:'Q1 · 예상 ①', h0:'기온과 대여 건수는 관계가 없다.', h1:'기온이 높을수록 대여가 많다.'},
  {label:'강수일 수', tag:'Q1', h0:'강수일과 대여 건수는 관계가 없다.', h1:'강수일이 많을수록 대여가 적다.'}
]" :cols="2" />

---

<Stats :items="[
  {label:'분석 단위', value:'600', unit:'행', text:'25개 구 × 24개월입니다.'},
  {label:'데이터 보완', value:'+2', unit:'변수', text:'면적과 자전거도로 길이를 새로 가져옵니다.'}
]" />

---

<Checklist :rows="[
  {label:'관측값 수', value:'600', unit:'행', text:'독립변수는 4~5개까지 넣을 수 있습니다.'},
  {label:'겹치는 요인', value:'0.71', unit:'상관계수', text:'VIF로 겹침 정도를 확인하세요.'}
]" />

---

<StepTrack :steps="[
  {name:'계획서', state:'done', verdict:'✅ 승인', date:'2026-12-02', text:'지적 6건 모두 반영'},
  {name:'데이터 점검 · EDA', state:'now', verdict:'⛔ 재제출', date:'2026-12-06', text:'다음 제출: EDA(2차)'},
  {name:'모델링', state:'todo', text:'회귀 적합과 가정 검정'}
]" />

---

<Donut title="원본 600행의 행방" :items="[
  {label:'분석 표본', value:80}, {label:'결측 제외', value:15}, {label:'이상치 제외', value:5}
]" center="480" centerLabel="분석에 쓴 행" />

---

<Waffle title="100개 구-월로 줄여 보면" :items="[
  {label:'강수일 10일 이상', value:12.5, text:'600행 중 75행'},
  {label:'대여소 증설 달', value:38, text:'228행'}
]" />

---

<CanCannot :can="['기온이 높은 달에 대여 건수가 많은 경향이 있다.']" :cannot="['날이 따뜻해지면 사람들이 자전거를 더 많이 탄다.']" :notes="[
  '자치구 · 월 합계라서 한 사람의 선택으로 옮겨 말할 수 없습니다.'
]" />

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
  :moves="[{ kind: 'dust', inside: '170 45, 615 45, 622 600, 105 605' }]"
/>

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

---

<Night art="study" :top="128" :moves="[{ kind: 'glow', at: [1172, 392, 150] }]">
<div class="u-night-name">열두 번째 밤</div>
<div class="u-brand">헌책방</div>
<div class="u-date">눈 오는 저녁 여덟 시</div>
<div class="u-subtitle"><div>주인이 자리를 비운 사이</div><div>책장이 먼저 말을 걸었습니다</div></div>
</Night>

---

<script setup>
import yard from './img/seoga/cover/yard.webp'
</script>

<div style="position:relative; width:380px; height:437px; margin:0 auto; overflow:hidden">
<img :src="yard" alt="눈 쌓인 마당의 눈사람" style="position:absolute; inset:0; width:100%; height:100%; object-fit:cover">
<Moves :moves="[{ kind: 'snow', inside: '0 0, 380 0, 380 437, 0 437' }]" />
</div>

---
clicks: 1
---


<script setup>
import { trip } from './art/gallery-scenes'
</script>

<SeaMap :scene="trip" w="860" />

---
clicks: 1
---


<script setup>
import { plan } from './art/gallery-scenes'
</script>

<SeaMap :scene="plan" w="860">
<MapLabel x="350" y="346" size="48">떠나는 항구</MapLabel>
<MapLabel x="930" y="346" size="48" at="1" tone="route">닿을 섬</MapLabel>
<MapLabel x="640" y="140" w="480" size="40" chip>두 곳을 잇는 뱃길</MapLabel>
</SeaMap>

---

<script setup>
import { pier } from './art/gallery-scenes'
</script>

<SeaMap :scene="pier" w="860">
<Standee who="쭈쌤" pose="guide" x="500" h="500" />
<Standee who="호쌤" pose="wave" x="820" h="500" shadow />
</SeaMap>
