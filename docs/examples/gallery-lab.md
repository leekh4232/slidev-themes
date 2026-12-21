---
theme: ../../lab
title: lab 컴포넌트 갤러리
sidebar: false
colorMode: light
---

<!-- tools/gallery.py 가 만든 파일. 고치려면 그 도구의 사용 예를 고친 뒤 다시 만든다 -->

# lab


---

<Callout kind="eli5">상자에 이름표를 붙여 두면 이름만으로 찾을 수 있다</Callout>

<Callout kind="warn" title="자주 틀리는 것">글자와 숫자는 더할 수 없다</Callout>

---

<p><Chip color="ai">자료형</Chip> int · float · str · <Chip kind="fill">함수</Chip> type()</p>

<p><Chip kind="outline" color="ink">필수</Chip> <Chip kind="dashed" color="muted">선택</Chip></p>

---

<Core>값에 이름표를 붙이면, 이름만으로 값을 꺼내 쓴다</Core>

---

<Flow color="ok">
<li>📥<b>수집</b>관찰 · 설문 · 실험</li>
<li>🧮<b>요약</b>표 · 그래프 · 통계량</li>
<li>🔍<b>분석</b>추론 · 예측</li>
</Flow>

---

<Grid cols="2">
<Callout kind="eli5">왼쪽 칸</Callout>
<Callout kind="warn" title="오른쪽 칸">칸 수와 간격은 cols · gap</Callout>
</Grid>

---

<Output>
하늘님은 20살
</Output>

<Output label="오류">
TypeError: can only concatenate str (not "int") to str
</Output>

---

<Problem tier="맛보기" level="0" id="120806" time="15">

정수 `num1`과 `num2`가 주어질 때, `num1`을 `num2`로 나눈 값에 1,000을 곱한 뒤 정수 부분을 return 하세요.

</Problem>

---

<Prompt>

````text
변수 이름을 지을 때 지켜야 할 규칙 3가지를
초등학생도 이해할 수 있게 설명해 줘.
````

</Prompt>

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

<Timeline>
<li><b>1991</b>귀도 반 로섬이 첫 버전을 공개</li>
<li><b>2008</b>파이썬 3.0</li>
<li class="now"><b>오늘</b>3강 변수와 자료형</li>
</Timeline>
