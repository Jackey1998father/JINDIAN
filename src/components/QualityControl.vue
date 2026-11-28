<template>
  <section id="quality-system" ref="root" class="section mg-quality" :class="{ 'flow-running': canAnimate }" aria-labelledby="quality-title"><div class="wrap">
    <div v-reveal class="section-head"><div><p class="eyebrow light"><span></span> QUALITY ASSURANCE / 食安与品控</p><h2 id="quality-title" class="heading-2">四道品控关口，<br>贯穿每一餐的执行全程。</h2></div><p class="section-lead">从源头核验到现场复核，<br>以检查、记录与处置连接服务环节。</p></div>
    <div class="mg-quality-gates" role="group" aria-label="选择品控关口"><button v-for="(item, i) in qualityGates" :key="item.id" type="button" :aria-pressed="selected === item.id" aria-controls="quality-gate-detail" @click="selectGate(item)"><span>Q0{{ i + 1 }}<BrandIcon :name="item.icon"/></span><strong>{{ item.title }}</strong><small>{{ item.description }}</small></button></div>
    <div id="quality-gate-detail" class="mg-quality-detail" aria-live="polite"><div :key="gate.id" class="mg-detail-content"><div><p class="mg-quality-overline">CHECKPOINT / {{ gate.title }}</p><h3>核验有重点，结果有记录。</h3><div class="mg-quality-checks"><span v-for="check in gate.checks" :key="check"><span aria-hidden="true">✓</span>{{ check }}</span></div></div><aside><h4>核验记录</h4><p v-for="record in gate.evidence" :key="record">{{ record }}</p><button type="button" @click="$emit('view-stage', gate.stageId)">查看对应流程 <span aria-hidden="true">↗</span></button></aside></div></div>
    <div class="mg-exception-loop"><div><h3>异常处置路径</h3><span>先控制影响，再核查与复核</span></div><ol><li v-for="(step, index) in qualityExceptionSteps" :key="step"><span>{{ String(index + 1).padStart(2, '0') }}</span><strong>{{ step }}</strong><i v-if="index < qualityExceptionSteps.length - 1" aria-hidden="true">→</i></li></ol><p>发现质量疑问时，按影响范围控制相关餐品流转；根据核查与复核结果确定后续处置。具体检查标准与记录要求结合项目方案明确。</p></div>
  </div></section>
</template>
<script setup>
import { computed, ref, watch } from 'vue'
import BrandIcon from './BrandIcon.vue'
import { qualityGates, qualityExceptionSteps } from '@/data/managementFramework'
import { useFlowMotion } from '@/composables/useFlowMotion'
const props = defineProps({ activeStageId: { type: String, required: true } })
const emit = defineEmits(['select-stage', 'view-stage'])
const root = ref(null)
const { canAnimate } = useFlowMotion(root)
const selected = ref(qualityGates[0].id)
const gate = computed(() => qualityGates.find(item => item.id === selected.value))
watch(() => props.activeStageId, id => { const match = qualityGates.find(item => item.stageIds.includes(id)); if (match) selected.value = match.id })
function selectGate(item) { selected.value = item.id; emit('select-stage', item.stageId) }
</script>
