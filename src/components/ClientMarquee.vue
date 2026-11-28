<template>
  <section id="service-clients" ref="section" class="client-section section" :class="{ 'client-motion-paused': paused || !canPlay, 'client-static': reduced }" aria-labelledby="client-title">
    <div class="wrap">
      <div v-reveal class="section-head client-heading"><div><p class="eyebrow"><span></span> OUR CLIENTS / 服务对象</p><h2 id="client-title" class="heading-2">服务多元伙伴，<br>让美味<span class="clay-text">连接日常。</span></h2></div><div class="client-heading-aside"><p class="section-lead">从企业园区到校园、医院与社区，<br>将专业团餐服务带入不同的生活现场。</p><button v-if="!reduced" type="button" class="client-motion-control" :aria-pressed="paused" aria-controls="client-logo-rows" @click="paused = !paused"><svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path v-if="paused" d="m7 4 9 6-9 6V4Z" fill="currentColor"/><path v-else d="M6 4v12M14 4v12" stroke="currentColor" stroke-width="2"/></svg>{{ paused ? '继续滚动' : '暂停滚动' }}</button></div></div>
      <div id="client-logo-rows" class="client-marquee" aria-label="部分服务对象与社区助餐场景">
        <div v-for="(row, rowIndex) in clientRows" :key="rowIndex" class="client-lane" :class="{ 'client-lane-reverse': rowIndex === 1 }">
          <div class="client-track">
            <ul v-for="copy in 2" :key="copy" class="client-group" :class="{ 'client-group-copy': copy === 2 }" :aria-hidden="copy === 2 ? 'true' : undefined" :inert="copy === 2" :aria-label="copy === 1 ? `服务对象展示，第${rowIndex + 1}行` : undefined">
              <li v-for="client in row" :key="client.id" class="client-card" :class="{ 'client-card-dark': client.dark, 'client-card-scene': client.scene, 'client-card-name': !client.logo || failed.has(client.id) }">
                <div class="client-logo-frame">
                  <img v-if="client.logo && !failed.has(client.id)" :src="client.logo" :alt="client.name" :data-brand="client.id" width="180" height="64" loading="lazy" decoding="async" @error="failed.add(client.id)">
                  <div v-else class="client-name-display"><BrandIcon :name="client.icon || 'building'" aria-hidden="true" /><span><strong v-for="line in client.lines || [client.name]" :key="line">{{ line }}</strong></span></div>
                </div>
                <div class="client-card-caption"><span>{{ client.name }}</span><small>{{ client.category }}</small></div>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div class="client-section-footer"><p><span aria-hidden="true">↗</span> 跨越不同场景，专注每一餐的服务体验。</p><RouterLink class="text-link" to="/services">探索服务场景 <span>↗</span></RouterLink></div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import BrandIcon from './BrandIcon.vue'
import { clientRows } from '@/data/clients'
import { useMarqueeVisibility } from '@/composables/useMarqueeVisibility'
import '@/styles/client-marquee.css'
const section = ref(null)
const paused = ref(false)
const failed = ref(new Set())
const { canPlay, reduced } = useMarqueeVisibility(section)
</script>
