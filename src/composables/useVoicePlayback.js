import { ref, watch, onBeforeUnmount } from 'vue'

export function useVoicePlayback(scenario, canAnimate, count) {
  const step = ref(0)
  const playing = ref(false)
  let timer = 0
  const stop = () => { clearTimeout(timer); timer = 0; playing.value = false }
  const schedule = () => {
    timer = setTimeout(() => {
      timer = 0
      if (!playing.value || !canAnimate.value) { stop(); return }
      step.value = Math.min(count - 1, step.value + 1)
      if (step.value === count - 1) stop()
      else schedule()
    }, 2200)
  }
  const toggle = () => {
    if (playing.value) { stop(); return }
    if (!canAnimate.value) return
    if (step.value === count - 1) step.value = 0
    playing.value = true
    schedule()
  }
  const selectStep = value => { stop(); step.value = Math.max(0, Math.min(count - 1, value)) }
  watch(scenario, () => selectStep(0))
  watch(canAnimate, value => { if (!value) stop() })
  onBeforeUnmount(stop)
  return { step, playing, toggle, selectStep }
}
