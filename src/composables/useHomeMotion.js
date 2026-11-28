import { onMounted, onBeforeUnmount } from 'vue'

export function useHomeMotion(root) {
  let frame = 0
  let cleanup = () => {}

  onMounted(() => {
    const page = root.value
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const layers = [...page.querySelectorAll('[data-parallax]')].map(element => ({
      element,
      group: element.closest('[data-parallax-group]'),
      speed: Number(element.dataset.parallax),
      limit: Number(element.dataset.parallaxMax) || 24,
      axis: element.dataset.parallaxAxis === 'x' ? 'x' : 'y',
      rotation: Number(element.dataset.parallaxRotate) || 0
    }))
    const words = [...page.querySelectorAll('[data-word]')]
    const declaration = page.querySelector('[data-declaration]')
    const narrow = window.matchMedia('(max-width: 900px)')

    const render = () => {
      frame = 0
      const bounds = new Map()
      layers.forEach(({ element, group, speed, limit, axis, rotation }) => {
        if (preference.matches || narrow.matches) {
          element.style.setProperty('--parallax-x', '0px')
          element.style.setProperty('--parallax-y', '0px')
          element.style.setProperty('--parallax-turn', '0deg')
          return
        }
        if (!group) return
        if (!bounds.has(group)) bounds.set(group, group.getBoundingClientRect())
        const rect = bounds.get(group)
        if (rect.bottom < 0 || rect.top > window.innerHeight) return
        const distance = Math.max(-limit, Math.min(limit, -rect.top * speed))
        element.style.setProperty(`--parallax-${axis}`, `${distance.toFixed(2)}px`)
        if (rotation) {
          const turn = Math.max(-1.5, Math.min(1.5, -rect.top * rotation))
          element.style.setProperty('--parallax-turn', `${turn.toFixed(2)}deg`)
        }
      })
      if (declaration) {
        const rect = declaration.getBoundingClientRect()
        const progress = Math.max(0, Math.min(1, (window.innerHeight * .85 - rect.top) / (window.innerHeight * .6)))
        words.forEach((word, index) => word.classList.toggle('word-active', preference.matches || progress >= (index + 1) / words.length))
      }
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(render) }
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    preference.addEventListener('change', schedule)
    schedule()
    cleanup = () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      preference.removeEventListener('change', schedule)
    }
  })
  onBeforeUnmount(() => cleanup())
}
