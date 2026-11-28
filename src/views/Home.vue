<template>
  <div ref="page" class="home-page">
    <section class="hero" data-parallax-group>
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <p v-reveal class="eyebrow"><span></span> 用心做好每一餐</p>
          <h1 v-reveal="60" class="heading-1">让每一餐，<br>焕发<span>好状态。</span></h1>
          <p v-reveal="120" class="hero-desc body-3">从企业园区到校园、医院，锦点以专业团餐服务，让每一份日常用餐拥有新鲜滋味与充沛能量。</p>
          <div v-reveal="180"><RouterLink class="button button-md" to="/contact">咨询团餐方案 <span>↗</span></RouterLink></div>
          <div v-reveal="240" class="hero-note"><span class="note-mark">锦</span><p class="caption-4">专注团体餐饮服务<br><strong class="body-4">以一餐好滋味，为每一天蓄力</strong></p></div>
        </div>
        <div class="hero-visual-track">
        <div v-reveal="120" v-interactive class="hero-visual meal-visual">
          <div class="meal-topline caption-4"><span class="meal-dot"></span> 锦点 · 日常餐桌 <span>GOOD FOOD, GOOD DAY</span></div>
          <div class="meal-art"><div class="meal-halo" data-parallax="0.22" data-parallax-max="96" aria-hidden="true"></div><div class="meal-art-motion" data-parallax="0.08" data-parallax-max="24"><img data-tilt-content src="/images/catering-table-illustration.webp" alt="暖色调团餐插画：绿色餐盘、米饭、时蔬与热汤" width="1536" height="1024" fetchpriority="high"></div></div>
          <div class="meal-bottomline"><p class="title-3">一餐好滋味，一天好状态。</p><span class="caption-4"> </span></div>
        </div>
        </div>
      </div>
      <div class="hero-bottom wrap"><span>美味日常 / EVERYDAY, REFRESHED</span><a class="explore-link" href="#culture">探索锦点文化 <span>↓</span></a></div>
    </section>

    <section class="intro section" data-parallax-group>
      <span class="intro-depth-mark" data-parallax="0.18" data-parallax-max="160" data-parallax-axis="x" aria-hidden="true">JINDIAN</span>
      <div class="wrap intro-grid">
        <div v-reveal class="intro-copy"><p class="eyebrow"><span></span> 关于锦点 / 美味，为日常添彩</p><ScrollTitle class="heading-2" :lines="[[{ text: '让美味融入日常，' }], [{ text: '让生活更有' }, { text: '活力。', accent: true }]]" /><p>一餐的意义，从滋味延伸到生活。在工作间隙、校园时光与忙碌现场，一份用心准备的餐食，为日常补充能量。</p><p>锦点专注团体餐饮，从用餐人数、服务时段到场地条件，细致理解每个项目，让餐品与服务更贴合真实需求。</p><RouterLink class="text-link" to="/management">了解一餐背后的专业协作 <span>↗</span></RouterLink><div class="scroll-story-progress" aria-hidden="true"><div class="scroll-story-meter"><span class="scroll-story-meter-fill"></span></div><div class="scroll-story-labels"><span v-for="(label, index) in ['美味时刻', '伙伴相聚', '体验反馈']" :key="label" :class="{ active: introScene === index }">{{ label }}</span></div></div></div>
        <div v-reveal="120" class="intro-visual"><div class="story-picture-track"><StoryPicture :scene-index="introScene" /></div></div>
      </div>
    </section>

    <CultureSection />

    <section class="services section">
      <div class="wrap">
        <div v-reveal class="section-head"><div><p class="eyebrow"><span></span> 服务场景</p><ScrollTitle class="heading-2" :lines="[[{ text: '多元用餐场景，' }], [{ text: '同样精彩的每一餐。' }]]" /></div><RouterLink class="text-link" to="/services">探索团餐服务 <span>↗</span></RouterLink></div>
        <div class="service-grid">
          <div v-for="(service, index) in services" :key="service.title" class="service-motion"><RouterLink v-interactive class="service-card" to="/services">
            <span class="card-number caption-4">0{{ index + 1 }} / {{ service.label }}</span><BrandIcon data-tilt-content :name="service.icon" class="service-pictogram" /><h3 class="heading-5">{{ service.title }}</h3><p class="body-3">{{ service.description }}</p><span class="service-arrow" aria-hidden="true">↗</span>
          </RouterLink></div>
        </div>
      </div>
    </section>

    <section class="statement culture-statement">
      <div class="wrap statement-layout">
        <div><p v-reveal class="eyebrow light"><span></span> 锦点 · 锦心 · 锦未来</p><h2 class="heading-2 declaration" data-scroll-declaration aria-label="以美味相聚，与伙伴同行。"><span v-for="(line, index) in declaration" :key="index" class="declaration-line" aria-hidden="true"><span v-for="word in line" :key="word" data-scroll-phrase>{{ word }}</span></span></h2><p v-reveal class="body-3">尊重每一份专业，汇聚每一份热爱，共同丰富日常餐桌。</p></div>
        <div class="brand-companion-motion"><div v-reveal="120" class="brand-companions"><div class="companions-image"><img src="/images/无背景吉祥物.jpg" alt="锦点品牌伙伴锦橙橙与锦小绿" loading="lazy" width="1365" height="2048"></div><p class="title-4">锦橙橙 &amp; 锦小绿</p><span class="caption-4">为美味注入灵感，为日常增添色彩</span></div></div>
      </div>
    </section>

    <ClientMarquee />
    <section class="cta home-cta"><div v-reveal class="wrap cta-inner"><div class="cta-scroll-copy"><p class="eyebrow light"><span></span> 开启团餐服务新体验</p><h2 class="heading-2">从您的需求出发，<br>共创美味新日常。</h2></div><RouterLink class="button button-light" to="/contact">咨询团餐方案 <span>↗</span></RouterLink></div></section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import BrandIcon from '@/components/BrandIcon.vue'
import CultureSection from '@/components/CultureSection.vue'
import StoryPicture from '@/components/StoryPicture.vue'
import ClientMarquee from '@/components/ClientMarquee.vue'
import ScrollTitle from '@/components/ScrollTitle.vue'
import { useForegroundScroll } from '@/composables/useForegroundScroll'
import '@/styles/foreground-scroll.css'
import { useHomeMotion } from '@/composables/useHomeMotion'
const page = ref(null)
const introScene = ref(null)
useForegroundScroll(page, index => { introScene.value = index })
useHomeMotion(page)
const declaration = [['以美味', '相聚，'], ['与伙伴', '同行。']]
const services = [
  { title: '企业团餐', label: 'CORPORATE', icon: 'building', description: '结合团队人数、班次与场地，为工作日用餐增添美味与活力。' },
  { title: '校园餐饮', label: 'EDUCATION', icon: 'school', description: '贴合师生作息与校园节奏，以细致备餐与现场配合支持日常用餐。' },
  { title: '医院配餐', label: 'HEALTHCARE', icon: 'hospital', description: '不同人群、不同时间的用餐需要，逐项沟通，结合项目安排配餐服务。' }
]
</script>
