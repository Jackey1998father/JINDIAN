<template>
  <section class="page-hero"><div v-reveal class="wrap"><p class="eyebrow"><span></span> 团餐服务 / 美味在场</p><h1>让每一种日常，<br>拥有适合的好滋味。</h1><p>理解企业、校园与医院的不同用餐节奏，从真实需求出发，让餐品与服务融入每一个现场。</p></div></section>
  <section class="section"><div class="wrap service-detail">
    <article v-for="(item, index) in services" :key="item.title" v-reveal="index * 60"><span>0{{ index + 1 }} / {{ item.label }}</span><div><h2>{{ item.title }}<br>{{ item.subtitle }}</h2><p>{{ item.description }}</p><ul class="service-needs"><li v-for="point in item.points" :key="point">{{ point }}</li></ul><RouterLink class="text-link" to="/contact">咨询场景方案 <span>↗</span></RouterLink></div></article>
  </div></section>
  <section class="story-section"><div class="wrap story-section-grid"><div v-reveal class="story-section-copy"><p class="eyebrow"><span></span> 一餐背后的专业协作</p><h2>从食材到餐桌，<br>让协作贯穿全程。</h2><p>以清晰分工衔接厨房出品、现场交接与体验反馈，呈现团餐服务背后的专业配合。</p><RouterLink class="text-link" to="/management">了解运营管理 <span>↗</span></RouterLink></div><div v-reveal="100"><StoryPicture kitchen /></div></div></section>
  <section class="cta"><div v-reveal class="wrap cta-inner"><h2>以您的需求为起点，<br>共创美味新日常。</h2><RouterLink class="button button-light" to="/contact">咨询团餐方案 <span>↗</span></RouterLink></div></section>
</template>
<script setup>
import StoryPicture from '@/components/StoryPicture.vue'
const services = [
  { label: '企业团餐', title: '为工作日蓄力，', subtitle: '以美味激发好状态。', description: '从固定午餐到多班次用餐，结合团队作息、人数与场地条件，沟通适合项目的供餐方式，让用餐安排更贴合工作节奏。', points: ['用餐人数与班次', '场地与开餐时段', '口味偏好与日常反馈'] },
  { label: '校园餐饮', title: '陪伴校园时光，', subtitle: '让美味与活力同行。', description: '围绕师生作息与分批就餐安排，细化备餐、开餐及现场协作，让日常餐饮服务融入充满活力的校园生活。', points: ['师生人数与作息', '分批就餐与现场安排', '餐品搭配与意见收集'] },
  { label: '医院配餐', title: '贴近多元需求，', subtitle: '细致服务每一餐。', description: '结合医院不同服务对象、用餐时段与点位需求，沟通配餐、交接及现场安排，以细致配合支持日常用餐。', points: ['服务对象与用餐需求', '供餐时段与接餐点位', '特殊需求提前沟通确认'] }
]
</script>
