<script setup lang="ts">
// 본문 쪽. 위에 테마 모양의 제목, 가운데 내용, 옆이나 아래에 말하는 호쌤. 모든 내용을 프런트매터로 적는다(KIT.md)
import { computed, ref, watch } from 'vue'
import { onSlideEnter, useSlideContext } from '@slidev/client'
import { usePart } from '../../_core/part'
import { inline, useStep } from '../step'
import CodeTalk from '../components/CodeTalk.vue'
import Stickers from '../components/Stickers.vue'
import Machine from '../components/Machine.vue'
import Boxes from '../components/Boxes.vue'
import Cells from '../components/Cells.vue'
import Blanks from '../components/Blanks.vue'
import Ring from '../components/Ring.vue'
import Teacher from '../components/Teacher.vue'

// 프런트매터가 HTML 속성으로 새지 않게 막는다
defineOptions({ inheritAttrs: false })
const { $frontmatter: fm } = useSlideContext()
const click = useStep()
const part = usePart()
const hasBoxes = computed(() => fm.steps?.some(s => s.boxes))
const step = computed(() => fm.steps?.[click.value] ?? { say: fm.say })
// 쪽을 넘겨 들어온 첫 장면은 쪽 전환이 끝나기를 기다렸다가, 그 뒤 키를 누른 장면(moved)은 바로 떠오른다
const moved = ref(false)
watch(click, () => { moved.value = true }, { flush: 'sync' })
onSlideEnter(() => { moved.value = false })
</script>

<template>
  <div class="slidev-layout kit" :class="[`at-${fm.at ?? 'left'}`, { moved }]" :data-part="part % 6">
    <component :is="fm.level === 3 ? 'h3' : 'h2'">{{ fm.title }}</component>
    <main class="kit-main">
      <CodeTalk v-if="fm.code" :file="fm.file" :code="fm.code" :steps="fm.steps" :room="fm.room ?? (hasBoxes ? 142 : fm.blank ? 90 : undefined)" />
      <Boxes v-if="hasBoxes" :steps="fm.steps" />
      <Blanks v-if="fm.blank" :blank="fm.blank" :steps="fm.steps" />
      <Stickers v-if="fm.cards" :items="fm.cards" />
      <Machine v-if="fm.machine" v-bind="fm.machine" />
      <Cells v-if="fm.rows" :rows="fm.rows" />
      <Ring v-if="fm.ring" v-bind="fm.ring" :steps="fm.steps" />
      <slot />
    </main>
    <Teacher :pose="fm.pose" :at="fm.at ?? 'left'" />
    <p :key="click" class="bubble" :class="step.tone" v-html="inline(step.say)" />
  </div>
</template>
