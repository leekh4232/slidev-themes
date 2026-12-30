"""컴포넌트 갤러리(https://hossam.kr/slidev-themes/components.html)를 만든다. 그림은 테마마다 실제로 빌드해 찍은 모양이다.

사용법(저장소 루트에서):
  python3 tools/gallery.py decks              # docs/examples/gallery-<테마>.md 를 만든다(컴포넌트 하나에 한 쪽)
  for t in hossam mallang onair jussam cupertino noel mitten seoga bookpals sticker bookcat tiles cutout ridge voyage lab editorial; do
    npx -y -p @slidev/cli -p @slidev/theme-default slidev build docs/examples/gallery-$t.md --out /tmp/gallery/$t
  done
  python3 tools/gallery.py shots /tmp/gallery # 쪽마다 찍어 <사이트>/img/gallery/<테마>-<이름>.jpg (640×360)
  python3 tools/gallery.py page               # <사이트>/components.html

- <사이트>는 hossam-main 저장소의 slidev-themes 폴더다. 기본은 ~/orca/repos/hossam-main/slidev-themes 이고,
  다른 곳(임시 워크트리 등)이면 환경 변수 SLIDEV_THEMES_SITE 에 그 폴더를 적는다
- 모든 테마가 _core/components 의 같은 컴포넌트를 쓴다. 탭마다 같은 칸이 같은 순서로 있고 그림만 그 테마 모양이다
- 사용 예(SNIPPETS)는 매뉴얼의 예에서 줄였다. 쪽 본문이 그대로 사용 예로 실린다
- 프롭으로 모양을 고르는 이름(Card · Bars · Flow · Stat · Chip)과 Timeline 은 모양마다 칸을 따로 둔다(add 의 v)
- 탭마다 맨 앞에 그 테마의 표지 · 간지 쪽을 둔다. 예제 덱(docs/examples/<예제>-example.md)의 표지와 첫 간지를 그대로 쓴다
- 칸마다 유형(KINDS)이 있고, 페이지 위의 유형 단추(라디오 · CSS)로 고른 유형만 보인다. 탭을 바꿔도 고른 유형은 그대로임
"""
import html
import os
import re
import subprocess
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SITE = Path(os.environ.get('SLIDEV_THEMES_SITE', '~/orca/repos/hossam-main/slidev-themes')).expanduser()
# 테마 → 찍을 때의 색 모드. 탭 순서도 이 순서
THEMES = {'hossam': 'dark', 'mallang': 'light', 'onair': 'dark', 'jussam': 'dark', 'cupertino': 'dark', 'noel': 'dark', 'mitten': 'light', 'seoga': 'dark', 'bookpals': 'light', 'sticker': 'light', 'bookcat': 'light', 'tiles': 'light', 'cutout': 'light', 'ridge': 'light', 'voyage': 'light', 'lab': 'light', 'editorial': 'light'}
EXAMPLE = {'hossam': 'lecture', 'voyage': 'voyage/voyage'} # 표지 · 간지를 가져올 예제 덱(없으면 테마 이름)
# 예제 덱에 간지 쪽이 없는 테마의 간지 사용 예
SECTION = {'onair': '''---
layout: section
part: 1
series: 양말 실종 사건
label: 사건 접수
---

# 사건 접수

토요일 아침, 가족 채팅방에서 시작된 이야기'''}
# 유형 필터 단추. 표지 · 간지 칸은 layout, 컴포넌트 칸의 유형은 KIND
KINDS = {'layout': '표지 · 간지', 'text': '글 · 목록', 'card': '카드 · 패널', 'chart': '숫자 · 차트', 'flow': '흐름 · 도식', 'media': '미디어 · 캐릭터'}
KIND = {cid: k for k, ids in {
    'text': 'Callout Prompt Output Core Chip Chip-dot Pill Punch Strike Quote DoDont Pick Kicker Note Problem '
            'Steps Timeline Agenda NumList Item Checklist CanCannot Review',
    'card': 'Grid Tile Card Card-kt Panel Hero BeforeAfter Side Stats Mul Win Hypo HypoGrid VarGrid',
    'chart': 'Stat Stat-n Stat-v Metric Bars Bars-items Bars-groups ColBars HBar Meter Gauge Slope Funnel Versus '
             'Trend Dumbbell Donut Waffle Gantt',
    'flow': 'Flow Flow-steps Flow-nodes NodeFlow NodeMap Branch Roadmap Eras Timeline-events Lanes StepTrack AgentLoop Formula SeaMap',
    'media': 'YoutubeCard Clip Host Mascot Glyph Bot Figure Cursor Chat Stamp Reading Shelf Night Moves MapLabel Standee',
}.items() for cid in ids.split()}
# 칸 id(이름, 모양이 여럿이면 이름-v) → (이름, 한 줄 설명, 사용 예, 보드 여부). 넣은 순서가 칸 순서
# 사용 예 앞에 '---\n…\n---\n' 머리말을 두면 그 쪽의 프런트매터가 된다. board=True 는 좌표로 놓는 보드 컴포넌트
# 사용 예가 None 이면 그림 없는 부품(레이아웃이 그리는 것 · 빈 여백)이라 칸 대신 탭 아래 한 줄로 적는다
SNIPPETS = {}


def add(name, desc, md, board=False, v=None):
    SNIPPETS[f'{name}-{v}' if v else name] = (name, desc, md and md.strip('\n'), board)


