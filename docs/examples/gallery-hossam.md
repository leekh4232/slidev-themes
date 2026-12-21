---
theme: ../../hossam
title: hossam 컴포넌트 갤러리
sidebar: false
---

<!-- tools/gallery.py 가 만든 파일. 고치려면 그 도구의 사용 예를 고친 뒤 다시 만든다 -->

# hossam


---

<AgentLoop />

---

<Bars :max="6" :rows="[
  ['침대 밑', 5, '5짝', 'on', '침실'],
  ['세탁기 문 틈', 4, '4짝', 'blu', '세탁실'],
  ['소파 틈', 2, '2짝', 'gray', '거실'],
]" />

---

<p><Bot mood="happy" tag="신입" /> <Bot mood="sweat" tag="선배" /></p>

---

<Callout kind="eli5">상자에 이름표를 붙여 두면 이름만으로 찾을 수 있다</Callout>

<Callout kind="warn" title="자주 틀리는 것">글자와 숫자는 더할 수 없다</Callout>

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

<p><Chip color="ai">자료형</Chip> int · float · str · <Chip kind="fill">함수</Chip> type()</p>

<p><Chip kind="outline" color="ink">필수</Chip> <Chip kind="dashed" color="muted">선택</Chip></p>

---

<Clip src="/clips/onair-demo.mp4" :start="2" :end="7" title="짝 맞추기" />

---

<Core>값에 이름표를 붙이면, 이름만으로 값을 꺼내 쓴다</Core>

---
clicks: 2
---

<div class="oa-stage">
<Win title="설정" :x="80" :y="60" :w="320">알림 켜기</Win>
<Cursor :path="[[700, 380], [240, 150, true], [600, 300]]" />
</div>

---

<DoDont lead="비밀번호는" bad="프롬프트에 붙여 넣기" good="환경 변수로 넘기기" />

---

<Flow color="ok">
<li>📥<b>수집</b>관찰 · 설문 · 실험</li>
<li>🧮<b>요약</b>표 · 그래프 · 통계량</li>
<li>🔍<b>분석</b>추론 · 예측</li>
</Flow>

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

<p><Glyph name="folder" /> → <Glyph name="file" :size="120" /></p>

---

<Grid cols="2">
<Callout kind="eli5">왼쪽 칸</Callout>
<Callout kind="warn" title="오른쪽 칸">칸 수와 간격은 cols · gap</Callout>
</Grid>

---

<Host talk name="진행자" />

---

<Mascot pose="wave" :size="260" name="Claude Code" />

---

<Metric glow big top="한 달 동안 사라진 양말" v="14 → 3짝" sub="찾지 못한 양말은 0짝" />
<Metric top="확인 횟수" v="3번" sub="돌리기 전 · 널 때 · 갤 때" />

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

<p><Pill kind="grn" dot>3분 생활 수사</Pill> <Pill kind="blu">2편</Pill></p>

---

<Output>
하늘님은 20살
</Output>

<Output label="오류">
TypeError: can only concatenate str (not "int") to str
</Output>

---

<Pick lead="어느 테마를 쓸까" items="default, seriph, hossam" pick="hossam" note="직각 상자가 코드와 잘 맞는다" />

---

<Prompt>

````text
변수 이름을 지을 때 지켜야 할 규칙 3가지를
초등학생도 이해할 수 있게 설명해 줘.
````

</Prompt>

---

<Punch lead="이번 단원의 한 줄">AI가 <mark>직접 일한다</mark></Punch>

---

<Quote from="개발자의 글">"코드를 <b>읽는 시간</b>이 더 길어졌다"</Quote>

---
clicks: 1
---

<div class="oa-stage">
<Win title="규칙 후" :x="300" :y="70" :w="420"><div class="big g">3짝</div></Win>
<Stamp :at="1" :x="460" :y="300" :rot="-4">사건 해결</Stamp>
</div>

---

<Grid cols="2">
<Stat value="1,024" unit="TB" label="= 1 페타바이트" />
<Stat value="4" unit="PB" label="페이스북이 하루에 만드는 데이터" color="ai">2021년 기준</Stat>
</Grid>

---

<Steps color="py">
<li>이름과 나이를 변수에 넣는다</li>
<li>f-문자열로 한 줄을 만든다</li>
<li><code>print()</code> 로 출력한다</li>
</Steps>

---

<Strike lead="에이전트는" wrong="더 똑똑한 챗봇" right="도구로 일을 끝내는 AI" />

---

<Grid cols="3" gap="12">
<Tile tag="입력" title="값 하나" kind="soft">age = 20 처럼 = 로 넣는다</Tile>
<Tile tag="변환" title="이름표 붙이기" kind="fill" color="ai">변수 이름으로 값을 꺼낸다</Tile>
<Tile tag="결과" value="4" color="ok">기본 자료형의 수</Tile>
</Grid>

---

<Timeline>
<li><b>1991</b>귀도 반 로섬이 첫 버전을 공개</li>
<li><b>2008</b>파이썬 3.0</li>
<li class="now"><b>오늘</b>3강 변수와 자료형</li>
</Timeline>

---

<Versus title="만드는 데 걸리는 시간" :rows="[
  { label: '예전', value: 100, text: '몇 달', color: 'muted' },
  { label: '지금', value: 8, text: '몇 시간', color: 'ok' },
]" />

---

<div class="oa-stage">
<Win title="실종 목록" sub="이번 주" dot :x="60" :y="70" :w="420"><div class="big r">14짝</div></Win>
<Win title="규칙 후" dark :x="520" :y="70" :w="420"><div class="big g">3짝</div></Win>
</div>

---

<YoutubeCard id="3VG2OgkRJK0" width="100%" height="360" />
