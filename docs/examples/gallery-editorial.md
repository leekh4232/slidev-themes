---
theme: ../../editorial
title: editorial 컴포넌트 갤러리
sidebar: false
colorMode: light
---

<!-- tools/gallery.py 가 만든 파일. 고치려면 그 도구의 사용 예를 고친 뒤 다시 만든다 -->

# editorial


---

<Bars title="맑은 날 대여 비율" :items="[{label:'도심권',value:71.2},{label:'동남권',value:82.9}]" note="최종 보고서 p.12" />

---

<CanCannot :can="['기온이 높은 달에 대여 건수가 많은 경향이 있다.']" :cannot="['날이 따뜻해지면 사람들이 자전거를 더 많이 탄다.']" :notes="[
  '자치구 · 월 합계라서 한 사람의 선택으로 옮겨 말할 수 없습니다.'
]" />

---

<Checklist :rows="[
  {label:'관측값 수', value:'600', unit:'행', text:'독립변수는 4~5개까지 넣을 수 있습니다.'},
  {label:'겹치는 요인', value:'0.71', unit:'상관계수', text:'VIF로 겹침 정도를 확인하세요.'}
]" />

---

<Donut title="원본 600행의 행방" :items="[
  {label:'분석 표본', value:80}, {label:'결측 제외', value:15}, {label:'이상치 제외', value:5}
]" center="480" centerLabel="분석에 쓴 행" />

---

<Dumbbell title="요인과 월 대여 건수의 상관계수" aLabel="25개 자치구" bLabel="1위 구 제외" :rows="[
  {label:'대여소 수',a:0.78,b:0.52},{label:'생활인구',a:0.61,b:0.34}
]" />

---

<Flow :steps="[
  {kicker:'출발점', title:'따로 그린 날씨와 생활인구', text:'둘을 함께 맞춘 관계에는 아직 답하지 않았습니다.'},
  {kicker:'필요한 결론', title:'다른 조건을 맞춘 관계', text:'대여소 수가 같을 때, 기온이 높은 달에 대여가 더 많은가'},
  {kicker:'필요한 분석', title:'선형회귀', text:'여러 요인을 한 모델에 함께 넣습니다.'}
]" />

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

<Lanes :heads="['출발점','필요한 결론','필요한 분석']" :lanes="[
  {tag:'Q1', title:'날씨', steps:[
    {kicker:'맑은 날 비율 비교', text:'기온과 강수가 함께 움직입니다.'},
    {kicker:'다른 조건을 맞춘 관계', text:'기온이 같을 때 강수일이 많은 달에 대여가 적은가'},
    {kicker:'선형회귀', text:'기온과 강수일을 함께 넣습니다.'}
  ]}
]" />

---

<Review :good="[
  '세 자료를 날짜와 자치구로 맞춰 한 표로 묶었습니다.',
  '그래프마다 자치구별 표와 기술통계를 함께 실었습니다.'
]" :limits="[
  {text:'날씨와 생활인구를 따로 보여 주었습니다.'},
  {text:'어느 쪽이 대여를 늘렸는지 가를 수 없습니다.'}
]" foot="이 한계는 그래프를 더 그려서는 풀리지 않습니다." />

---

<Stats :items="[
  {label:'분석 단위', value:'600', unit:'행', text:'25개 구 × 24개월입니다.'},
  {label:'데이터 보완', value:'+2', unit:'변수', text:'면적과 자전거도로 길이를 새로 가져옵니다.'}
]" />

---

<StepTrack :steps="[
  {name:'계획서', state:'done', verdict:'✅ 승인', date:'2026-12-02', text:'지적 6건 모두 반영'},
  {name:'데이터 점검 · EDA', state:'now', verdict:'⛔ 재제출', date:'2026-12-06', text:'다음 제출: EDA(2차)'},
  {name:'모델링', state:'todo', text:'회귀 적합과 가정 검정'}
]" />

---

<Trend title="월별 대여 건수(만 건)" :points="[
  {label:'25.01',value:82},{label:'25.02',value:88},{label:'25.03',value:121},{label:'25.04',value:168}
]" :marks="[{at:2,text:'대여소 증설'}]" :min="50" :max="250" unit="만 건"
  factsTitle="월평균 기온과의 상관계수" :facts="[{value:'0.62',label:'2025년'}]" />

---

<VarGrid :target="{name:'1천 명당 월 대여 건수', type:'연속형', src:'새로 만듦', text:'월 대여 건수를 생활인구로 나눔.'}" :items="[
  {name:'월평균 기온', type:'연속형', src:'원본', text:'기상청 서울 관측소 값임.'},
  {name:'자전거도로 길이', type:'연속형', src:'새로 가져옴', text:'서울 열린데이터광장 자료임.'}
]" :cols="2" />

---

<Waffle title="100개 구-월로 줄여 보면" :items="[
  {label:'강수일 10일 이상', value:12.5, text:'600행 중 75행'},
  {label:'대여소 증설 달', value:38, text:'228행'}
]" />
