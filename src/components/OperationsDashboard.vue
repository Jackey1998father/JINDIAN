<template>
  <section id="operations-overview" ref="panel" class="section operations-overview" aria-labelledby="operations-overview-title">
    <div class="wrap">
      <div v-reveal class="section-head"><div><p class="eyebrow"><span></span> OPERATIONS IN FOCUS / 运营可视化</p><h2 id="operations-overview-title" class="heading-2">以数据视角，<br>呈现运营<span class="clay-text">脉络。</span></h2></div><p class="section-lead">从供餐安排到交接与反馈，<br>让每个环节的运营重点清晰可见。</p></div>
      <div class="operations-board" :class="{ 'board-entered': progress > 0 }" :style="{ '--board-progress': progress }">
        <div class="op-board-header"><div class="op-board-brand"><span class="op-brand-mark" aria-hidden="true">锦</span><div><strong>团餐运营视图</strong><span>JINDIAN / SERVICE OVERVIEW</span></div></div><span class="op-demo-badge"><i aria-hidden="true"></i> 量化视角</span></div>
        <div class="op-board-toolbar"><div class="op-scenario-tabs" role="group" aria-label="切换示例运营场景"><button v-for="item in operationsScenarios" :key="item.id" type="button" :aria-pressed="selected === item.id" aria-controls="op-scenario-content" @click="selectScenario(item.id)">{{ item.label }}<span aria-hidden="true">↗</span></button></div><p class="op-scenario-caption">{{ scenario.caption }}</p></div>
        <div id="op-scenario-content">
          <div class="op-metrics"><article v-for="metric in operationMetricDefinitions" :key="metric.key" class="op-metric" :aria-label="`示例${metric.label}：${format(scenario[metric.key], metric.decimals)}${metric.unit}`"><p>{{ metric.label }}<span aria-hidden="true">↗</span></p><div class="op-metric-number" aria-hidden="true">{{ format(scenario[metric.key] * progress, metric.decimals) }}<span>{{ metric.unit }}</span></div><small>{{ metric.note }}</small></article></div>
          <div class="op-chart-grid">
            <div class="op-trend"><div class="op-panel-title"><h3>七日供餐趋势</h3><span>份 / 示例周期</span></div><div class="op-trend-summary"><strong>{{ format(activePoint.value) }}<small>份</small></strong><span>{{ activePoint.label }} · {{ scenario.label }}</span></div>
              <div class="op-line-chart">
                <svg viewBox="0 0 680 220" role="img" :aria-label="`${scenario.label}七日示例供餐量：${scenario.trend.map(value => format(value)).join('、')}份`">
                  <path class="op-chart-gridlines" d="M36 36H644M36 88H644M36 140H644M36 192H644" />
                  <path :d="areaPath" class="op-chart-area" :style="{ opacity: progress * .8 }" />
                  <polyline :key="selected" :points="linePoints" class="op-chart-line" pathLength="1" :style="{ strokeDashoffset: 1 - progress }" />
                  <line :x1="activePoint.x" :x2="activePoint.x" :y1="activePoint.y" y2="192" class="op-chart-guide" />
                </svg>
                <div class="op-chart-points" role="group" aria-label="查看每日示例供餐量"><button v-for="(point, index) in points" :key="index" type="button" :style="{ left: `${point.x / 680 * 100}%`, top: `${point.y / 220 * 100}%` }" :aria-label="`${point.label}，示例供餐${format(point.value)}份`" :aria-pressed="activeDay === index" @pointerenter="activeDay = index" @focus="activeDay = index" @click="activeDay = index"><span></span></button></div>
              </div><div class="op-chart-axis" aria-hidden="true"><span v-for="(_, index) in scenario.trend" :key="index">DAY 0{{ index + 1 }}</span></div>
            </div>
            <div class="op-plan"><div class="op-panel-title"><h3>当日计划执行</h3><span>进度示例</span></div><div class="op-progress-ring"><svg viewBox="0 0 200 200" aria-hidden="true"><circle class="op-ring-track" cx="100" cy="100" r="80" /><circle class="op-ring-value" cx="100" cy="100" r="80" pathLength="100" :stroke-dasharray="`${completion * progress} 100`" /></svg><div :aria-label="`示例计划完成度${completion.toFixed(1)}%`"><strong aria-hidden="true">{{ (completion * progress).toFixed(1) }}<small>%</small></strong><span>示例完成度</span></div></div><div class="op-plan-totals"><p><span>计划供餐</span><strong>{{ format(scenario.planned) }} 份</strong></p><p><span>已完成</span><strong>{{ format(scenario.served) }} 份</strong></p></div></div>
          </div>
          <div class="op-stage-strip"><div v-for="(label, index) in stageLabels" :key="label" class="op-stage"><p><span><i aria-hidden="true">0{{ index + 1 }}</i>{{ label }}</span><strong>{{ scenario.stages[index] }}<small>%</small></strong></p><div class="op-stage-track" role="img" :aria-label="`示例${label}进度${scenario.stages[index]}%`"><span :style="{ transform: `scaleX(${scenario.stages[index] / 100 * progress})` }"></span></div></div></div>
        </div>
        <p class="op-board-note">本看板为运营场景演示，数值与趋势均为示例，不代表锦点实际经营数据或业绩承诺。</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { operationsScenarios, operationMetricDefinitions, operationProgressLabels, trendPoints } from '@/data/operationsDemo'
import { useDashboardMotion } from '@/composables/useDashboardMotion'
import '@/styles/operations-dashboard.css'
const panel = ref(null)
const selected = ref(operationsScenarios[0].id)
const activeDay = ref(6)
const scenario = computed(() => operationsScenarios.find(item => item.id === selected.value))
const progress = useDashboardMotion(panel, selected)
const points = computed(() => trendPoints(scenario.value.trend))
const activePoint = computed(() => points.value[activeDay.value])
const linePoints = computed(() => points.value.map(point => `${point.x},${point.y}`).join(' '))
const areaPath = computed(() => `M36 192 L${points.value.map(point => `${point.x} ${point.y}`).join(' L')} L644 192 Z`)
const completion = computed(() => scenario.value.served / scenario.value.planned * 100)
const stageLabels = operationProgressLabels
const format = (value, decimals = 0) => value.toLocaleString('zh-CN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
function selectScenario(id) { selected.value = id; activeDay.value = 6 }
</script>
