<template>
  <figure v-interactive class="story-picture">
    <div class="story-picture-art">
      <img data-tilt-content :src="kitchen ? '/images/kitchen-team.webp' : '/images/lunch-break.webp'" :alt="kitchen ? '手绘团餐场景：两位厨师一起准备蔬菜和分格餐盘' : '手绘午餐场景：同事围坐长桌，厨师递来刚准备好的餐盘'" width="1536" height="1024" loading="lazy" decoding="async">
      <span class="story-sticker" aria-hidden="true">{{ kitchen ? '专业协作' : '美味相聚' }}</span>
    </div>
    <figcaption>
      <div class="story-picture-tabs" role="group" :aria-label="kitchen ? '探索备餐协作' : '探索用餐体验'">
        <button v-for="(item, index) in stories" :key="item.label" type="button" :aria-pressed="active === index" @click="active = index"><span aria-hidden="true">{{ item.mark }}</span>{{ item.label }}</button>
      </div>
      <div class="story-picture-copy" aria-live="polite"><strong>{{ stories[active].title }}</strong><p>{{ stories[active].text }}</p></div>
      <span class="story-art-credit">  </span>
    </figcaption>
  </figure>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
const props = defineProps({ kitchen: Boolean, sceneIndex: { type: Number, default: null } })
const active = ref(0)
watch(() => props.sceneIndex, index => { if (Number.isInteger(index) && index >= 0 && index < 3) active.value = index })
const stories = computed(() => props.kitchen ? [
  { label: '食材准备', mark: '①', title: '新鲜滋味，从细致准备开始。', text: '围绕餐品安排，核对品种、用量与到货信息，为厨房出品做好准备。' },
  { label: '厨房协作', mark: '②', title: '专业协作，让出品更有序。', text: '衔接切配、制作与分装，让厨房节奏与用餐安排相互配合。' },
  { label: '现场衔接', mark: '③', title: '从厨房到现场，延续每一份认真。', text: '确认服务点位、供餐份数与开餐时间，让交接信息清晰传递。' }
] : [
  { label: '美味时刻', mark: '①', title: '为忙碌日常，注入新鲜能量。', text: '让一餐美味成为日常的轻盈间歇，以充沛状态迎接下一程。' },
  { label: '伙伴相聚', mark: '②', title: '以美味相聚，让交流自然发生。', text: '共享餐桌上的轻松时光，让日常交流拥有更多连接。' },
  { label: '体验反馈', mark: '③', title: '每一份反馈，都为体验加分。', text: '关注口味偏好与用餐建议，让下一餐拥有新的改进方向。' }
])
</script>