def same_as(name, desc, src, v):
    """모양 고르기 이름(Bars 등)의 한 모양: src 컴포넌트의 사용 예를 태그 이름만 바꿔 쓴다"""
    _, _, md, board = SNIPPETS[src]
    add(name, desc, re.sub(rf'(</?){src}\b', rf'\g<1>{name}', md), board, v)


add('SeriesBar', '레이아웃이 그리는 상단 시리즈 바', None)
add('StepHead', '레이아웃이 그리는 단계별 제목', None)
add('Spacer', '남는 세로 공간을 채우는 빈 여백', None)


# ── hossam · onair · lab 계열 ─────────────────────────────────────────────
add('Grid', '칸을 나눠 놓는 격자', '''<Grid cols="2">
<Callout kind="eli5">왼쪽 칸</Callout>
<Callout kind="warn" title="오른쪽 칸">칸 수와 간격은 cols · gap</Callout>
</Grid>''')
add('Callout', '이름표가 붙은 상자', '''<Callout kind="eli5">상자에 이름표를 붙여 두면 이름만으로 찾을 수 있다</Callout>

<Callout kind="warn" title="자주 틀리는 것">글자와 숫자는 더할 수 없다</Callout>''')
add('Prompt', 'AI에게 보내는 프롬프트 상자', '''<Prompt>

````text
변수 이름을 지을 때 지켜야 할 규칙 3가지를
초등학생도 이해할 수 있게 설명해 줘.
````

</Prompt>''')
add('Output', '실행 결과 · 오류 상자', '''<Output>
하늘님은 20살
</Output>

<Output label="오류">
TypeError: can only concatenate str (not "int") to str
</Output>''')
add('Steps', '번호 목록', '''<Steps color="py">
<li>이름과 나이를 변수에 넣는다</li>
<li>f-문자열로 한 줄을 만든다</li>
<li><code>print()</code> 로 출력한다</li>
</Steps>''')
add('Flow', '가로 흐름도(li 슬롯)', '''<Flow color="ok">
<li>📥<b>수집</b>관찰 · 설문 · 실험</li>
<li>🧮<b>요약</b>표 · 그래프 · 통계량</li>
<li>🔍<b>분석</b>추론 · 예측</li>
</Flow>''')
add('Timeline', '시간 순서 목록(li 슬롯)', '''<Timeline>
<li><b>1991</b>귀도 반 로섬이 첫 버전을 공개</li>
<li><b>2008</b>파이썬 3.0</li>
<li class="now"><b>오늘</b>3강 변수와 자료형</li>
</Timeline>''')
add('Stat', '큰 숫자 타일(value · unit)', '''<Grid cols="2">
<Stat value="1,024" unit="TB" label="= 1 페타바이트" />
<Stat value="4" unit="PB" label="페이스북이 하루에 만드는 데이터" color="ai">2021년 기준</Stat>
</Grid>''')
add('Tile', '머리표 · 제목 · 값이 있는 타일', '''<Grid cols="3" gap="12">
<Tile tag="입력" title="값 하나" kind="soft">age = 20 처럼 = 로 넣는다</Tile>
<Tile tag="변환" title="이름표 붙이기" kind="fill" color="ai">변수 이름으로 값을 꺼낸다</Tile>
<Tile tag="결과" value="4" color="ok">기본 자료형의 수</Tile>
</Grid>''')
add('Core', '핵심 한 줄', '<Core>값에 이름표를 붙이면, 이름만으로 값을 꺼내 쓴다</Core>')
add('Chip', '글 사이의 작은 칩(color · kind)', '''<p><Chip color="ai">자료형</Chip> int · float · str · <Chip kind="fill">함수</Chip> type()</p>

<p><Chip kind="outline" color="ink">필수</Chip> <Chip kind="dashed" color="muted">선택</Chip></p>''')
add('YoutubeCard', '누르면 재생되는 유튜브 썸네일', '<YoutubeCard id="3VG2OgkRJK0" width="100%" height="360" />')
add('Punch', '한 줄을 크게 띄우는 강조', '<Punch lead="이번 단원의 한 줄">AI가 <mark>직접 일한다</mark></Punch>')
add('Strike', '틀린 말을 긋고 바른 말로 고치기', '<Strike lead="에이전트는" wrong="더 똑똑한 챗봇" right="도구로 일을 끝내는 AI" />')
add('Versus', '두 값을 막대로 견주기', '''<Versus title="만드는 데 걸리는 시간" :rows="[
  { label: '예전', value: 100, text: '몇 달', color: 'muted' },
  { label: '지금', value: 8, text: '몇 시간', color: 'ok' },
]" />''')
add('Quote', '출처가 붙은 인용', '<Quote from="개발자의 글">"코드를 <b>읽는 시간</b>이 더 길어졌다"</Quote>')
add('DoDont', '하지 말 것과 할 것', '<DoDont lead="비밀번호는" bad="프롬프트에 붙여 넣기" good="환경 변수로 넘기기" />')
add('Pick', '여럿 중 하나 고르기', '<Pick lead="어느 테마를 쓸까" items="default, seriph, hossam" pick="hossam" note="직각 상자가 코드와 잘 맞는다" />')
add('Mascot', '말하는 캐릭터', '<Mascot pose="wave" :size="260" name="Claude Code" />')
add('Glyph', '파일 · 폴더 같은 그림 글자', '<p><Glyph name="folder" /> → <Glyph name="file" :size="120" /></p>')
add('AgentLoop', '에이전트가 도는 고리 그림', '<AgentLoop />')
add('Card', '카드(label · title · num · kind)', '''<div class="g3">
<Card label="침실" title="침대 밑">

- 벗어 던진 양말이 굴러 들어감
- 손이 닿지 않아 아무도 안 봄

</Card>
<Card label="옷장" title="바지 속" kind="blu">

> "저는 그냥 따라 들어갔을 뿐인데요"

</Card>
</div>''')
add('Metric', '큰 숫자 칸', '''<Metric glow big top="한 달 동안 사라진 양말" v="14 → 3짝" sub="찾지 못한 양말은 0짝" />
<Metric top="확인 횟수" v="3번" sub="돌리기 전 · 널 때 · 갤 때" />''')
add('Bars', '쪽이 열리면 차오르는 가로 막대(rows)', '''<Bars :max="6" :rows="[
  ['침대 밑', 5, '5짝', 'on', '침실'],
  ['세탁기 문 틈', 4, '4짝', 'blu', '세탁실'],
  ['소파 틈', 2, '2짝', 'gray', '거실'],
]" />''')
add('Clip', '쪽에 들어서면 재생되는 동영상', '<Clip src="/clips/onair-demo.mp4" :start="2" :end="7" title="짝 맞추기" />')
add('Host', '진행자 캐릭터(감싸는 칸의 크기를 채움)', '''<div class="h-[380px] w-[340px] mx-auto">
<Host talk name="진행자" class="h-full" />
</div>''')
add('Pill', '점이 붙는 작은 딱지', '<p><Pill kind="grn" dot>3분 생활 수사</Pill> <Pill kind="blu">2편</Pill></p>')
add('NodeFlow', '좌표로 놓는 흐름도 · 조직도', '''---
clicks: 2
---
<NodeFlow
  :nodes="[
    { id: 'boss', x: 500, y: 100, label: '양말 반장', sub: '짝 맞추기 확인', tag: '매주 교대', icon: 'bot' },
    { id: 'a', x: 330, y: 340, label: '침실', at: 1, icon: 'bot' },
    { id: 'b', x: 670, y: 340, label: '세탁실', at: 2, icon: 'bot' },
  ]"
  :edges="[['boss', 'a', 'v'], ['boss', 'b', 'v']]" />''', board=True)
