<template>
  <section id="service-cycle" ref="root" class="section mg-journey" :class="{ 'flow-running': canAnimate }" aria-labelledby="cycle-title">
    <div class="wrap">
      <div v-reveal class="section-head"><div><p class="eyebrow"><span></span> SERVICE CHAIN / 十阶段服务流程</p><h2 id="cycle-title" class="heading-2">从需求到交付，<br>从用户意见到<span class="clay-text">持续改进。</span></h2></div><p class="section-lead">将品控嵌入服务路径，<br>让责任、控制点与交付记录相互关联。</p></div>
      <div class="mg-journey-panel glass-panel"><div class="mg-journey-toolbar"><p><strong>当前职能：{{ functionTitle(activeFunctionId) }}</strong><span>关联环节以描边标记，点击节点可查看详情</span></p><div class="mg-flow-legend"><span><i class="mg-legend-quality"></i>品控关口</span><span><i class="mg-legend-voice"></i>用户反馈</span></div></div>
        <div class="mg-journey-canvas"><svg class="mg-journey-routes" viewBox="0 0 1000 412" preserveAspectRatio="none" aria-hidden="true"><path v-for="(path, pathIndex) in paths" :key="`base-${pathIndex}`" :d="path" class="mg-route-base"/><path v-for="(path, pathIndex) in paths" :key="`stream-${pathIndex}`" :d="path" class="flow-stream mg-route-secondary"/><path :d="paths[index]" class="flow-stream mg-route-current"/></svg><ol class="mg-journey-nodes"><li v-for="(item, i) in serviceStages" :key="item.id" :style="{ '--journey-column': i < 5 ? i + 1 : 10 - i, '--journey-row': i < 5 ? 1 : 2 }"><button type="button" :aria-pressed="item.id === activeStageId" aria-controls="mg-stage-detail" :class="{ 'mg-node-related': item.owners.includes(activeFunctionId), 'mg-node-quality': item.quality, 'mg-node-voice': item.id === 'feedback' }" @click="$emit('select-stage', item.id)"><span class="mg-node-top"><small>{{ String(i + 1).padStart(2, '0') }}</small><em>{{ item.tag }}</em></span><BrandIcon :name="item.icon"/><strong>{{ item.title }}</strong><span class="mg-node-owner">{{ functionTitle(item.lead) }}</span></button></li></ol></div>
        <p class="mg-loop-label"><span aria-hidden="true">↻</span> 以整改与回访更新需求、计划及执行方法，形成下一轮服务的改进依据。</p>
      </div>
      <div id="mg-stage-detail" class="mg-stage-detail glass-panel" aria-live="polite"><div :key="stage.id" class="mg-detail-content"><div class="mg-stage-detail-heading"><div><p class="eyebrow"><span></span>STAGE {{ String(index + 1).padStart(2, '0') }} / {{ stage.title }}</p><h3>{{ stage.headline }}</h3><p>{{ stage.description }}</p></div><div class="mg-stage-lead"><small>牵头职能</small><strong>{{ functionTitle(stage.lead) }}</strong><span>参与：{{ stage.owners.filter(id => id !== stage.lead).map(functionTitle).join(' / ') }}</span></div></div><div class="mg-stage-columns"><div><h4>前置输入</h4><ul class="mg-bullet-list"><li v-for="item in stage.inputs" :key="item">{{ item }}</li></ul></div><div><h4>执行事项</h4><ul class="mg-bullet-list"><li v-for="item in stage.actions" :key="item">{{ item }}</li></ul></div><div><h4>交付与记录</h4><ul class="mg-bullet-list"><li v-for="item in stage.outputs" :key="item">{{ item }}</li></ul></div></div><div class="mg-control-callout"><BrandIcon name="shield"/><div><strong>关键控制点</strong><p>{{ stage.control }}</p></div></div><p class="mg-stage-exception"><strong>异常衔接</strong>{{ stage.exception }}</p></div><div class="mg-stage-pager"><button type="button" @click="$emit('select-stage', serviceStages[(index + serviceStages.length - 1) % serviceStages.length].id)"><span aria-hidden="true">←</span>上一环节</button><span>{{ index + 1 }} / {{ serviceStages.length }}</span><button type="button" @click="$emit('select-stage', serviceStages[(index + 1) % serviceStages.length].id)">下一环节<span aria-hidden="true">→</span></button></div></div>
    </div>
  </section>
</template>
<script setup>
import { computed, ref } from 'vue'
import BrandIcon from './BrandIcon.vue'
import { serviceStages, functionTitle } from '@/data/managementFramework'
import { useFlowMotion } from '@/composables/useFlowMotion'
const props = defineProps({ activeStageId: { type: String, required: true }, activeFunctionId: { type: String, required: true } })
defineEmits(['select-stage'])
const root = ref(null)
const { canAnimate } = useFlowMotion(root)
const index = computed(() => serviceStages.findIndex(item => item.id === props.activeStageId))
const stage = computed(() => serviceStages[index.value])
const paths = ['M100 82H300','M300 82H500','M500 82H700','M700 82H900','M900 82C1000 82 1000 330 900 330','M900 330H700','M700 330H500','M500 330H300','M300 330H100','M100 330C0 330 0 82 100 82']
</script>
