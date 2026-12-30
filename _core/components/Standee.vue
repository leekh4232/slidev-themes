<!-- 쪽에 서 있는 캐릭터. 자리 · 크기 · 그림자를 맡는다. 상자 안의 진행자는 Host
  <Standee who="쭈쌤" pose="wave" />            강사 캐릭터(_core/cast.ts). who: 쭈쌤 | 호쌤(jju | ho), 동작 이름은 매뉴얼의 표. 없는 이름이면 기본 동작으로 선다
  <Standee pose="hello" />                      덱의 setup/main.ts 가 seaSetup 의 poses 로 넘긴 그림(who 를 적지 않았을 때)
  <Standee src="/me.png" :x="660" :h="370" />   그림 주소(바탕이 투명한 온몸 그림). pose 에 / 가 든 주소를 적어도 된다
  who 는 이 프롭 → 쪽 프런트매터 → 덱 헤더(첫 쪽 프런트매터) 순으로 읽고, 어디에도 없고 덱이 넘긴 그림도 없으면 쭈쌤
  x: 가운데 자리(px, 적지 않으면 오른쪽 끝에서 40) · y: 쪽 바닥에서 발까지(기본 78, 항로선 바로 아래) · h: 쭈쌤의 키(기본 396. 호쌤은 어울리는 키로 줄어든다) · mirror: 좌우 뒤집기 · shadow: 발밑 그림자
  voyage 에서는 쪽 프런트매터 pose · who · poseX · poseY · poseH 로 적으면 레이아웃이 세운다 -->
<script setup lang="ts">
import { computed, ref, watchEffect } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
import { CAST } from '../cast'
import { useSea } from '../sea'
const props = withDefaults(defineProps<{ who?: string; pose?: string; src?: string; x?: number | string; y?: number | string; h?: number | string; mirror?: boolean; shadow?: boolean }>(), { y: 78, h: 396 })
const { poses } = useSea()
const { $frontmatter: fm } = useSlideContext()
const { slides } = useNav()
const who = computed(() => props.who ?? fm.who ?? slides.value[0]?.meta?.slide?.frontmatter?.who)
const src = computed(() => props.src ?? (props.pose?.includes('/') ? props.pose : undefined))
// 덱이 넘긴 그림을 쓰는 자리에서는 null
const person = computed(() => src.value || (!who.value && Object.keys(poses).length) ? null : CAST[who.value] ?? CAST.jju)

const pick = <T,>(from: Record<string, T>, base: string): T => {
  if (props.pose && !from[props.pose]) console.warn(`[Standee] 동작 '${props.pose}' 이 없습니다. 쓸 수 있는 이름: ${Object.keys(from).join(' · ')}`)
  return from[props.pose ?? base] ?? from[base] ?? Object.values(from)[0]
}
const url = ref<string>()
watchEffect(async () => { url.value = src.value ?? (person.value ? await pick(person.value.poses, person.value.base)?.() : pick(poses, '')) })
const place = computed(() => ({
  bottom: `${props.y}px`, height: `${Number(props.h) * (person.value?.scale ?? 1)}px`,
  ...(props.x === undefined ? { right: '40px' } : { left: `${props.x}px`, transform: 'translateX(-50%)' }),
}))
</script>

<template>
  <div class="standee st-chrome" :class="{ mirror, grounded: shadow }" :style="place" aria-hidden="true"><img v-if="url" :src="url" alt=""></div>
</template>

<style>
.standee { position: absolute; z-index: 1; pointer-events: none; }
/* 테마가 그림에 주는 꾸밈을 지운다 */
.standee > img { position: relative; display: block; width: auto; height: 100% !important; max-width: none !important; margin: 0 !important; border: 0 !important; border-radius: 0 !important; box-shadow: none !important; background: none !important; }
.standee.mirror > img { transform: scaleX(-1); }
/* 클래스 이름을 shadow 로 두면 UnoCSS 의 같은 이름 유틸리티가 상자 둘레에 네모난 그림자를 그린다 */
.standee.grounded::before { content: ''; position: absolute; left: 12%; right: 12%; bottom: -7px; height: 16px; border-radius: 50%; background: color-mix(in srgb, var(--sea-ink, #14222b) 24%, transparent); }
</style>
