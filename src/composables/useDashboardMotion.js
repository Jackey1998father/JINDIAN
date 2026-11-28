import { ref, watch, onMounted, onBeforeUnmount } from 'vue'

export function useDashboardMotion(root, scenario) {
  const progress = ref(1)
  let frame = 0
  let observer
  let preference
  let visible = false
  let entered = false
  let ready = false

  const finish = () => {
    cancelAnimationFrame(frame)
    frame = 0
    progress.value = 1
  }
  const animate = () => {
    finish()
    if (!visible || preference?.matches || document.hidden) return
    progress.value = 0
    let start
    const draw = now => {
      start ??= now
      const time = Math.min(1, Math.max(0, (now - start) / 1100))
      progress.value = 1 - (1 - time) ** 3
      frame = time < 1 ? requestAnimationFrame(draw) : 0
    }
    frame = requestAnimationFrame(draw)
  }
  const handlePreference = () => { if (preference.matches) finish() }
  const handleVisibility = () => { if (document.hidden) finish() }
  watch(scenario, () => { if (ready) animate() })
  onMounted(() => {
    ready = true
    preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    preference.addEventListener('change', handlePreference)
    document.addEventListener('visibilitychange', handleVisibility)
    if ('IntersectionObserver' in window) {
      if (!preference.matches) progress.value = 0
      observer = new IntersectionObserver(entries => {
        visible = entries.some(entry => entry.isIntersecting)
        if (visible && !entered) { entered = true; animate() }
        else if (!visible && entered) finish()
      }, { threshold: .12 })
      observer.observe(root.value)
    } else { visible = true; animate() }
  })
  onBeforeUnmount(() => {
    finish()
    ready = false
    observer?.disconnect()
    preference?.removeEventListener('change', handlePreference)
    document.removeEventListener('visibilitychange', handleVisibility)
  })
  return progress
}
