<template>
  <section id="culture" class="culture section" aria-labelledby="culture-heading">
    <div class="wrap">
      <div v-reveal class="section-head culture-heading">
        <div>
          <p class="eyebrow"><span></span> 锦点 · 企业文化</p>
          <ScrollTitle id="culture-heading" class="heading-2" :lines="[[{ text: '让共同的热爱，' }], [{ text: '成为前行的' }, { text: '力量。', accent: true }]]" />
        </div>
        <p class="body-3 culture-intro">以用心、品质、伙伴、创新与责任，<br>共同定义锦点的服务态度。</p>
      </div>

      <div class="culture-map" aria-label="锦点五大价值观关系图">
        <div v-reveal class="culture-origin"><span class="origin-dot"></span><span class="title-4">共同的初心</span><strong class="title-2">用心做好每一餐</strong></div>
        <ol class="culture-nodes">
          <li v-for="(value, index) in values" :key="value.title" :class="{ selected: active === index }">
            <button v-interactive :id="`value-${index}`" type="button" :aria-pressed="active === index" aria-controls="culture-detail" @click="active = index">
              <span class="value-index caption-4">0{{ index + 1 }}</span>
              <BrandIcon data-tilt-content :name="value.icon" class="value-icon" />
              <strong class="heading-5">{{ value.title }}</strong>
              <span class="body-6">{{ value.short }}</span>
              <span class="node-dot" aria-hidden="true"></span>
            </button>
            <span v-if="index < values.length - 1" class="node-connector" aria-hidden="true">→</span>
          </li>
        </ol>
        <div id="culture-detail" v-reveal class="culture-detail" aria-live="polite">
          <div class="detail-label"><span class="caption-3">价值观 · 日常实践</span><span class="caption-4">0{{ active + 1 }} / 05</span></div>
          <Transition name="value-copy" mode="out-in">
            <div :key="active" class="detail-copy"><BrandIcon :name="values[active].icon" /><div><h3 class="heading-5">{{ values[active].headline }}</h3><p class="body-3">{{ values[active].description }}</p></div></div>
          </Transition>
        </div>
        <p class="culture-hint caption-4">选择价值观，了解锦点的日常实践。</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import BrandIcon from './BrandIcon.vue'
import ScrollTitle from './ScrollTitle.vue'
const active = ref(0)
const values = [
  { title: '用心', icon: 'heart', short: '感知需求，细致回应', headline: '用心，始于对每一种需求的理解。', description: '从口味偏好到份量、时段，关注每一项真实反馈。以细致沟通与持续跟进，让服务更贴近就餐者的期待。' },
  { title: '品质', icon: 'shield', short: '专注细节，认真执行', headline: '品质，体现在每一个服务细节。', description: '重视食材接收、备餐操作与交接信息，在日常核对与执行中积累品质，让认真贯穿从准备到用餐的每一步。' },
  { title: '伙伴', icon: 'people', short: '彼此支持，共同成长', headline: '伙伴，让不同专业汇聚同一份热爱。', description: '连接厨房、配送与现场的专业力量，分享信息、协同解决问题。以相互支持的团队关系，为每一餐提供可靠配合。' },
  { title: '创新', icon: 'bulb', short: '探索新意，持续焕新', headline: '创新，让日常餐桌拥有更多可能。', description: '从餐品搭配、交接流程到现场动线，在真实需求中寻找新思路。让有价值的建议进入实践，推动服务体验持续优化。' },
  { title: '责任', icon: 'leaf', short: '珍惜信任，主动担当', headline: '责任，让每一份信任得到认真回应。', description: '及时沟通问题，持续跟进处理，珍惜食材并尊重劳动。将对客户、伙伴与环境的责任，落实到日常行动。' }
]
</script>