add('Cursor', '단계마다 움직이는 마우스 커서', '''---
clicks: 2
---
<Win title="설정" :x="80" :y="60" :w="320">알림 켜기</Win>
<Cursor :path="[[700, 380], [240, 150, true], [600, 300]]" />''', board=True)
add('Chat', '말풍선이 하나씩 오르는 채팅 창', '''---
clicks: 2
---
<Chat title="우리 가족" right="실종 14짝" :bar="[20, 45, 80]" :msgs="[
  ['me', '내 빨간 양말 본 사람?', 0],
  ['ai', '나는 아니야. 세탁기한테 물어봐', 1],
  ['me', '세탁기는 말을 못 하잖아', 2],
]" />''', board=True)
add('Gantt', '왼쪽부터 자라는 일정 막대', '''---
clicks: 2
---
<Gantt title="토요일 오전" :now="[18, 45, 72]" :rows="[
  ['세탁기', [[0, 28, '모으기', 'soft', 0], [30, 98, '돌리기', 'grn', 1]]],
  ['양말 확인', [[30, 70, '양말 확인', 'red', 2]]],
]" />''', board=True)
add('Win', '제목줄이 있는 작은 창', '''<Win title="실종 목록" sub="이번 주" dot :x="60" :y="70" :w="420"><div class="big r">14짝</div></Win>
<Win title="규칙 후" dark :x="520" :y="70" :w="420"><div class="big g">3짝</div></Win>''', board=True)
add('Stamp', '찍히듯 나타나는 도장', '''---
clicks: 1
---
<Win title="규칙 후" :x="300" :y="70" :w="420"><div class="big g">3짝</div></Win>
<Stamp :at="1" :x="460" :y="300" :rot="-4">사건 해결</Stamp>''', board=True)
add('Bot', '표정이 바뀌는 픽셀 로봇', '<p><Bot mood="happy" tag="신입" /> <Bot mood="sweat" tag="선배" /></p>')
add('Problem', '코딩 문제 상자(난이도 · 번호 · 시간)', '''<Problem tier="맛보기" level="0" id="120806" time="15">

정수 `num1`과 `num2`가 주어질 때, `num1`을 `num2`로 나눈 값에 1,000을 곱한 뒤 정수 부분을 return 하세요.

</Problem>''')

