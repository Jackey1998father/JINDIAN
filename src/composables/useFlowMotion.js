import { computed, onMounted, onBeforeUnmount, ref } from 'vue'

export function useFlowMotion(root) {
  const visible = ref(false)
  const hidden = ref(false)
  const reduced = ref(false)
  let observer, preference
  const updateHidden = () => { hidden.value = document.hidden }
  const updateReduced = () => { reduced.value = preference.matches }
  onMounted(() => {
    preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    updateReduced(); updateHidden()
    preference.addEventListener('change', updateReduced)
    document.addEventListener('visibilitychange', updateHidden)
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(entries => { visible.value = entries.some(entry => entry.isIntersecting) }, { threshold: .02 })
      observer.observe(root.value)
    } else visible.value = true
  })
  onBeforeUnmount(() => {
    observer?.disconnect()
    preference?.removeEventListener('change', updateReduced)
    document.removeEventListener('visibilitychange', updateHidden)
  })
  return { canAnimate: computed(() => visible.value && !hidden.value && !reduced.value), reduced }
}
