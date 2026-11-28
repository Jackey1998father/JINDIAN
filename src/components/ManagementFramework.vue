<template>
  <section id="organization" ref="root" class="section mg-organization" :class="{ 'flow-running': canAnimate }" aria-labelledby="organization-title">
    <div class="wrap">
      <div v-reveal class="section-head"><div><p class="eyebrow"><span></span> GOVERNANCE / 职能协作架构</p><h2 id="organization-title" class="heading-2">以项目统筹为轴，<br>连接专业协作与<span class="clay-text">质量监督。</span></h2></div><p class="section-lead">八类职能，三条协作主线。<br>选择岗位，联动查看职责与关联流程。</p></div>
      <div class="mg-framework-map glass-panel">
        <div class="mg-map-caption"><span>职能协作架构示意</span><span>需求驱动 · 过程控制 · 体验反馈</span></div>
        <button type="button" class="mg-governance-root" :aria-pressed="activeFunctionId === 'operations'" aria-controls="mg-function-detail" @click="$emit('select-function', 'operations')"><BrandIcon name="building" /><span><small>项目治理与资源统筹</small><strong>项目运营统筹</strong><em>计划 / 分工 / 履约 / 复盘</em></span><span aria-hidden="true">↗</span></button>
        <div class="mg-branch-lines" aria-hidden="true"><svg viewBox="0 0 900 64" preserveAspectRatio="none"><path d="M450 0V20H150V64M450 0V64M450 20H750V64" class="mg-route-base"/><path d="M450 0V20H150V64M450 0V64M450 20H750V64" class="flow-stream"/></svg></div>
        <div class="mg-framework-lanes"><div v-for="lane in functionLanes" :key="lane.label" class="mg-function-lane" :class="{ 'mg-lane-quality': lane.ids.includes('quality') }"><p class="mg-lane-label">{{ lane.label }}</p><h3>{{ lane.title }}</h3><div class="mg-lane-buttons"><button v-for="id in lane.ids" :key="id" type="button" :aria-pressed="activeFunctionId === id" aria-controls="mg-function-detail" :class="{ 'mg-stage-owner': stage.owners.includes(id) }" @click="$emit('select-function', id)"><BrandIcon :name="findFunction(id).icon"/><span><strong>{{ findFunction(id).title }}</strong><small>{{ findFunction(id).short }}</small></span><span aria-hidden="true">↗</span></button></div><p class="mg-lane-note">{{ lane.note }}</p><div v-if="lane.ids.includes('quality')" class="mg-quality-tags"><span>食材验收</span><span>过程检查</span><span>出品放行</span><span>异常复核</span></div></div></div>
        <div class="mg-linked-status"><span class="mg-status-dot" aria-hidden="true"></span>当前流程：<strong>{{ stage.title }}</strong><span>参与职能已标记</span></div>
      </div>
      <div id="mg-function-detail" class="mg-function-detail glass-panel" aria-live="polite"><div :key="role.id" class="mg-detail-content"><div class="mg-function-detail-main"><div><p class="eyebrow"><span></span>{{ role.label }}</p><h3>{{ role.headline }}</h3><p>{{ role.description }}</p></div><div><h4>职责范围</h4><ul class="mg-bullet-list"><li v-for="duty in role.duties" :key="duty">{{ duty }}</li></ul></div></div><div class="mg-function-evidence"><div><h4>关键交付</h4><div class="mg-tags"><span v-for="item in role.outputs" :key="item">{{ item }}</span></div></div><div><h4>管理关注</h4><div class="mg-tags"><span v-for="item in role.metrics" :key="item">{{ item }}</span></div></div><div><h4>协同岗位</h4><div class="mg-tags"><span v-for="id in role.partners" :key="id">{{ functionTitle(id) }}</span></div></div></div><div class="mg-related-stages"><span>关联流程</span><button v-for="item in associatedStages" :key="item.id" type="button" @click="$emit('view-stage', item.id)">{{ item.title }} <span aria-hidden="true">↗</span></button></div></div></div>
      <p class="mg-framework-note">本图展示服务职能及协作关系，非正式人事汇报层级；岗位配置与执行要求结合具体项目确认。</p>
    </div>
  </section>
</template>
<script setup>
import { computed, ref } from 'vue'
import BrandIcon from './BrandIcon.vue'
import { managementFunctions, functionLanes, serviceStages, functionTitle } from '@/data/managementFramework'
import { useFlowMotion } from '@/composables/useFlowMotion'
const props = defineProps({ activeFunctionId: { type: String, required: true }, activeStageId: { type: String, required: true } })
defineEmits(['select-function', 'view-stage'])
const root = ref(null)
const { canAnimate } = useFlowMotion(root)
const findFunction = id => managementFunctions.find(item => item.id === id)
const role = computed(() => findFunction(props.activeFunctionId))
const stage = computed(() => serviceStages.find(item => item.id === props.activeStageId))
const associatedStages = computed(() => serviceStages.filter(item => item.owners.includes(props.activeFunctionId)))
</script>
