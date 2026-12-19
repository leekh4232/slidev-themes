<!-- onair 테마에서 가져옴(hossam 색 · 직각 규칙으로 다듬음). 채팅 창. 말풍선이 정한 단계에 하나씩 올라온다. 오른쪽 칸(슬롯)에 미리보기 같은 것을 넣을 수 있다.
  <Chat title="AI 에이전트" right="⏱ 0:00" :msgs="[['me', '로그인 화면 만들어줘', 0], ['ai', '완료 ✓', 1], ['ai', '...', 2, 3]]" />
  msgs: [누가, 글, 나타나는 단계, 사라지는 단계]. 누가: me(오른쪽 진한 말풍선) · ai(왼쪽 옅은 말풍선). 글 '...' 은 입력 중 점 세 개
  title · right: 머리 제목과 오른쪽 작은 글 · input: 아래 입력 칸 글(기본 '메시지 입력') · bar: 머리 아래 진행 막대 단계별 % 배열 -->
<script setup>
import { computed } from 'vue'
import { useStep } from '../step'
const props = defineProps({ title: { type: String, default: 'AI 에이전트' }, right: String, msgs: { type: Array, default: () => [] }, input: { type: String, default: '메시지 입력' }, bar: [Number, Array] })
const { pick, seen } = useStep()
const shown = computed(() => props.msgs.map((m, i) => ({ i, who: m[0], text: m[1], on: seen(m[2] ?? 0, m[3]) })).filter(m => m.on))
const pct = computed(() => pick(props.bar))
</script>
<template>
  <div class="oa-chat">
    <div class="chat-main">
      <div class="chat-head"><i class="win-dot" /><b>{{ title }}</b><span class="sp" /><em v-if="right">{{ right }}</em></div>
      <div v-if="pct !== undefined" class="chat-bar"><i :style="{ width: pct + '%' }" /></div>
      <TransitionGroup name="msg" tag="div" class="chat-msgs">
        <div v-for="m in shown" :key="m.i" class="msg" :class="m.who">
          <span v-if="m.text === '...'" class="typing"><i /><i /><i /></span>
          <span v-else>{{ m.text }}</span>
        </div>
      </TransitionGroup>
      <div class="chat-input"><span>{{ input }}</span><b>↑</b></div>
    </div>
    <div v-if="$slots.default" class="chat-side"><slot /></div>
  </div>
</template>
