<!-- 프런트매터: label = 왼쪽 위 이름표, caption = 아래 검은 자막 -->
<template>
  <div class="slidev-layout news">
    <div v-if="$frontmatter.label" class="news-label">{{ $frontmatter.label }}</div>
    <slot />
    <div v-if="$frontmatter.caption" class="news-cap">{{ $frontmatter.caption }}</div>
    <div class="news-no">{{ $page }} / {{ $nav.total }}</div>
  </div>
</template>
