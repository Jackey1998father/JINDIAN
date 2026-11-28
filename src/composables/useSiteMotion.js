import { onMounted, onBeforeUnmount } from 'vue'

export function useSiteMotion(scene) {
  let dispose = () => {}
  onMounted(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    let frame = 0
    let x = 0
    let y = 0
    let targetX = 0
    let targetY = 0
    let visible = false
    let dirtyBackground = true
    let scrollTop = window.scrollY

    const draw = () => {
      frame = 0
      if (dirtyBackground) {
        const motion = !reduced.matches && fine.matches
        // Bounded, continuous paths keep the layers moving on long pages without jumps.
        const values = {
          '--scene-sage-y': motion ? -Math.sin(scrollTop / 1800) * 300 : 0,
          '--scene-sage-x': motion ? Math.sin(scrollTop / 2800) * 140 : 0,
          '--scene-clay-y': motion ? Math.sin(scrollTop / 1400) * 220 : 0,
          '--scene-clay-x': motion ? -Math.sin(scrollTop / 2200) * 120 : 0,
          '--scene-glass-y': motion ? -Math.sin(scrollTop / 2200) * 240 : 0,
          '--scene-grid-y': motion ? -(scrollTop * .12 % 80) : 0
        }
        Object.entries(values).forEach(([name, value]) => scene.value.style.setProperty(name, `${value.toFixed(2)}px`))
        scene.value.style.setProperty('--scene-turn', `${motion ? (Math.sin(scrollTop / 2000) * 12).toFixed(2) : 0}deg`)
        dirtyBackground = false
      }
      if (reduced.matches || !fine.matches || !visible) return
      x += (targetX - x) * .22
      y += (targetY - y) * .22
      const offsetX = (x / window.innerWidth - .5) * 24
      const offsetY = (y / window.innerHeight - .5) * 16
      scene.value.style.setProperty('--scene-pointer-x', `${offsetX.toFixed(2)}px`)
      scene.value.style.setProperty('--scene-pointer-y', `${offsetY.toFixed(2)}px`)
      if (visible && (Math.abs(targetX - x) > .15 || Math.abs(targetY - y) > .15)) schedule()
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(draw) }
    const move = event => {
      if (event.pointerType === 'touch' || reduced.matches || !fine.matches) return
      targetX = event.clientX
      targetY = event.clientY
      if (!visible) { x = targetX; y = targetY }
      visible = true
      schedule()
    }
    const leave = () => { visible = false }
    const scroll = () => { scrollTop = window.scrollY; dirtyBackground = true; schedule() }
    const changePreference = () => {
      leave()
      scene.value.style.setProperty('--scene-pointer-x', '0px')
      scene.value.style.setProperty('--scene-pointer-y', '0px')
      dirtyBackground = true
      schedule()
    }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('scroll', scroll, { passive: true })
    window.addEventListener('resize', changePreference, { passive: true })
    window.addEventListener('blur', leave)
    document.addEventListener('pointerleave', leave)
    reduced.addEventListener('change', changePreference)
    fine.addEventListener('change', changePreference)
    schedule()
    dispose = () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('scroll', scroll)
      window.removeEventListener('resize', changePreference)
      window.removeEventListener('blur', leave)
      document.removeEventListener('pointerleave', leave)
      reduced.removeEventListener('change', changePreference)
      fine.removeEventListener('change', changePreference)
    }
  })
  onBeforeUnmount(() => dispose())
}