# ── jussam · noel · mitten 계열 ──────────────────────────────────────────
add('Card', '머리표 · 제목 카드(k · t, Panel 모양)', '''<Grid cols="2" gap="18">
<Card acc k="web" t="리뷰어 쏠림">리뷰의 70%가 두 사람에게 몰린다</Card>
<Card acc k="mobile" t="큰 PR">PR 평균 900줄, 리뷰 대기 2.5일</Card>
</Grid>''', v='kt')
add('Panel', '머리표 · 제목이 있는 카드', '''<Panel lg acc k="why it matters" t="리뷰가 빨라진 이유">

테스트가 있으면 리뷰어가 직접 돌려 보지 않아도 된다

</Panel>''')
add('Stat', '큰 숫자 카드(n · fill 눈금 막대)', '''<Grid cols="3">
<Stat n="42" unit="회" label="9월 배포 횟수" :fill="84" :mark="50" scale="50회" />
<Stat n="2.1" unit="%" label="배포 실패율" :fill="21" scale="10%" />
<Stat n="40" unit="분" label="핫픽스 리드타임" :fill="33" scale="2시간" />
</Grid>''', v='n')
add('Kicker', '쪽 끝 맺음말', '''<Kicker>알림 확인이 배포 작업의 세 배</Kicker>

<Kicker muted>규칙보다 먼저, 기다리는 시간이 보이게 만든다</Kicker>''')
add('Note', '작은 주석', '<Note>참고 · 설문 응답 31명, 주 단위 자기 보고 기준<br>회의 시간은 캘린더 집계와 10% 안팎 차이</Note>')
add('Hero', '표지의 큰 숫자 한 개', '''---
layout: cover
mesh: soft
---
<Hero n="42" unit="회" caption="7월 11회 → 9월 42회">

## 한 달 배포 횟수, 세 달 만에 네 배

</Hero>''')
add('Agenda', '파트 번호가 붙은 목차', '''<Agenda>
<Item part="1" title="배포 파이프라인">자동화 전후, 배포 주기와 실패율</Item>
<Item part="2" title="코드 리뷰">리뷰 대기 시간과 리뷰어 분포</Item>
</Agenda>''')
add('NumList', '번호 목록', '''<NumList>
<Item title="PR은 400줄 이하">넘으면 자동으로 분할 요청 코멘트</Item>
<Item title="리뷰어 자동 배정">최근 2주 리뷰 수가 적은 사람부터</Item>
</NumList>''')
add('Item', 'Agenda · NumList 의 한 줄', '''<NumList>
<Item title="PR은 400줄 이하">넘으면 자동으로 분할 요청 코멘트</Item>
</NumList>''')
add('BeforeAfter', '전후 비교', '''<BeforeAfter>
<Side from k="before" v="빨리 끄기">복구 시간만 재고 끝<br>같은 장애가 다음 달에 또 난다</Side>
<Side to k="after" v="다시 안 나게">포스트모템 액션 아이템을 추적<br>재발 건수를 지표로 본다</Side>
</BeforeAfter>''')
add('Side', 'BeforeAfter 의 한쪽', '''<BeforeAfter>
<Side from k="before" v="빨리 끄기">복구 시간만 재고 끝</Side>
<Side to k="after" v="다시 안 나게">재발 건수를 지표로 본다</Side>
</BeforeAfter>''')
add('Timeline', '날짜 축 타임라인(events)', '''---
timeline:
  start: 2026-07-01
  end: 2026-10-01
  events:
    - { date: 2026.07.14, name: CI 캐시 도입, org: platform, desc: 빌드 시간 14분 → 6분 }
    - { date: 2026.09.22, name: 카나리 배포, org: platform · sre, desc: 5% 트래픽으로 먼저 검증, hl: true }
---
<Timeline v-bind="$frontmatter.timeline" />''', v='events')
add('Gauge', '반원 게이지', '<Gauge :value="91" label="자동 배포 비율" note="수동 배포는 핫픽스뿐" />')
add('Slope', '두 시점을 잇는 기울기', '<Slope k="deploy frequency" t="주당 배포 횟수" :from="[\'7월\', 3]" :to="[\'9월\', 11]" :max="12" unit="회" />')
add('Funnel', '단계마다 좁아지는 퍼널', '''<Funnel title="분기 장애 처리 단계 · 건수" :rows="[['알림 발생', '184', 100], ['사람이 확인', '61', 72], ['장애로 분류', '12', 46], ['포스트모템', '5', 30]]" />''')
add('Branch', '하나에서 갈라지는 분기', '''<Branch src="알림 184건">
<Card k="01" t="자동 복구 가능">재시도로 해결</Card>
<Card k="02" t="정보성">일일 요약으로 묶는다</Card>
<Card k="03" t="즉시 대응">온콜에게만 보낸다</Card>
</Branch>''')
add('HBar', '가로 막대(강조 한 줄)', '''<HBar title="운영 시간 중 비중 · 단위 %" :rows="[['알림 확인', 18.5, true], ['배포 작업', 6.2], ['장애 대응', 11.8]]" :max="25" />''')
add('Meter', '눈금이 있는 미터', '''<Meter label="서비스 저장소" value="64%" :fill="64" scale="전체 100%" foot="분기 초 41%" />
<Meter label="라이브러리 저장소" value="83%" :fill="83" scale="전체 100%" foot="분기 초 70%" />''')
add('ColBars', '묶음 세로 막대', '''---
bars:
  labels: ['7월', '8월', '9월']
  max: 60
  unit: 시간
  groups:
    - { name: web, legend: web 리뷰 대기, values: [52, 31, 18] }
    - { name: mobile, legend: mobile 리뷰 대기, values: [null, 58, 49] }
---
<ColBars v-bind="$frontmatter.bars" />''')
add('Mul', '곱으로 묶는 카드 줄', '''<Mul>
<Card lg acc k="axis 01" t="자동화">사람이 반복하는 일을 없앤다</Card>
<Card lg acc k="axis 02" t="가시성">보이지 않으면 고칠 수 없다</Card>
<Card lg acc k="axis 03" t="규칙">PR 크기 · 리뷰 배정</Card>
</Mul>''')
add('Formula', '낱말로 쓰는 식', '''<Formula :tokens="['자동화', '×', '가시성', '×', '0', '=', '0']" note="하나라도 0이면 결과도 0" />''')
add('Figure', '그림 한 장(캡션 · 높이)', '''<Figure h="380" caption="표지 그림">
<img src="./img/jussam-cover.jpg" alt="표지 그림" />
</Figure>''')
add('Roadmap', '단계 띠와 작업 막대 로드맵', '''---
roadmap:
  stages: ['계획', '개발', '리뷰', '배포']
  bands:
    - { label: 개발팀, from: 0, to: 2.4, row: 1 }
    - { label: 플랫폼팀, from: 2.4, to: 4, row: 1 }
  rows:
    - { label: 설계 문서, from: 0, to: 1 }
    - { label: 자동 테스트, from: 1, to: 4 }
---
<Roadmap v-bind="$frontmatter.roadmap" />''')
add('NodeMap', '좌표로 놓는 흐름도', '''---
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
<NodeMap v-bind="$frontmatter.nodemap" />''')
add('Eras', '시대마다 쌓이는 영역도', '''---
eras:
  ticks: ["1950's", "1960's", "1970's", "1980's", "1990's", "2000's", "2010's", "2020's"]
  height: 320
  step: 56
  layers:
    - { title: Artificial<br>Intelligence, from: 0, items: [Rule-Based Systems, Computer Vision] }
    - { title: Machine<br>Learning, from: 3, items: [Supervised Learning, Unsupervised Learning] }
    - { title: Deep<br>Learning, from: 6, items: ['ANN, CNN, RNN'] }
---
<Eras v-bind="$frontmatter.eras" />''')

