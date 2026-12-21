<script setup lang="ts">
// 하지 말 것 · 할 것. 두 칸을 나란히 두고 왼쪽에 큰 빨간 ✕, 오른쪽에 큰 초록 ✓ 를 단다. 오른쪽 칸은 클릭하면 나온다.
//   lead: 위의 작은 줄(어떤 상황의 규칙인지).  bad · good: 칸의 큰 글.  badNote · goodNote: 그 아래 작은 설명
defineProps<{ lead?: string; bad: string; good: string; badNote?: string; goodNote?: string }>()
</script>

<template>
  <div class="dodont cx">
    <div v-if="lead" class="cx-lead">{{ lead }}</div>
    <div class="dodont-cols">
      <div class="dodont-col bad">
        <div class="dodont-mark" aria-hidden="true">✕</div>
        <div class="dodont-text">{{ bad }}</div>
        <div v-if="badNote" class="dodont-note">{{ badNote }}</div>
      </div>
      <div v-click class="dodont-col good cx-rise">
        <div class="dodont-mark" aria-hidden="true">✓</div>
        <div class="dodont-text">{{ good }}</div>
        <div v-if="goodNote" class="dodont-note">{{ goodNote }}</div>
      </div>
    </div>
  </div>
</template>
