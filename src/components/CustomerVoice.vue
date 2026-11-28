<template>
  <section id="customer-voice" ref="root" class="section mg-voice" :class="{ 'flow-running': canAnimate }" aria-labelledby="voice-title"><div class="wrap">
    <div v-reveal class="section-head"><div><p class="eyebrow"><span></span> CUSTOMER VOICE / 用户意见与改进</p><h2 id="voice-title" class="heading-2">让每一条意见，<br>进入可追踪的<span class="clay-text">改进流程。</span></h2></div><p class="section-lead">采集、分类、分派、整改、验证与归档，<br>将用户体验带回下一轮服务。</p></div>
    <div class="mg-voice-channels"><article v-for="(channel, index) in feedbackChannels" :key="channel.title"><div><BrandIcon :name="channel.icon"/><span>0{{ index + 1 }} / INPUT</span></div><h3>{{ channel.title }}</h3><p>{{ channel.description }}</p><small>{{ channel.fields }}</small></article></div>
    <div class="mg-voice-demo glass-panel"><div class="mg-voice-demo-heading"><div><span class="mg-example-badge">交互示例 · 非真实投诉记录</span><h3>选择一类反馈，查看处理闭环。</h3></div><button v-if="!reduced" type="button" class="mg-play-control" :disabled="!canAnimate" :aria-pressed="playing" @click="toggle">{{ playing ? '暂停演示' : step === voiceStepLabels.length - 1 ? '重新演示' : '播放闭环演示' }}<span aria-hidden="true">{{ playing ? 'Ⅱ' : '▷' }}</span></button></div>
      <div class="mg-voice-case-tabs" role="group" aria-label="选择反馈示例"><button v-for="item in feedbackExamples" :key="item.id" type="button" :aria-pressed="selected === item.id" aria-controls="voice-example-panel" @click="selectExample(item)">{{ item.label }}<span aria-hidden="true">↗</span></button></div>
      <div id="voice-example-panel"><div class="mg-voice-message"><span class="mg-voice-avatar" aria-hidden="true"><BrandIcon name="people"/></span><div><p><strong>用户意见示例</strong><span>{{ example.code }} / {{ example.priority }}</span></p><blockquote>{{ example.message }}</blockquote></div></div>
        <ol class="mg-voice-route" aria-label="反馈闭环步骤"><li v-for="(label, index) in voiceStepLabels" :key="label" :class="{ active: index === step, completed: index < step }"><button type="button" :aria-pressed="index === step" aria-controls="voice-step-detail" @click="selectStep(index)"><span>{{ String(index + 1).padStart(2, '0') }}</span><strong>{{ label }}</strong></button><i v-if="index < voiceStepLabels.length - 1" aria-hidden="true"></i></li></ol>
        <div id="voice-step-detail" class="mg-voice-step-detail" aria-live="polite"><div :key="`${selected}-${step}`" class="mg-detail-content"><div><span class="mg-voice-step-index">{{ String(step + 1).padStart(2, '0') }}</span><div><h4>{{ voiceStepLabels[step] }}</h4><p>{{ example.details[step] }}</p></div></div><aside><small>对应记录</small><strong>{{ example.evidence[step] }}</strong><span>协同：{{ example.owners.map(functionTitle).join(' / ') }}</span></aside></div></div>
        <div class="mg-voice-actions"><span>流程演示 {{ step + 1 }} / {{ voiceStepLabels.length }}</span><button type="button" :disabled="step === 0" @click="selectStep(step - 1)">上一步</button><button type="button" :disabled="step === voiceStepLabels.length - 1" @click="selectStep(step + 1)">下一步 <span aria-hidden="true">→</span></button></div>
      </div>
    </div>
    <p class="mg-framework-note">以上为反馈处理路径示意。意见入口、责任人、响应安排与采集工具可结合项目配置，本页不采集或提交真实用户信息。</p>
  </div></section>
</template>
<script setup>
import { computed, ref } from 'vue'
import BrandIcon from './BrandIcon.vue'
import { feedbackChannels, feedbackExamples, voiceStepLabels, functionTitle } from '@/data/managementFramework'
import { useFlowMotion } from '@/composables/useFlowMotion'
import { useVoicePlayback } from '@/composables/useVoicePlayback'
const emit = defineEmits(['focus-stage'])
const root = ref(null)
const selected = ref(feedbackExamples[0].id)
const example = computed(() => feedbackExamples.find(item => item.id === selected.value))
const { canAnimate, reduced } = useFlowMotion(root)
const { step, playing, toggle, selectStep } = useVoicePlayback(selected, canAnimate, voiceStepLabels.length)
function selectExample(item) { selected.value = item.id; selectStep(0); emit('focus-stage', item.stageId) }
</script>
