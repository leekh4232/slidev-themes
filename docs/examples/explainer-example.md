---
theme: ../../explainer
title: AI 에이전트 핵심 용어
canvasWidth: 1920
layout: blank
---

<!--
explainer 테마 예제 덱. 캔버스 1920×1080, 좌표는 그 화면의 px
레이아웃: default(term 딱지) · section(term · active · thumbs) · blank
클래스: ex-at · ex-dim · ex-label · ex-card · ex-win · ex-bubble · ex-chip · ex-stop · ex-ctx · ex-usage · ex-hook · ex-caption · ex-pop
-->

<div class="ex-label lg ex-at ex-pop" style="left:0;right:0;top:400px;text-align:center">AI 에이전트 핵심 용어</div>
<div class="ex-bubble ex-at ex-pop" style="left:620px;top:560px">보고서 표를 최신 자료로 고쳐 줘</div>
<div class="ex-bubble agent ex-at ex-pop" style="left:880px;top:660px">먼저 보고서를 읽어 봐야 해요.</div>

---
term: '01 에이전트'
---

<div class="ex-card ex-at ex-dim" style="left:40px;top:260px;width:456px">
  <ul class="ex-checks">
    <li>보고서 읽기</li>
    <li>최신 자료 찾기</li>
    <li>표 고치기</li>
    <li>고친 파일 다시 확인</li>
  </ul>
</div>

<div class="ex-card ex-at ex-pop" style="left:1097px;top:167px;width:650px;height:525px">
  <div class="ex-card-head"><span class="ex-ico file"></span>발표 자료.pptx</div>
  <div class="ex-ask">팀플 발표 자료 만들어 줘</div>
  <ul class="ex-checks">
    <li>5분 발표</li>
    <li v-click class="done">슬라이드 10장</li>
  </ul>
</div>

---
layout: section
term: '02 작업'
active: 2
---

---
term: '03 도구'
---

<div class="ex-win ex-at" style="left:60px;top:170px;width:620px;height:700px">
  <div class="ex-win-head">Claude Code</div>
  <div class="ex-win-body">
    <div class="ex-user">보고서 표를 최신 자료로 고쳐 줘</div>
    <div v-click class="ex-tool"><b>Read</b> 보고서.docx<span class="ex-ok"></span></div>
    <div v-click class="ex-tool"><b>Read</b> 2024_공부시간.csv<span class="ex-ok"></span></div>
  </div>
  <div class="ex-win-input"><span class="ex-plus"></span><span class="ex-send claude stop"></span></div>
</div>

<div class="ex-card ex-at" style="left:1590px;top:315px;width:276px;font-size:20px">
  <div class="ex-card-head">표 1 · 2026년</div>
  <div class="ex-lines"><p>1학년 —</p><p>2학년 —</p><p>3학년 —</p></div>
</div>

<div class="ex-chip ex-at" style="left:760px;top:420px">**/*.docx</div>

---
term: '05 세션'
---

<div class="ex-win ex-at" style="left:140px;top:160px;width:1040px;height:760px;background:#000">
  <div class="ex-win-head">Codex</div>
  <div class="ex-win-body">
    <div class="ex-say">강의 노트를 한 쪽으로 요약했어요.</div>
    <div class="ex-user">실험 데이터 정리해 줘</div>
    <div class="ex-tool"><b>Read</b> 실험데이터.csv<span class="ex-ok"></span></div>
    <div class="ex-tool"><b>Edit</b> 실험데이터.csv<span class="ex-ok"></span></div>
    <div class="ex-say">실험 데이터를 정리했어요.</div>
  </div>
  <div class="ex-win-input"><span class="ex-plus"></span><span class="ex-send codex stop"></span></div>
</div>

<div class="ex-usage ex-at" style="left:1455px;top:48px"><span>남은 사용량</span><b>76%</b><i style="--p:76%"></i></div>

---
term: '06 압축'
---

<div class="ex-label ex-at" style="left:950px;top:100px">컨텍스트 윈도우</div>

<div class="ex-ctx ex-at" style="--cols:14;left:950px;top:180px;width:894px">
  <i v-for="n in 20" class="k" /><i v-for="n in 8" class="b" /><i v-for="n in 70" />
</div>

<div class="ex-ctx bare ex-at" style="--cols:16;--gap:6px;left:80px;top:300px;width:540px">
  <i v-for="n in 4" class="g" /><i v-for="n in 8" class="k" /><i v-for="n in 4" class="b" /><i v-for="n in 32" />
</div>

---
term: '12 룰'
---

<div class="ex-card ex-at" style="left:103px;top:137px;width:802px;font-size:28px">
  <div class="ex-card-head"><span class="ex-ico file"></span>AGENTS.md</div>
  <div class="ex-lines numbered">
    <p><b># A수업 팀플</b></p>
    <p>- 숫자마다 출처를 적는다</p>
    <p>- 답변은 한국어로 쓴다</p>
  </div>
</div>

<div class="ex-card ex-at" style="left:1024px;top:213px;width:780px;font-size:28px">
  <div class="ex-card-head"><span class="ex-ico folder"></span>.claude/rules/</div>
  <div class="ex-lines numbered">
    <p>- 보고서는 결론부터 적는다</p>
    <p>- 표마다 제목을 붙인다</p>
    <p>- 쪽마다 번호를 넣는다</p>
  </div>
</div>

---
term: '13 훅'
---

<div class="ex-bubble ex-at" style="left:400px;top:173px;width:1114px;padding:56px;font-size:46px;border-radius:32px;border-width:1.5px">표 3개를 최신 자료로 고쳤어요.</div>

<div class="ex-stop ex-at" style="left:1268px;top:555px">Stop</div>

<div v-click class="ex-hook ex-at" style="left:1062px;top:737px;width:592px">
  <span class="ex-ico bolt"></span><b>check-korean.sh</b><small>.claude/hooks/</small>
</div>

---
layout: blank
---

<div class="ex-ctx ex-at ex-dim" style="--cols:10;left:120px;top:160px;width:420px">
  <i v-for="n in 6" class="g" /><i v-for="n in 14" class="k" /><i v-for="n in 30" />
</div>

<div class="ex-win ex-at ex-dim" style="left:1300px;top:200px;width:480px;height:420px">
  <div class="ex-win-head">Claude Code</div>
  <div class="ex-win-body"><div class="ex-user">고마워</div></div>
</div>

<div class="ex-label lg ex-at ex-pop" style="left:0;right:0;top:440px;text-align:center">이제 용어가 보입니다</div>

<div class="ex-caption">에이전트를 쓰는 사람에게 필요한 열다섯 가지</div>
