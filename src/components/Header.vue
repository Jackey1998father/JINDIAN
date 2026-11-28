<template>
  <a class="skip" href="#main">跳至主要内容</a>
  <header ref="header" class="site-header" :class="{ 'nav-is-open': open }" @keydown="handleNavigationKey"><div class="nav-shell">
    <RouterLink class="brand" to="/" @click="open = false"><img src="/images/logo.png" alt=""><span>锦点餐饮<small>JINDIAN CATERING</small></span></RouterLink>
    <button ref="toggle" type="button" class="nav-toggle" :aria-expanded="open" aria-controls="main-nav" :aria-label="open ? '关闭导航' : '打开导航'" @click="open = !open"><span></span><span></span></button>
    <nav id="main-nav" ref="navigation" :class="{ open }" :inert="mobile && !open" aria-label="主导航"><RouterLink to="/" @click="open = false">首页</RouterLink><RouterLink to="/#culture" custom v-slot="{ href, navigate }"><a :href="href" @click="open = false; navigate($event)">企业文化</a></RouterLink><RouterLink to="/services" @click="open = false">团餐服务</RouterLink><RouterLink to="/management" @click="open = false">运营管理</RouterLink><RouterLink to="/join-us" @click="open = false">加入我们</RouterLink><RouterLink class="nav-contact" to="/contact" @click="open = false">联系合作 <span>↗</span></RouterLink></nav>
  </div></header>
</template>
<script setup>
import { ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
const open = ref(false)
const mobile = ref(false)
const toggle = ref(null)
const header = ref(null)
const navigation = ref(null)
const route = useRoute()
let media
let restorePage = () => {}
function lockPage() {
  restorePage()
  const body = document.body
  const html = document.documentElement
  const properties = ['position', 'top', 'left', 'right', 'width', 'overflow']
  const previous = Object.fromEntries(properties.map(key => [key, body.style[key]]))
  const previousOverflow = html.style.overflowY
  const position = { left: window.scrollX, top: window.scrollY }
  const backgrounds = [document.getElementById('main'), document.querySelector('.footer')].filter(Boolean).map(element => ({ element, inert: element.inert }))
  backgrounds.forEach(({ element }) => { element.inert = true })
  Object.assign(body.style, { position: 'fixed', top: `-${position.top}px`, left: '0', right: '0', width: '100%', overflow: 'hidden' })
  html.style.overflowY = 'hidden'
  restorePage = () => {
    Object.assign(body.style, previous)
    html.style.overflowY = previousOverflow
    backgrounds.forEach(({ element, inert }) => { element.inert = inert })
    const previousBehavior = html.style.scrollBehavior
    html.style.scrollBehavior = 'auto'
    window.scrollTo({ ...position, behavior: 'instant' })
    html.style.scrollBehavior = previousBehavior
    restorePage = () => {}
  }
}
function closeNavigation() { open.value = false; toggle.value?.focus() }
function updateMobile() { mobile.value = media.matches; if (!mobile.value) open.value = false }
function handleNavigationKey(event) {
  if (!open.value || !mobile.value) return
  if (event.key === 'Escape') { event.preventDefault(); closeNavigation(); return }
  if (event.key !== 'Tab') return
  const controls = [...header.value.querySelectorAll('a[href], button:not([disabled])')]
  const first = controls[0]
  const last = controls[controls.length - 1]
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
}
watch(open, async value => {
  if (value && mobile.value) {
    lockPage()
    await nextTick()
    if (open.value) navigation.value?.querySelector('a')?.focus()
  } else restorePage()
})
onMounted(() => { media = window.matchMedia('(max-width: 900px)'); updateMobile(); media.addEventListener('change', updateMobile) })
onBeforeUnmount(() => { media?.removeEventListener('change', updateMobile); restorePage() })
watch(() => route.fullPath, () => { open.value = false })
</script>
