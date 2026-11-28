<template>
  <div ref="page" class="management-page management-framework-page">
    <section class="management-hero">
      <div class="wrap management-hero-grid">
        <div><p v-reveal class="eyebrow"><span></span> OPERATIONAL EXCELLENCE / 运营管理</p><h1 v-reveal="60" class="heading-1">让服务有章可循，<br>让品质<span>贯穿全程。</span></h1><p v-reveal="120" class="body-3 management-hero-description">以项目统筹连接专业分工，以品控关口衔接服务执行。<br>从需求评估、供应与制作，到用户意见、整改与回访，完整呈现一餐背后的管理路径。</p><div v-reveal="180" class="management-hero-action"><a class="button" href="#service-cycle">探索服务流程 <span>↓</span></a><RouterLink class="text-link" to="/contact">咨询项目方案 <span>↗</span></RouterLink></div></div>
        <div v-reveal="120" class="mg-hero-model glass-panel"><p class="mg-map-caption"><span>运营管理框架示意</span><span>JINDIAN / OPERATIONS</span></p><div class="mg-hero-chain"><div><BrandIcon name="building"/><strong>计划与供应</strong><small>需求评估 · 方案与准入</small></div><span aria-hidden="true">→</span><div><BrandIcon name="shield"/><strong>制作与品控</strong><small>过程控制 · 出品复核</small></div><span aria-hidden="true">→</span><div><BrandIcon name="people"/><strong>交付与反馈</strong><small>现场服务 · 意见回访</small></div></div><div class="mg-hero-counts"><p><strong>08</strong><span>协作职能</span></p><p><strong>10</strong><span>流程阶段</span></p><p><strong>04</strong><span>品控关口</span></p></div><p class="mg-hero-loop"><span aria-hidden="true">↻</span> 用户意见进入改进，整改验证回到执行。</p></div>
      </div>
      <nav class="wrap management-section-nav" aria-label="运营管理页内导航"><a v-for="(item, index) in navigation" :key="item.id" :href="`#${item.id}`"><span class="caption-4">0{{ index + 1 }}</span>{{ item.title }}<span aria-hidden="true">↘</span></a></nav>
    </section>

    <ManagementFramework :active-function-id="activeFunctionId" :active-stage-id="activeStageId" @select-function="selectFunction" @view-stage="viewStage" />
    <ServiceJourney :active-stage-id="activeStageId" :active-function-id="activeFunctionId" @select-stage="selectStage" />
    <QualityControl :active-stage-id="activeStageId" @select-stage="selectQualityStage" @view-stage="viewQualityStage" />
    <CustomerVoice @focus-stage="focusVoiceStage" />
    <OperationsDashboard />

    <section class="section mg-project-questions"><div class="wrap mg-questions-grid"><div v-reveal><p class="eyebrow"><span></span> PROJECT ALIGNMENT / 项目沟通</p><h2 class="heading-2">将流程落到现场，<br>从明确需求开始。</h2><RouterLink class="text-link" to="/contact">沟通项目需求 <span>↗</span></RouterLink></div><div><details v-for="item in questions" :key="item.question" class="management-question"><summary class="title-3">{{ item.question }}<span aria-hidden="true">＋</span></summary><p class="body-3">{{ item.answer }}</p></details></div></div></section>
    <section class="cta"><div v-reveal class="wrap cta-inner"><div><p class="eyebrow light"><span></span> 从项目需求到服务方案</p><h2 class="heading-2">以专业协作，<br>共建品质餐饮服务。</h2></div><RouterLink class="button button-light" to="/contact">咨询团餐方案 <span>↗</span></RouterLink></div></section>
  </div>
</template>
<script setup>
import { ref } from 'vue'
import BrandIcon from '@/components/BrandIcon.vue'
import ManagementFramework from '@/components/ManagementFramework.vue'
import ServiceJourney from '@/components/ServiceJourney.vue'
import QualityControl from '@/components/QualityControl.vue'
import CustomerVoice from '@/components/CustomerVoice.vue'
import OperationsDashboard from '@/components/OperationsDashboard.vue'
import { managementFunctions, serviceStages } from '@/data/managementFramework'
import '@/styles/management.css'
import '@/styles/management-framework.css'
const page = ref(null)
const activeFunctionId = ref('customer')
const activeStageId = ref('understand')
const navigation = [{ id: 'organization', title: '职能架构' }, { id: 'service-cycle', title: '服务流程' }, { id: 'quality-system', title: '食安品控' }, { id: 'customer-voice', title: '用户意见' }, { id: 'operations-overview', title: '运营概览' }]
function selectFunction(id) {
  const role = managementFunctions.find(item => item.id === id)
  if (!role) return
  activeFunctionId.value = role.id
  activeStageId.value = role.defaultStage
}
function selectStage(id) {
  const stage = serviceStages.find(item => item.id === id)
  if (!stage) return
  activeStageId.value = id
  activeFunctionId.value = stage.lead
}
function selectQualityStage(id) { selectStage(id); activeFunctionId.value = 'quality' }
function focusVoiceStage(id) { selectStage(id); activeFunctionId.value = id === 'release' ? 'quality' : 'experience' }
function scrollToJourney() {
  document.getElementById('service-cycle')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
}
function viewStage(id) { selectStage(id); scrollToJourney() }
function viewQualityStage(id) { selectQualityStage(id); scrollToJourney() }
const questions = [
  { question: '合作前如何确定服务标准与职责？', answer: '先确认人群、人数、餐次、点位、场地与服务范围，再沟通餐品方案、岗位接口、检查事项及记录要求。具体执行内容以项目方案和双方确认的安排为依据。' },
  { question: '品控如何贯穿不同服务环节？', answer: '以食材准入与验收、制作过程、出品复核、交付现场为主要关口，明确检查事项及记录，并在发现异常时联动控制、核查、处置和复核。具体标准按适用要求及项目条件明确。' },
  { question: '如何收集和跟进用户意见？', answer: '可通过现场沟通、项目联系人与满意度调查等方式采集意见，记录问题来源、餐次点位和诉求，再进行分类、责任分派、整改验证及回访。具体入口与采集工具结合项目配置。' },
  { question: '一般建议与食品安全线索如何区分处理？', answer: '口味偏好、服务动线等建议进入常规评估与优化；涉及餐品状态、包装异常等质量风险线索，应优先通知品控及项目负责人，控制相关流转并开展核查，不等待例行意见汇总。' },
  { question: '页面中的架构和数据是否代表实际人员与系统？', answer: '架构与流程用于展示职能协作和管理路径，不代表固定人事汇报层级。运营概览数值为明确标注的演示数据；实际岗位配置、记录工具与执行方案将在项目沟通中确认。' }
]
</script>
