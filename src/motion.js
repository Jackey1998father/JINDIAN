// Reveal only after mounting so content stays visible if JavaScript is unavailable.
const pending = new Set()
let observer
let preference

function reveal(element) {
  element.classList.add('is-revealed')
  pending.delete(element)
  observer?.unobserve(element)
}

export const revealDirective = {
  mounted(element, binding) {
    preference ??= window.matchMedia('(prefers-reduced-motion: reduce)')
    if (preference.matches || !('IntersectionObserver' in window)) return
    if (!observer) {
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => { if (entry.isIntersecting) reveal(entry.target) })
      }, { threshold: 0.06, rootMargin: '0px 0px -32px 0px' })
      preference.addEventListener('change', event => {
        if (event.matches) [...pending].forEach(reveal)
      })
    }
    element.style.setProperty('--reveal-delay', `${Math.min(Math.max(Number(binding.value) || 0, 0), 400)}ms`)
    element.classList.add('reveal-ready')
    pending.add(element)
    observer.observe(element)
  },
  unmounted(element) {
    observer?.unobserve(element)
    pending.delete(element)
  }
}

const interactiveCleanups = new WeakMap()
export const interactiveDirective = {
  mounted(element) {
    const preference = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    let frame = 0
    let pointer
    element.classList.add('pointer-surface')
    const draw = () => {
      frame = 0
      if (!pointer || !preference.matches) return
      const rect = element.getBoundingClientRect()
      const x = Math.max(0, Math.min(rect.width, pointer.x - rect.left))
      const y = Math.max(0, Math.min(rect.height, pointer.y - rect.top))
      element.style.setProperty('--shine-x', `${x}px`)
      element.style.setProperty('--shine-y', `${y}px`)
      element.style.setProperty('--tilt-x', `${((.5 - y / rect.height) * 5).toFixed(2)}deg`)
      element.style.setProperty('--tilt-y', `${((x / rect.width - .5) * 5).toFixed(2)}deg`)
    }
    const move = event => {
      if (event.pointerType === 'touch' || !preference.matches) return
      pointer = { x: event.clientX, y: event.clientY }
      element.classList.add('pointer-inside')
      if (!frame) frame = requestAnimationFrame(draw)
    }
    const reset = () => {
      cancelAnimationFrame(frame)
      frame = 0
      pointer = null
      element.classList.remove('pointer-inside')
      element.style.setProperty('--tilt-x', '0deg')
      element.style.setProperty('--tilt-y', '0deg')
    }
    element.addEventListener('pointermove', move, { passive: true })
    element.addEventListener('pointerleave', reset)
    element.addEventListener('blur', reset, true)
    preference.addEventListener('change', reset)
    interactiveCleanups.set(element, () => {
      reset()
      element.removeEventListener('pointermove', move)
      element.removeEventListener('pointerleave', reset)
      element.removeEventListener('blur', reset, true)
      preference.removeEventListener('change', reset)
    })
  },
  unmounted(element) {
    interactiveCleanups.get(element)?.()
    interactiveCleanups.delete(element)
  }
}
