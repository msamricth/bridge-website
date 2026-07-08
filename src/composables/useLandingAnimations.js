import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function useLandingAnimations(rootRef) {
  gsap.registerPlugin(ScrollTrigger)

  const mm = gsap.matchMedia()
  const ctx = gsap.context(() => {
    gsap.from('.js-hero-kicker', {
      autoAlpha: 0,
      y: 24,
      duration: 0.7,
      ease: 'power3.out'
    })

    gsap.from('.js-hero-headline', {
      autoAlpha: 0,
      y: 44,
      duration: 1,
      ease: 'power3.out',
      delay: 0.12
    })

    gsap.from('.js-hero-copy', {
      autoAlpha: 0,
      y: 24,
      duration: 0.8,
      ease: 'power3.out',
      delay: 0.2
    })

    gsap.from('.js-hero-ctas', {
      autoAlpha: 0,
      y: 16,
      duration: 0.7,
      ease: 'power3.out',
      delay: 0.28
    })

    gsap.utils.toArray('.js-reveal').forEach((el, index) => {
      gsap.from(el, {
        autoAlpha: 0,
        y: 28,
        duration: 0.7,
        ease: 'power2.out',
        delay: index % 3 ? 0.06 : 0,
        scrollTrigger: {
          trigger: el,
          start: 'top 84%'
        }
      })
    })

    mm.add('(min-width: 768px)', () => {
      gsap.to('.js-quote-band', {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: '.js-quote-band',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      })
    })
  }, rootRef.value)

  return () => {
    mm.revert()
    ctx.revert()
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
  }
}
