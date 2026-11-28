<template>
  <div ref="scene" class="site-atmosphere" aria-hidden="true">
    <svg class="ambient-grid" width="100%" height="100%"><defs><pattern id="ambient-grid" width="80" height="80" patternUnits="userSpaceOnUse"><path d="M80 0H0V80" fill="none" stroke="currentColor" stroke-width=".5" /></pattern></defs><rect width="100%" height="100%" fill="url(#ambient-grid)" /></svg>
    <div class="ambient-layer ambient-sage"><div class="ambient-disc"></div><div class="ambient-orbit"></div></div>
    <div class="ambient-layer ambient-clay"><div class="ambient-disc"></div><div class="ambient-orbit"></div></div>
    <div class="ambient-layer ambient-glass"><div class="ambient-sheet"></div><svg viewBox="0 0 480 640" class="ambient-leaf"><path d="M240 600C180 410 280 220 360 40M240 520C80 520 40 420 56 344c144 0 200 88 184 176ZM252 384c112 16 192-56 184-144-128-16-184 56-184 144ZM280 256C152 240 128 152 152 88c112 8 152 80 128 168Z" fill="none" stroke="currentColor" stroke-width="1.5" /></svg></div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useSiteMotion } from '@/composables/useSiteMotion'
const scene = ref(null)
useSiteMotion(scene)
</script>
