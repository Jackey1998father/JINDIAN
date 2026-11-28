<template>
  <div class="careers-page">
    <section class="careers-hero">
      <div class="wrap careers-hero-grid">
        <div class="careers-hero-copy">
          <p v-reveal class="eyebrow"><span></span> LIFE AT JINDIAN · 加入锦点</p>
          <h1 v-reveal="60" class="heading-1">与热爱同行，<br>让未来<span>有滋有味。</span></h1>
          <p v-reveal="120" class="body-3">从厨房出品到项目运营，从客户沟通到职能支持，<br>让专业找到舞台，让热爱融入事业。</p>
          <div v-reveal="180" class="career-hero-actions"><a class="button" href="#opportunities">探索职业机会 <span>↓</span></a><span class="caption-4">期待你的经验与灵感，在锦点继续生长。</span></div>
        </div>
        <div v-reveal="120" class="career-visual-wrap">
          <RecruitmentPoster />
          <div class="career-visual-note caption-4">锦点职业主题插画 · 以专业汇聚团队</div>
        </div>
      </div>
      <div class="wrap career-page-index caption-4"><span>锦点餐饮 / 职业与成长</span><span>以专业彼此支持，以热爱共同成长。</span></div>
    </section>

    <section class="section careers-belief">
      <div class="wrap">
        <div v-reveal class="section-head"><div><p class="eyebrow"><span></span> 我们看重的</p><h2 class="heading-2">保持热爱，主动探索，<br>与团队<span class="clay-text">共同成长。</span></h2></div><p class="section-lead">汇聚不同专业与经验，<br>一起丰富团餐服务的更多可能。</p></div>
        <div class="career-values">
          <article v-for="(value, index) in beliefs" :key="value.title" v-reveal="index * 60" v-interactive class="glass-panel career-value"><div data-tilt-content><div class="career-value-top"><BrandIcon :name="value.icon" /><span class="caption-4">0{{ index + 1 }}</span></div><h3 class="heading-5">{{ value.title }}</h3><p class="body-3">{{ value.description }}</p></div></article>
        </div>
      </div>
    </section>

    <section id="opportunities" class="section opportunities" aria-labelledby="opportunities-title">
      <div class="wrap">
        <div v-reveal class="section-head"><div><p class="eyebrow"><span></span> FIND YOUR PLACE</p><h2 id="opportunities-title" class="heading-2">让你的专业，<span class="clay-text">找到方向。</span></h2></div><p class="section-lead">从一线出品到运营支持，<br>探索与你的能力和兴趣相契合的方向。</p></div>
        <div class="opportunities-grid">
          <aside class="career-filter glass-panel" aria-label="筛选岗位">
            <label for="career-search" class="title-4">搜索岗位</label>
            <div class="career-search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="10" cy="10" r="6" /><path d="m15 15 5 5" /></svg><input id="career-search" v-model="query" type="search" placeholder="职位或关键词" autocomplete="off"></div>
            <p class="caption-3 filter-label">按职业方向查看</p>
            <div class="career-filter-options" role="group" aria-label="职业方向"><button v-for="category in careerCategories" :key="category" type="button" :aria-pressed="activeCategory === category" @click="activeCategory = category"><span>{{ category }}</span><span aria-hidden="true">↗</span></button></div>
            <p class="caption-4 filter-note">工作地点：上海<br>具体项目与安排请邮件沟通。</p>
          </aside>
          <div class="career-results">
            <p class="career-result-count caption-4" role="status">{{ activeCategory }} <span>·</span> {{ filtered.length }} 个岗位方向</p>
            <div v-if="filtered.length" class="career-role-list">
              <details v-for="job in filtered" :key="job.id" v-interactive class="role-card glass-panel" :open="expanded === job.id">
                <summary @click.prevent="expanded = expanded === job.id ? null : job.id">
                  <div class="role-heading"><span class="role-code caption-4">{{ job.code }}</span><h3 class="heading-5">{{ job.title }}</h3><div class="role-meta caption-4"><span>{{ job.location }}</span><span>{{ job.type }}</span><span>{{ job.category }}</span></div></div><span class="role-toggle" aria-hidden="true"><span></span><span></span></span>
                </summary>
                <div class="role-detail">
                  <p class="role-brief title-3">{{ job.brief }}</p>
                  <div class="role-description-grid"><div><h4 class="title-4">你将参与</h4><ul><li v-for="item in job.responsibilities" :key="item" class="body-6">{{ item }}</li></ul></div><div><h4 class="title-4">我们期待</h4><ul><li v-for="item in job.requirements" :key="item" class="body-6">{{ item }}</li></ul></div></div>
                  <div class="role-detail-footer"><div class="role-keywords"><span v-for="keyword in job.keywords" :key="keyword" class="caption-4">{{ keyword }}</span></div><a class="button" :href="applicationLink(job.title)">邮件咨询此岗位 <span>↗</span></a></div>
                </div>
              </details>
            </div>
            <div v-else class="career-empty glass-panel"><BrandIcon name="leaf" /><h3 class="heading-5">探索更多职业方向</h3><p class="body-3">没有找到对应的岗位方向。你也可以直接发邮件介绍自己。</p><button class="button" type="button" @click="query = ''; activeCategory = '全部方向'">重置筛选 <span>↗</span></button></div>
            <p class="career-job-note caption-4">具体在招状态、工作地点、薪资待遇与任职安排，以招聘沟通为准。</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section career-process">
      <div class="wrap"><div v-reveal class="section-head"><div><p class="eyebrow"><span></span> START A CONVERSATION</p><h2 class="heading-2">下一步，<br>先让我们认识你。</h2></div><a class="text-link" :href="applicationLink()">发送自荐邮件 <span>↗</span></a></div><ol class="career-process-grid"><li v-for="(step, index) in steps" :key="step.title" v-reveal="index * 80"><span class="process-step-number heading-3">0{{ index + 1 }}</span><h3 class="heading-5">{{ step.title }}</h3><p class="body-3">{{ step.description }}</p><span v-if="index < steps.length - 1" class="career-step-arrow" aria-hidden="true">→</span></li></ol></div>
    </section>

    <section class="section career-faq"><div class="wrap career-faq-grid"><div v-reveal><p class="eyebrow"><span></span> 你可能想了解</p><h2 class="heading-2">了解更多，<br>让下一步更清晰。</h2></div><div><details v-for="item in faqs" :key="item.question" class="career-faq-item"><summary class="title-3">{{ item.question }}<span aria-hidden="true">＋</span></summary><p class="body-3">{{ item.answer }}</p></details></div></div></section>

    <section class="cta career-cta"><div v-reveal class="wrap cta-inner"><div><p class="eyebrow light"><span></span> 期待与你相遇</p><h2 class="heading-2">带着热爱出发，<br>在锦点开启新一程。</h2></div><div><a class="button button-light" :href="applicationLink()">向锦点介绍自己 <span>↗</span></a><p class="caption-4 career-email">sunkai@jindianfood.cn</p></div></div></section>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import BrandIcon from '@/components/BrandIcon.vue'
