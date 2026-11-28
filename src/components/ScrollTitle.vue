<template>
  <component :is="as" class="scroll-title" data-scroll-text :aria-label="label">
    <span v-for="(line, index) in lines" :key="index" class="scroll-title-line" aria-hidden="true"><span v-for="(segment, segmentIndex) in line" :key="segmentIndex" class="scroll-title-segment" :class="{ 'scroll-title-accent': segment.accent }"><span v-for="(character, characterIndex) in [...segment.text]" :key="characterIndex" class="scroll-letter">{{ character }}</span></span></span>
  </component>
</template>
<script setup>
import { computed } from 'vue'
const props = defineProps({ as: { type: String, default: 'h2' }, lines: { type: Array, required: true } })
const label = computed(() => props.lines.map(line => line.map(segment => segment.text).join('')).join(''))
</script>
