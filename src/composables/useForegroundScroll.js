import { onMounted, onBeforeUnmount } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function useForegroundScroll(root, onStoryScene = () => {}) {
  let dispose = () => {}
  onMounted(() => {
    const page = root.value
    if (!page) return
    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia()
    let disposed = false
    let refreshFrame = 0
    const refresh = () => {
      if (disposed || refreshFrame) return
      refreshFrame = requestAnimationFrame(() => {
        refreshFrame = 0
        if (!disposed) ScrollTrigger.refresh()
      })
    }
    media.add({
      desktop: '(min-width: 901px)',
      roomy: '(min-height: 820px)',
      fine: '(hover: hover) and (pointer: fine)',
      motion: '(prefers-reduced-motion: no-preference)'
    }, context => {
      const { desktop, roomy, fine, motion } = context.conditions
      if (!motion) { onStoryScene(null); return }
      page.classList.add('foreground-scroll-ready')
      const query = selector => page.querySelector(selector)
      const all = selector => [...page.querySelectorAll(selector)]

      // Each transform belongs to its own wrapper, separate from reveal and pointer tilt.
      const hero = query('.hero')
      if (hero) {
        const opening = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: .65, invalidateOnRefresh: true } })
        opening.fromTo(query('.hero-visual-track'), { x: 0, y: 0, scale: 1, rotation: 0 }, { x: desktop ? -48 : 0, y: desktop ? 110 : 16, scale: desktop ? 1.14 : 1.025, rotation: desktop ? -2 : 0, duration: 1 }, 0)
        if (desktop) opening.fromTo(query('.hero-copy'), { y: 0, opacity: 1 }, { y: -90, opacity: .32, duration: 1 }, 0)
      }

      const intro = query('.intro')
      const introGrid = query('.intro-grid')
      if (intro && introGrid) {
        const pin = desktop && roomy && fine && introGrid.getBoundingClientRect().height < window.innerHeight - 164
        const story = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: {
          trigger: pin ? introGrid : intro,
          start: pin ? 'top 132px' : 'top 82%',
          end: pin ? () => `+=${Math.round(window.innerHeight * .9)}` : 'bottom 40%',
          pin: pin ? introGrid : false,
          scrub: .65,
          anticipatePin: pin ? 1 : 0,
          invalidateOnRefresh: true,
          onUpdate: self => onStoryScene(Math.min(2, Math.floor(self.progress * 3)))
        } })
        story.fromTo(query('.intro-visual .story-picture-track'), { y: desktop ? 54 : 22, scale: desktop ? .9 : .97, rotation: desktop ? -3 : 0 }, { y: desktop ? -12 : 0, scale: desktop ? 1.025 : 1, rotation: desktop ? 1 : 0, duration: 1 }, 0)
        story.fromTo(all('.intro .scroll-letter'), { opacity: .22, y: 8 }, { opacity: 1, y: 0, stagger: { amount: .5 }, duration: .2 }, .05)
        story.fromTo(all('.intro-copy > p:not(.eyebrow), .intro-copy > .text-link'), { y: 20, opacity: .5 }, { y: 0, opacity: 1, stagger: .08, duration: .4 }, .15)
        story.fromTo(query('.scroll-story-meter-fill'), { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0)
      }

      all('[data-scroll-text]').filter(title => !title.closest('.intro')).forEach(title => {
        gsap.fromTo(title.querySelectorAll('.scroll-letter'), { opacity: .25, y: desktop ? 12 : 5 }, { opacity: 1, y: 0, ease: 'none', stagger: { amount: .75 }, duration: .3, scrollTrigger: { trigger: title, start: 'top 88%', end: 'top 52%', scrub: .45, invalidateOnRefresh: true } })
      })

      const cultureCards = all('.culture-nodes > li')
      if (cultureCards.length) {
        gsap.fromTo(cultureCards, { y: desktop ? 84 : 22, rotation: index => desktop ? (index - 2) * 1.5 : 0, opacity: desktop ? .3 : .65 }, { y: 0, rotation: 0, opacity: 1, ease: 'none', stagger: { amount: .5 }, duration: .5, scrollTrigger: { trigger: query('.culture-nodes'), start: 'top 92%', end: desktop ? 'top 48%' : 'bottom 88%', scrub: .55, invalidateOnRefresh: true } })
        gsap.fromTo(query('.culture-map'), { '--culture-scroll': 0 }, { '--culture-scroll': 1, ease: 'none', scrollTrigger: { trigger: query('.culture-map'), start: 'top 90%', end: 'top 42%', scrub: .55 } })
      }

      const cards = all('.service-motion')
      if (cards.length) gsap.fromTo(cards, { x: index => desktop ? (index - 1) * 48 : 0, y: index => desktop ? 100 + index * 34 : 24, rotation: index => desktop ? (index - 1) * 5 : 0, scale: desktop ? .9 : .98, opacity: desktop ? .3 : .7 }, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, ease: 'none', stagger: desktop ? .13 : 0, duration: .6, scrollTrigger: { trigger: query('.service-grid'), start: 'top 92%', end: desktop ? 'center 60%' : 'bottom 88%', scrub: .65, invalidateOnRefresh: true } })

      const declaration = query('[data-scroll-declaration]')
      if (declaration) {
        gsap.fromTo(declaration.querySelectorAll('[data-scroll-phrase]'), { opacity: .18, y: 14 }, { opacity: 1, y: 0, ease: 'none', stagger: .2, duration: .35, scrollTrigger: { trigger: declaration, start: 'top 86%', end: 'top 40%', scrub: .55 } })
        gsap.fromTo(query('.brand-companion-motion'), { y: desktop ? 70 : 24, scale: .88, rotation: desktop ? 4 : 0 }, { y: desktop ? -30 : 0, scale: 1.04, rotation: 0, ease: 'none', scrollTrigger: { trigger: query('.culture-statement'), start: 'top bottom', end: 'bottom top', scrub: .75, invalidateOnRefresh: true } })
      }
      const contact = query('.home-cta .cta-scroll-copy')
      if (contact) gsap.fromTo(contact, { y: desktop ? 50 : 20, opacity: .5 }, { y: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: query('.home-cta'), start: 'top 94%', end: 'top 62%', scrub: .5 } })

      return () => { page.classList.remove('foreground-scroll-ready'); onStoryScene(null) }
    }, page)

    const images = [...page.querySelectorAll('img')].filter(image => !image.complete)
    images.forEach(image => { image.addEventListener('load', refresh); image.addEventListener('error', refresh) })
    document.fonts?.ready.then(refresh)
    refresh()
    dispose = () => {
      disposed = true
      cancelAnimationFrame(refreshFrame)
      images.forEach(image => { image.removeEventListener('load', refresh); image.removeEventListener('error', refresh) })
      media.revert()
      page.classList.remove('foreground-scroll-ready')
      onStoryScene(null)
    }
  })
  onBeforeUnmount(() => dispose())
}