import RecruitmentPoster from '@/components/RecruitmentPoster.vue'
import { careerCategories, filterCareers, applicationLink } from '@/data/careers'
const query = ref('')
const activeCategory = ref('全部方向')
const expanded = ref('operations')
const filtered = computed(() => filterCareers(activeCategory.value, query.value))
const beliefs = [
  { icon: 'heart', title: '专注细节，积累专业', description: '从交接核对到需求沟通，重视每一次执行，在日常实践中不断积累专业能力。' },
  { icon: 'people', title: '彼此支持，协作共进', description: '让厨房、现场与职能团队充分交流，以各自的专业支持共同目标。' },
  { icon: 'bulb', title: '持续学习，探索新意', description: '保持好奇，分享经验，在实际项目中探索方法，让新想法拥有实践的机会。' }
]
const steps = [
  { title: '介绍自己', description: '邮件注明意向岗位、相关经历和可到岗时间，并附上简历。' },
  { title: '交流期待', description: '交流相关经历、职业期待与岗位内容，充分了解双方的需求与实际安排。' },
  { title: '确认下一步', description: '结合沟通结果推进后续面试，并确认工作地点与到岗安排。' }
]
const faqs = [
  { question: '没有团餐经验，也可以联系吗？', answer: '可以先了解岗位职责与要求。请在邮件中介绍你的相关经历、能力与兴趣，让我们更好地了解你。' },
  { question: '工作地点和工作安排如何确认？', answer: '岗位方向以上海为主，具体工作地点、项目安排及工作时间请在招聘沟通中确认。' },
  { question: '应聘邮件需要准备哪些内容？', answer: '建议使用“意向岗位＋姓名”作为邮件主题，正文说明联系方式、相关经历和可到岗时间，并附上简历。实习申请可一并说明可实习周期。' },
  { question: '暂时没有找到合适的方向怎么办？', answer: '欢迎发送自荐邮件，介绍你的专业背景和希望从事的工作。具体机会及后续安排请通过邮件沟通。' }
]
</script>
