import { computed, onMounted, onBeforeUnmount, ref } from 'vue'

export function useMarqueeVisibility(root) {
  const visible = ref(false)
  const hidden = ref(false)
  const reduced = ref(false)
  let observer
  let preference
  const updateVisibility = () => { hidden.value = document.hidden }
  const updatePreference = () => { reduced.value = preference.matches }
  onMounted(() => {
    preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    updatePreference()
    updateVisibility()
    preference.addEventListener('change', updatePreference)
    document.addEventListener('visibilitychange', updateVisibility)
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(entries => { visible.value = entries.some(entry => entry.isIntersecting) }, { threshold: .01 })
      observer.observe(root.value)
    } else visible.value = true
  })
  onBeforeUnmount(() => {
    observer?.disconnect()
    preference?.removeEventListener('change', updatePreference)
    document.removeEventListener('visibilitychange', updateVisibility)
  })
  return { canPlay: computed(() => visible.value && !hidden.value && !reduced.value), reduced }
}
