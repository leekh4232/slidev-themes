<!-- 표지 · 간지의 고양이. 1280×720 쪽 전체를 덮는 그림 한 장이고 바닥은 y=648. 주황 고양이의 꼬리가 책갈피(표지)와 제목 밑줄(간지)이 된다.
  pose: sleep(책 더미 위에서 잠, 표지) · stretch(기지개) · hide(책 뒤에서 귀와 꼬리만 나옴)
  머리는 (0,0) 을 가운데로 한 그림 하나를 자세마다 옮겨 쓴다. 같은 색이 겹치는 자리에만 윤곽선(.seam)을 넣어 머리와 몸을 가른다.
  인용 쪽 · 마무리 쪽의 고양이는 CSS 배경이라 peek.svg · sit.svg 에 따로 있다. 머리 윤곽을 바꾸면 세 파일을 함께 고친다 -->
<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ pose: 'sleep' | 'stretch' | 'hide' }>()

const HEAD = 'M0 -68C16 -68 28 -67 38 -72C48 -77 58 -92 68 -102C75 -109 86 -107 88 -96C91 -78 93 -64 97 -48C104 -30 112 -12 112 10C112 54 64 78 0 78C-64 78 -112 54 -112 10C-112 -12 -104 -30 -97 -48C-93 -64 -91 -78 -88 -96C-86 -107 -75 -109 -68 -102C-58 -92 -48 -77 -38 -72C-28 -67 -16 -68 0 -68Z'
const AT = { sleep: [800, 370], stretch: [1070, 552], hide: [938, 470] }
// body: 머리와 겹치는 몸(윤곽선을 이 안에만 그린다) · backs: 등의 줄무늬
const BODY = {
  sleep: 'M800 443C812 340 880 268 985 268C1090 268 1150 336 1150 412C1150 433 1139 443 1118 443Z',
  stretch: 'M770 648C760 648 756 640 757 630C758 590 738 560 738 498C738 432 786 392 846 396C930 402 965 505 1060 530L1060 648L1000 648C940 640 905 600 872 578C862 600 866 625 870 634C872 643 866 648 858 648Z',
  hide: '',
}
const BACKS = {
  sleep: 'M948 256L954 306M996 254L998 308M1044 260L1038 310',
  stretch: 'M872 390L863 436M907 408L880 446M937 432L905 463',
  hide: '',
}
// 제목 밑줄이 되는 꼬리. 왼쪽 끝이 위로 말린다(본문 제목 밑의 tail.svg 와 같은 모양). 자리를 옮기면 bookcat.css 의 .section-title 도 고친다
const UNDERLINE = '640 462H106C84 462 74 450 74 434'
const transform = computed(() => `translate(${AT[props.pose].join(' ')}) scale(.95)`)
const clip = computed(() => `url(#bc-${props.pose})`)
</script>