# ── editorial ─────────────────────────────────────────────────────────────
add('Review', '잘한 점과 한계를 맞대는 총평판', '''<Review :good="[
  '세 자료를 날짜와 자치구로 맞춰 한 표로 묶었습니다.',
  '그래프마다 자치구별 표와 기술통계를 함께 실었습니다.'
]" :limits="[
  {text:'날씨와 생활인구를 따로 보여 주었습니다.'},
  {text:'어느 쪽이 대여를 늘렸는지 가를 수 없습니다.'}
]" foot="이 한계는 그래프를 더 그려서는 풀리지 않습니다." />''')
add('Bars', '비율 가로 막대(items)', '''<Bars title="맑은 날 대여 비율" :items="[{label:'도심권',value:71.2},{label:'동남권',value:82.9}]" note="최종 보고서 p.12" />''', v='items')
add('Trend', '꺾은선 추세와 사실 칸', '''<Trend title="월별 대여 건수(만 건)" :points="[
  {label:'25.01',value:82},{label:'25.02',value:88},{label:'25.03',value:121},{label:'25.04',value:168}
]" :marks="[{at:2,text:'대여소 증설'}]" :min="50" :max="250" unit="만 건"
  factsTitle="월평균 기온과의 상관계수" :facts="[{value:'0.62',label:'2025년'}]" />''')
