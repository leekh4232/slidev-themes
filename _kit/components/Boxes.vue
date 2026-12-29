<!-- 변수 상자. 메모리에 만들어진 변수를 이름표가 붙은 상자로 보여 준다.
  steps[].boxes: [{ name: num1, type: int, value: 1234, tone: red }]
    그 단계부터 보이는 상자. value 를 빼면 아직 값이 없는 상자(?)가 된다 -->
<script setup lang="ts">
import { computed } from 'vue'
import { lastWith, useStep } from '../step'

type Box = { name: string; type?: string; value?: string | number; tone?: string }
const props = defineProps<{ steps: { boxes?: Box[] }[] }>()
const click = useStep()
const boxes = computed(() => lastWith(props.steps, click.value, 'boxes')?.boxes ?? [])
</script>

<template>
  <div class="boxes">
    <div v-for="b in boxes" :key="`${b.name}|${b.value}|${b.tone}`" class="vbox" :class="[b.tone, { empty: b.value === undefined }]">
      <b>{{ b.name }}</b>
      <span>{{ b.value ?? '?' }}</span>
      <small v-if="b.type">{{ b.type }}</small>
    </div>
  </div>
</template>
