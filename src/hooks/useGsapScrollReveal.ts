import { useEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface UseGsapScrollRevealOptions {
  selector?: string
  y?: number
  duration?: number
  stagger?: number
  start?: string
}

export function useGsapScrollReveal(
  containerRef: RefObject<HTMLElement | null>,
  {
    selector = '[data-gsap-reveal]',
    y = 24,
    duration = 0.7,
    stagger = 0.08,
    start = 'top 86%',
  }: UseGsapScrollRevealOptions = {},
) {
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      const targets = gsap.utils.toArray<HTMLElement>(selector, container)
      if (targets.length === 0) return

      gsap.fromTo(
        targets,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration,
          stagger,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: container,
            start,
            once: true,
          },
        },
      )
    }, container)

    return () => {
      ctx.revert()
    }
  }, [containerRef, selector, y, duration, stagger, start])
}