add('Dumbbell', '두 값을 잇는 덤벨 비교', '''<Dumbbell title="요인과 월 대여 건수의 상관계수" aLabel="25개 자치구" bLabel="1위 구 제외" :rows="[
  {label:'대여소 수',a:0.78,b:0.52},{label:'생활인구',a:0.61,b:0.34}
]" />''')
add('Flow', '단계 카드 흐름도(steps)', '''<Flow :steps="[
  {kicker:'출발점', title:'따로 그린 날씨와 생활인구', text:'둘을 함께 맞춘 관계에는 아직 답하지 않았습니다.'},
  {kicker:'필요한 결론', title:'다른 조건을 맞춘 관계', text:'대여소 수가 같을 때, 기온이 높은 달에 대여가 더 많은가'},
  {kicker:'필요한 분석', title:'선형회귀', text:'여러 요인을 한 모델에 함께 넣습니다.'}
]" />''', v='steps')
add('Lanes', '질문별 흐름 띠', '''<Lanes :heads="['출발점','필요한 결론','필요한 분석']" :lanes="[
  {tag:'Q1', title:'날씨', steps:[
    {kicker:'맑은 날 비율 비교', text:'기온과 강수가 함께 움직입니다.'},
    {kicker:'다른 조건을 맞춘 관계', text:'기온이 같을 때 강수일이 많은 달에 대여가 적은가'},
    {kicker:'선형회귀', text:'기온과 강수일을 함께 넣습니다.'}
  ]}
]" />''')
add('VarGrid', '변수 카드판(종속 · 독립)', '''<VarGrid :target="{name:'1천 명당 월 대여 건수', type:'연속형', src:'새로 만듦', text:'월 대여 건수를 생활인구로 나눔.'}" :items="[
  {name:'월평균 기온', type:'연속형', src:'원본', text:'기상청 서울 관측소 값임.'},
  {name:'자전거도로 길이', type:'연속형', src:'새로 가져옴', text:'서울 열린데이터광장 자료임.'}
]" :cols="2" />''')
add('Hypo', '귀무 · 대립가설 비교표', '''<Hypo :items="[
  {label:'월평균 기온', tag:'Q1', h0:'다른 조건이 같으면 기온이 높아도 대여 건수는 같다.', h1:'다른 조건이 같아도 기온에 따라 대여 건수가 다르다.'},
  {label:'생활인구', tag:'Q2', h0:'생활인구가 달라도 대여 건수는 같다.', h1:'생활인구에 따라 대여 건수가 다르다.'}
]" />''')
add('HypoGrid', '가설 카드', '''<HypoGrid :items="[
  {label:'월평균 기온', tag:'Q1 · 예상 ①', h0:'기온과 대여 건수는 관계가 없다.', h1:'기온이 높을수록 대여가 많다.'},
  {label:'강수일 수', tag:'Q1', h0:'강수일과 대여 건수는 관계가 없다.', h1:'강수일이 많을수록 대여가 적다.'}
]" :cols="2" />''')
add('Stats', '큰 숫자 칸', '''<Stats :items="[
  {label:'분석 단위', value:'600', unit:'행', text:'25개 구 × 24개월입니다.'},
  {label:'데이터 보완', value:'+2', unit:'변수', text:'면적과 자전거도로 길이를 새로 가져옵니다.'}
]" />''')
add('Checklist', '값이 붙은 점검 목록', '''<Checklist :rows="[
  {label:'관측값 수', value:'600', unit:'행', text:'독립변수는 4~5개까지 넣을 수 있습니다.'},
  {label:'겹치는 요인', value:'0.71', unit:'상관계수', text:'VIF로 겹침 정도를 확인하세요.'}
]" />''')
add('StepTrack', '판정이 붙은 진행 단계', '''<StepTrack :steps="[
  {name:'계획서', state:'done', verdict:'✅ 승인', date:'2026-12-02', text:'지적 6건 모두 반영'},
  {name:'데이터 점검 · EDA', state:'now', verdict:'⛔ 재제출', date:'2026-12-06', text:'다음 제출: EDA(2차)'},
  {name:'모델링', state:'todo', text:'회귀 적합과 가정 검정'}
]" />''')
add('Donut', '비율 도넛', '''<Donut title="원본 600행의 행방" :items="[
  {label:'분석 표본', value:80}, {label:'결측 제외', value:15}, {label:'이상치 제외', value:5}
]" center="480" centerLabel="분석에 쓴 행" />''')
add('Waffle', '10 × 10 칸 비율', '''<Waffle title="100개 구-월로 줄여 보면" :items="[
  {label:'강수일 10일 이상', value:12.5, text:'600행 중 75행'},
  {label:'대여소 증설 달', value:38, text:'228행'}
]" />''')
add('CanCannot', '말할 수 있는 것과 없는 것', '''<CanCannot :can="['기온이 높은 달에 대여 건수가 많은 경향이 있다.']" :cannot="['날이 따뜻해지면 사람들이 자전거를 더 많이 탄다.']" :notes="[
  '자치구 · 월 합계라서 한 사람의 선택으로 옮겨 말할 수 없습니다.'
]" />''')


add('Reading', '책 한 권을 읽는 쪽. 클릭 0~5에 이야기 · 원문 · 소식 · 주의 · 행운 물건 · 마지막 문장(그림은 마지막 문장)', '''---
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
/>''')
add('Shelf', '책 다섯 권의 표지 그림 고르기. 클릭하면 번호가 나타남', '''---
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

<Shelf words="오늘 밤 펼칠 책을 골라 주세요" :books="books" />''')
add('Night', '책 이야기의 여는 쪽 · 닫는 쪽. art는 study · closed · 그림 주소', '''
<Night art="study" :top="128" :moves="[{ kind: 'glow', at: [1172, 392, 150] }]">
<div class="u-night-name">열두 번째 밤</div>
<div class="u-brand">헌책방</div>
<div class="u-date">눈 오는 저녁 여덟 시</div>
<div class="u-subtitle"><div>주인이 자리를 비운 사이</div><div>책장이 먼저 말을 걸었습니다</div></div>
</Night>''')
add('Moves', '그림 위의 작은 움직임(눈 · 먼지 · 안개 · 등불 · 물결)', '''
<script setup>
import yard from './img/seoga/cover/yard.webp'
</script>

<div style="position:relative; width:380px; height:437px; margin:0 auto; overflow:hidden">
<img :src="yard" alt="눈 쌓인 마당의 눈사람" style="position:absolute; inset:0; width:100%; height:100%; object-fit:cover">
<Moves :moves="[{ kind: 'snow', inside: '0 0, 380 0, 380 437, 0 437' }]" />
</div>''')
add('SeaMap', '항해 지도 그림판. 조각으로 만든 장면을 클릭 단계마다 그림', '''---
clicks: 1
---

<script setup>
import { trip } from './art/gallery-scenes'
</script>

<SeaMap :scene="trip" w="860" />''')
add('MapLabel', '항해 지도 그림 위의 글(단계 · 색 · 색 면)', '''---
clicks: 1
---

<script setup>
import { plan } from './art/gallery-scenes'
</script>

<SeaMap :scene="plan" w="860">
<MapLabel x="350" y="346" size="48">떠나는 항구</MapLabel>
<MapLabel x="930" y="346" size="48" at="1" tone="route">닿을 섬</MapLabel>
<MapLabel x="640" y="140" w="480" size="40" chip>두 곳을 잇는 뱃길</MapLabel>
</SeaMap>''')
add('Standee', '서 있는 강사 캐릭터(쭈쌤 · 호쌤). 덱의 그림도 세움', '''
<script setup>
import { pier } from './art/gallery-scenes'
</script>

<SeaMap :scene="pier" w="860">
<Standee who="쭈쌤" pose="guide" x="500" h="500" />
<Standee who="호쌤" pose="wave" x="820" h="500" shadow />
</SeaMap>''')
# 모양 고르기 이름의 나머지 모양: 같은 그림을 그리는 컴포넌트의 사용 예를 이름만 바꿔 쓴다
same_as('Bars', '묶음 세로 막대(labels · groups, ColBars 모양)', 'ColBars', 'groups')
same_as('Flow', '좌표로 놓는 흐름도(nodes · edges, NodeFlow 모양)', 'NodeFlow', 'nodes')
same_as('Stat', '큰 숫자 칸(v · top · sub, Metric 모양)', 'Metric', 'v')
same_as('Chip', '점이 붙는 작은 딱지(kind=grn · blu … · dot, Pill 모양)', 'Pill', 'dot')


