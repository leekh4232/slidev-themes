<!-- 작은 그림(직접 그린 SVG). 테마 색 변수로 칠해 밝은 · 어두운 화면 모두에서 보인다. <Glyph name="folder" :size="96" />
  name: folder(폴더) · file(완성 파일 ✓) · terminal(명령 창) · chat(대화창 말풍선) · size: 한 변 px(기본 96) -->
<script setup>
defineProps({ name: { type: String, required: true }, size: { type: Number, default: 96 } })
</script>

<template>
  <svg class="glyph" viewBox="0 0 160 160" :width="size" :height="size" aria-hidden="true">
    <g v-if="name === 'folder'">
      <path class="g-tab" d="M14 34 H64 L76 48 H146 V132 H14 Z" /><rect class="g-acc" x="14" y="58" width="132" height="74" />
    </g>
    <g v-else-if="name === 'file'">
      <path class="g-paper" d="M34 14 H104 L128 38 V146 H34 Z" /><path class="g-paper" d="M104 14 V38 H128" />
      <path class="g-line" d="M52 66 H110 M52 86 H110 M52 106 H90" />
      <rect class="g-ok" x="88" y="112" width="40" height="40" /><path class="g-tick" d="M97 132 L105 140 L120 123" />
    </g>
    <g v-else-if="name === 'terminal'">
      <rect class="g-term" x="10" y="26" width="140" height="108" /><rect class="g-term-bar" x="10" y="26" width="140" height="18" />
      <path class="g-prompt" d="M30 70 L50 86 L30 102 M60 104 H96" />
    </g>
    <g v-else-if="name === 'chat'">
      <path class="g-paper" d="M14 22 H146 V112 H62 L34 138 V112 H14 Z" /><path class="g-line" d="M36 52 H124 M36 78 H100" />
    </g>
  </svg>
</template>
