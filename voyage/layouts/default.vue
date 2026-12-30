<script setup lang="ts">
// 본문. 쪽 프런트매터에 scene 이나 paper 를 적으면 지도 쪽이 되고, 없으면 다른 테마와 같은 본문이다(바탕의 해도는 slide-bottom.vue).
//   scene: 덱이 setup/main.ts 로 넘긴 장면 이름. 그림 위의 글은 본문에 MapLabel 로 놓는다
//   paper: true 면 항로선이 없는 종이 쪽. 크기가 같은 투명 그림 조각을 <img v-click> 으로 겹쳐 하나씩 띄운다
//   pose · who · poseX · poseY · poseH: 서 있는 캐릭터(_core/components/Standee.vue 머리 주석). 캐릭터가 서면 그림판이 0.86배로 줄어 자리를 낸다
// 그 밖의 프런트매터: _core/layouts/jussam-default.vue 머리 주석
import { useSlideContext } from '@slidev/client'
import { useThemeDeck } from '../../_core/look'
import Default from '../../_core/layouts/jussam-default.vue'
import PageChrome from '../../_core/components/parts/PageChrome.vue'
import SeaMap from '../../_core/components/SeaMap.vue'
import StepHead from '../../_core/components/StepHead.vue'
import Cast from '../art/Cast.vue'
defineOptions({ inheritAttrs: false })
const { $frontmatter: fm } = useSlideContext()
useThemeDeck()
</script>

<template>
  <div v-if="fm.scene || fm.paper" class="slidev-layout sheet" :class="[$attrs.class, { paper: !fm.scene }]">
    <PageChrome />
    <SeaMap v-if="fm.scene" full :scene="fm.scene" />
    <StepHead />
    <slot />
    <Cast />
  </div>
  <Default v-else v-bind="$attrs"><slot /></Default>
</template>