def aliases(theme):
    """{원본 이름: [다른 이름 …]}: 테마 components 의 다시 내보내기 가운데 파일 이름이 원본과 다른 것(OnairChip → Pill …)"""
    out = {}
    for p in sorted((ROOT / theme / 'components').glob('*.ts')):
        m = re.search(r"_core/components/(\w+)", p.read_text())
        if m and m.group(1) != p.stem:
            out.setdefault(m.group(1), []).append(p.stem)
    return out


def cells():
    """(그림을 찍을 칸 [(칸 id, 이름, 설명, 사용 예, 보드 여부)], 그림 없는 부품 [(이름, 설명)]). 모양이 여럿인 이름은 붙여 놓는다"""
    names = {p.stem for p in (ROOT / '_core/components').glob('*.vue')}
    missing = names - {e[0] for e in SNIPPETS.values()}
    if missing:
        sys.exit(f'사용 예가 없는 컴포넌트: {" · ".join(sorted(missing))}. tools/gallery.py 의 add() 로 더하세요')
    drawn = {cid for cid, e in SNIPPETS.items() if e[2]}
    if set(KIND) != drawn:
        sys.exit(f'유형이 없거나 남는 칸: {" · ".join(sorted(set(KIND) ^ drawn))}. KIND 를 고치세요')
    order = list(dict.fromkeys(e[0] for e in SNIPPETS.values()))
    out, parts = [], []
    for cid, (name, desc, md, board) in sorted(SNIPPETS.items(), key=lambda kv: order.index(kv[1][0])):
        if md is None:
            parts.append((name, desc))
        else:
            out.append((cid, name, desc, md, board))
    return out, parts


def split_front(md):
    m = re.match(r'---\n(.*?)\n---\n', md, re.S)
    return (m.group(1), md[m.end():]) if m else ('', md)


def slide(theme, cell):
    _, name, desc, md, board = cell
    front, body = split_front(md)
    if board:   # 좌표 컴포넌트는 보드(1000×500) 위에: onair 는 head 머리말이 보드 쪽을 만들고, hossam 은 oa-stage 상자
        if theme == 'onair':
            front = (front + '\n' if front else '') + f'head: {name}'
        else:
            body = f'<div class="oa-stage">\n{body}\n</div>'
    return f'\n---\n{front}\n---\n\n{body}\n' if front else f'\n---\n\n{body}\n'


# 표지 사용 예에서 뺄 덱 옵션(_core/deck.ts 의 공통 옵션과 theme)
DECK_KEYS = ('theme', 'sidebar', 'colorMode', 'exportDark', 'fontScale', 'manuscript')
COMMENT = re.compile(r'<!--.*?-->\n*', re.S)


def layouts(theme):
    """탭 맨 앞의 두 칸(cells() 의 칸 모양): 예제 덱의 표지(첫 쪽)와 첫 간지(없으면 SECTION)"""
    md = (ROOT / 'docs/examples' / f'{EXAMPLE.get(theme, theme)}-example.md').read_text()
    front, rest = split_front(md)
    front = '\n'.join(ln for ln in front.split('\n') if ln.split(':')[0] not in DECK_KEYS)
    cover = f'---\n{front}\n---\n\n' + COMMENT.sub('', rest.split('\n---\n', 1)[0]).strip()
    m = re.search(r'\n---\n(layout: section(?:\n(?!---\n)[^\n]*)*)\n---\n(.*?)(?=\n---\n)', md, re.S)
    section = f'---\n{m.group(1)}\n---\n\n' + COMMENT.sub('', m.group(2)).strip() if m else SECTION[theme]
    return [('cover', 'cover', '표지 레이아웃', cover, False), ('section', 'section', '간지 레이아웃', section, False)]


def decks():
    cs, _ = cells()
    for t, mode in THEMES.items():
        cover, section = layouts(t)
        front, body = split_front(cover[3])   # 표지는 덱 머리말과 한 쪽이 된다
        head = f'---\ntheme: ../../{t}\nsidebar: false\n' + ('colorMode: light\n' if mode == 'light' else '') + front + '\n---\n\n'
        head += '<!-- tools/gallery.py 가 만든 파일. 고치려면 그 도구의 사용 예를 고친 뒤 다시 만든다 -->\n\n'
        # 1쪽 표지, 2쪽 간지, 컴포넌트는 셋째 쪽부터
        out = head + body + '\n' + ''.join(slide(t, c) for c in [section] + cs)
        (ROOT / 'docs/examples' / f'gallery-{t}.md').write_text(out)
        print(t, len(cs) + 2, '쪽')


