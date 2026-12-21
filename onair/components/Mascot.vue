<!-- 화면 캐릭터(직접 그린 SVG, hossam 에서 옮김). <Mascot pose="work" who="claude" :size="220" name="Claude Code" />
  who: claude(주황 · 머리에 별, 기본) · codex(파랑 · 네모 몸과 안테나) · genai(보라 말풍선 몸 · 대화형 생성형 AI. 팔다리 없음) · user(회색 사람. 팔다리 없음)
  pose: idle(기본) · wave(인사) · think(생각 중) · work(노트북으로 일하는 중) · done(완료 ✓)
    배열이면 클릭 단계마다 바뀐다(:pose="['think', 'work', 'done']" + 쪽 프런트매터 clicks)
  size: 높이 px(기본 220) · name: 아래 이름표 · still: 들썩임 끄기 -->
<script setup>
import { computed } from 'vue'
import { useStep } from '../step'
const props = defineProps({ pose: { type: [String, Array], default: 'idle' }, who: { type: String, default: 'claude' }, size: { type: Number, default: 220 }, name: String, still: Boolean })
const { pick } = useStep()
const p = computed(() => pick(props.pose) ?? 'idle')
const robot = computed(() => props.who === 'claude' || props.who === 'codex')
// 얼굴은 claude 몸 기준 좌표로 그리고, 머리가 작은 user 는 위로 옮긴다. 생각 중에는 눈동자가 오른쪽 위를 본다
const faceY = computed(() => (props.who === 'user' ? -26 : 0))
const look = computed(() => (p.value === 'think' ? 'translate(3 -5)' : undefined))
</script>

<template>
  <div class="mascot" :class="[who, p, { still }]">
    <svg viewBox="0 0 200 200" :width="size" :height="size" role="img" :aria-label="name ?? who">
      <!-- 몸 -->
      <g v-if="who === 'claude'">
        <path class="m-star" d="M100 14 L105 27 L118 32 L105 37 L100 50 L95 37 L82 32 L95 27 Z" />
        <path class="m-body" d="M40 150 L40 118 C40 76 66 52 100 52 C134 52 160 76 160 118 L160 150 Z" />
      </g>
      <g v-else-if="who === 'codex'">
        <line class="m-dark" x1="100" y1="52" x2="100" y2="30" stroke-width="6" />
        <rect class="m-star" x="92" y="18" width="16" height="16" />
        <rect class="m-body" x="42" y="52" width="116" height="98" rx="22" />
      </g>
      <g v-else-if="who === 'genai'">
        <path class="m-body" d="M38 52 H162 V146 H90 L62 172 V146 H38 Z" />
      </g>
      <g v-else>
        <path class="m-dark" d="M48 176 C48 132 72 114 100 114 C128 114 152 132 152 176 Z" />
        <circle class="m-body" cx="100" cy="72" r="38" />
      </g>

      <!-- 발 · 팔(claude · codex 만) -->
      <g v-if="robot" class="m-limb">
        <rect class="m-dark" x="62" y="146" width="26" height="18" />
        <rect class="m-dark" x="112" y="146" width="26" height="18" />
        <path v-if="p === 'work'" d="M44 116 L66 136 M156 116 L134 136" />
        <path v-else-if="p === 'think'" d="M44 116 L30 136 M156 112 L150 126" />
        <path v-else-if="p === 'wave'" d="M44 116 L30 136 M156 108 L178 80" />
        <path v-else d="M44 116 L30 136 M156 116 L170 136" />
      </g>

      <!-- 얼굴 -->
      <g :transform="`translate(0 ${faceY})`">
        <g v-if="p === 'done' || p === 'wave'" class="m-line">
          <path d="M70 98 Q78 88 86 98" /><path d="M114 98 Q122 88 130 98" />
        </g>
        <g v-else-if="p === 'work'" class="m-eye">
          <rect x="69" y="98" width="18" height="7" /><rect x="113" y="98" width="18" height="7" />
        </g>
        <g v-else class="m-eye" :transform="look">
          <ellipse cx="78" cy="95" rx="8" ry="11" /><ellipse cx="122" cy="95" rx="8" ry="11" />
          <circle class="m-shine" cx="81" cy="91" r="3" /><circle class="m-shine" cx="125" cy="91" r="3" />
        </g>
        <path v-if="p === 'done' || p === 'wave'" class="m-eye" d="M88 114 Q100 132 112 114 Z" />
        <path v-else-if="p === 'think'" class="m-line" d="M94 119 L106 119" />
        <path v-else class="m-line" d="M91 116 Q100 124 109 116" />
        <g v-if="who !== 'user'" class="m-cheek"><ellipse cx="62" cy="112" rx="8" ry="5" /><ellipse cx="138" cy="112" rx="8" ry="5" /></g>
      </g>

      <!-- 포즈 소품 -->
      <g v-if="p === 'work'" class="m-laptop">
        <rect x="58" y="128" width="84" height="34" /><rect class="m-screen" x="64" y="133" width="72" height="24" />
        <path class="m-code" d="M70 140 H96 M70 146 H112 M70 152 H88" />
        <rect x="50" y="162" width="100" height="6" />
      </g>
      <g v-if="p === 'think'" class="m-bubble">
        <rect x="150" y="34" width="8" height="8" /><rect x="164" y="34" width="8" height="8" /><rect x="178" y="34" width="8" height="8" />
      </g>
      <g v-if="p === 'done'" class="m-badge">
        <rect x="148" y="22" width="40" height="40" /><path d="M157 42 L165 50 L180 33" />
      </g>
    </svg>
    <span v-if="name" class="mascot-name">{{ name }}</span>
  </div>
</template>