<template>
  <svg class="bc-art" viewBox="0 0 1280 720" aria-hidden="true">
    <defs>
      <clipPath :id="`bc-${pose}`">
        <path :d="BODY[pose]" />
        <rect v-if="pose === 'sleep'" x="678" y="413" width="140" height="30" rx="15" />
        <rect v-if="pose === 'stretch'" x="1000" y="612" width="210" height="36" rx="18" />
      </clipPath>
    </defs>
    <rect class="floor" y="648" width="1280" height="72" />

    <template v-if="pose === 'sleep'">
      <g>
        <rect class="navy" x="675" y="576" width="506" height="72" rx="13" />
        <path class="paper" d="M1100 586h73v52h-73z" /><path class="leaf" d="M1100 603h73M1100 621h73" />
        <rect class="mint" x="720" y="507" width="440" height="69" rx="13" />
        <path class="paper" d="M728 517h66v49h-66z" /><path class="leaf" d="M728 533h66M728 550h66" />
        <rect class="white" x="694" y="443" width="460" height="64" rx="13" />
        <path class="peach" d="M748 443h34v64h-34z" />
      </g>
      <path class="tail" stroke-width="30" d="M1100 424C1176 418 1216 446 1206 500C1198 544 1160 566 1168 604C1174 632 1202 640 1222 624" />
    </template>
    <path v-else-if="pose === 'stretch'" class="tail" stroke-width="24" :d="`M790 452C742 408 716 462 ${UNDERLINE}`" />
    <path v-else class="tail" stroke-width="24" :d="`M880 520C770 520 748 462 ${UNDERLINE}`" />

    <path v-if="pose === 'stretch'" class="far" d="M850 556H892C890 590 896 618 902 634Q905 648 890 648H852ZM1080 594H1210A17 17 0 0 1 1210 628H1080Z" />
    <rect v-if="pose === 'sleep'" class="fur" x="678" y="413" width="140" height="30" rx="15" />
    <path class="fur" :d="BODY[pose]" />
    <g :clip-path="clip">
      <path class="stripe" stroke-width="15" :d="BACKS[pose]" />
      <path v-if="pose === 'sleep'" class="seam" d="M1046 443C1002 414 1012 346 1078 340" />
    </g>
    <template v-if="pose === 'stretch'">
      <rect class="fur" x="1000" y="612" width="210" height="36" rx="18" />
      <path class="seam" d="M1190 634v13M1176 634v13" />
    </template>

    <g :clip-path="clip"><path class="seam head-seam" :d="HEAD" :transform="transform" /></g>
    <g :transform="transform">
      <path class="fur" :d="HEAD" />
      <path class="peach" d="M57 -74C63 -82 69 -90 73 -95C77 -91 79 -74 81 -56C74 -64 66 -70 57 -74ZM-57 -74C-63 -82 -69 -90 -73 -95C-77 -91 -79 -74 -81 -56C-74 -64 -66 -70 -57 -74Z" />
      <path class="stripe" stroke-width="9" d="M0 -52V-28M-21 -50L-18 -34M21 -50L18 -34" />
      <template v-if="pose !== 'hide'">
        <path class="ink" stroke-width="5.5" :d="pose === 'sleep' ? 'M-52 6q13 12 26 0M26 6q13 12 26 0' : 'M-52 14q13 -15 26 0M26 14q13 -15 26 0'" />
        <path class="ink" stroke-width="4.5" d="M0 30q-2 10 -13 8M0 30q2 10 13 8" />
        <path class="nose" d="M-6 21H6Q9 21 7 24L2 30Q0 32 -2 30L-7 24Q-9 21 -6 21Z" />
        <ellipse class="peach" cx="-66" cy="30" rx="13" ry="8" /><ellipse class="peach" cx="66" cy="30" rx="13" ry="8" />
      </template>
    </g>

    <g v-if="pose === 'hide'">
      <rect class="navy" x="830" y="398" width="72" height="250" rx="10" /><path class="mint" d="M830 430h72v16h-72zM830 600h72v16h-72z" />
      <rect class="white" x="902" y="458" width="56" height="190" rx="10" /><path class="fur" d="M902 490h56v12h-56z" />
      <rect class="mint" x="958" y="398" width="84" height="250" rx="10" /><path class="white" d="M976 436h48v64h-48z" />
      <rect class="peach" x="1042" y="426" width="60" height="222" rx="10" /><path class="navy" d="M1042 604h60v12h-60z" />
      <g transform="rotate(-9 1138 648)"><rect class="white" x="1138" y="410" width="62" height="238" rx="10" /><path class="mint" d="M1138 442h62v40h-62z" /></g>
    </g>
  </svg>
</template>

<style scoped>
.bc-art { position: absolute; inset: 0; width: 100%; height: 100%; }
.floor { fill: var(--bc-floor); }
.fur { fill: var(--tail); }
.far { fill: var(--bc-stripe); }
.peach { fill: var(--bc-peach); }
.nose { fill: var(--bc-ink); }
.navy { fill: var(--bc-navy); }
.mint { fill: var(--bc-mint); }
.white, .paper { fill: var(--bc-paper); }
.tail, .stripe, .seam, .ink, .leaf { fill: none; stroke-linecap: round; }
.tail { stroke: var(--tail); }
.stripe { stroke: var(--bc-stripe); }
.seam { stroke: var(--bc-stripe); stroke-width: 5; }
.head-seam { stroke-width: 11; }
.ink { stroke: var(--bc-ink); }
.leaf { stroke: var(--bc-leaf); stroke-width: 2; }
</style>