def shots(dist_root):
    out_dir = SITE / 'img/gallery'
    out_dir.mkdir(parents=True, exist_ok=True)
    cs, _ = cells()
    for t, mode in THEMES.items():
        prefix = Path('/tmp/gallery-shots') / t
        ids = [c[0] for c in layouts(t) + cs]
        spec = ','.join(f'{i + 1}?clicks=9:{cid}' for i, cid in enumerate(ids))   # 단계가 있는 쪽은 마지막 단계
        subprocess.run([sys.executable, str(ROOT / 'tools/capture.py'), f'{dist_root}/{t}', str(prefix), spec,
                        '--mode', mode, '--anim'], check=True)
        for cid in ids:
            im = Image.open(f'{prefix}-{cid}.jpg').convert('RGB').resize((640, 360), Image.LANCZOS)
            im.save(out_dir / f'{t}-{cid}.jpg', quality=72, optimize=True, progressive=True)


def page():
    tabs, panels = [], []
    cs, parts = cells()
    count = len({c[1] for c in cs}) + len(parts)
    note = f'<p class="parts">그림 없는 부품: {" · ".join(f"{n}({d})" for n, d in parts)}</p>'
    for i, t in enumerate(THEMES):
        checked = ' checked' if i == 0 else ''
        tabs.append(f'<input type="radio" name="theme" id="t-{t}"{checked}><label for="t-{t}">{t}</label>')
        alias = aliases(t)
        items = []
        for cid, name, desc, md, _ in layouts(t) + cs:
            k = KIND.get(cid, 'layout')
            other = f'<span class="alias">다른 이름 {" · ".join(alias[name])}</span>' if name in alias else ''
            items.append(
                f'<article class="k-{k}"><img src="img/gallery/{t}-{cid}.jpg" alt="{t}의 {name}" width="640" height="360" loading="lazy" decoding="async">'
                f'<h2>{name}{other}</h2><p>{html.escape(desc)}</p>'
                f'<pre><code>{html.escape(md)}</code></pre></article>')
        panels.append(f'<section class="panel" id="p-{t}"><p class="lead"><a href="{t}.html">{t} 매뉴얼</a> · 표지 · 간지와 컴포넌트 {count}종, 그림 {len(items)}칸</p>'
                      f'<div class="grid">{"".join(items)}</div>{note}</section>')
    # 고른 탭의 칸만 보이게: 테마 목록에서 만든다
    show = ', '.join(f'#t-{t}:checked ~ #p-{t}' for t in THEMES) + ' { display: block; }'
    # 유형 단추: 고른 유형이 아닌 칸을 숨긴다. 탭과 다른 라디오 묶음이라 탭을 바꿔도 그대로
    tabs += ['<div class="fbar">유형</div>', '<input type="radio" name="kind" id="f-all" checked><label class="f" for="f-all">전체</label>']
    for k, label in KINDS.items():
        tabs.append(f'<input type="radio" name="kind" id="f-{k}"><label class="f" for="f-{k}">{label}</label>')
        show += f'\n#f-{k}:checked ~ .panel article:not(.k-{k}) {{ display: none; }}'
    out = TEMPLATE.replace('{{SHOW}}', show).replace('{{TABS}}', '\n'.join(tabs)).replace('{{PANELS}}', '\n'.join(panels))
    (SITE / 'components.html').write_text(out)


TEMPLATE = '''<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>컴포넌트 갤러리 · Slidev Themes</title>
<meta name="description" content="Slidev Themes의 컴포넌트를 테마별로 실제 그린 모양으로 모아 본 갤러리. 칸마다 이름, 한 줄 설명, 사용 예">
<meta name="color-scheme" content="light">
<link rel="canonical" href="https://hossam.kr/slidev-themes/components.html">
<link rel="stylesheet" href="manual.css">
<link rel="stylesheet" href="gallery.css">
<link rel="stylesheet" href="../apps/hossam-nav.css">
<style>{{SHOW}}</style>
</head>
<body>
<nav class="hossam-nav" data-app="slidev-themes" aria-label="호쌤 사이트"><div><a href="https://hossam.kr/">hossam.kr</a><a href="https://blog.hossam.kr/">블로그</a></div></nav>
<!-- slidev-themes 저장소의 tools/gallery.py page 가 만든 파일. 그림은 img/gallery/ -->
<header><a class="brand" href="./">Slidev Themes</a><h1>컴포넌트 갤러리</h1>
<p>모든 테마가 같은 컴포넌트를 씁니다. 테마 탭을 누르면 같은 코드를 그 테마로 빌드해 찍은 모양으로 바뀝니다. 그림 아래 코드는 그 그림을 만든 쪽 본문입니다. Card · Bars · Flow · Stat · Chip은 받은 프롭으로 모양을 고르므로 모양마다 칸을 따로 둡니다. 탭마다 맨 앞에 그 테마의 표지 · 간지가 있고, 유형 단추로 고른 유형만 볼 수 있습니다.</p></header>
<main>
{{TABS}}
{{PANELS}}
</main>
</body>
</html>
'''

if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else ''
    if cmd == 'decks':
        decks()
    elif cmd == 'shots':
        shots(sys.argv[2])
    elif cmd == 'page':
        page()
    else:
        sys.exit(__doc__)
