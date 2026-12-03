import { useCallback, useEffect, useMemo, useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis, { type ScrollToOptions } from 'lenis'
import {
  SmoothScrollContext,
  type SmoothScrollTarget,
} from '@/context/smoothScrollContext'

gsap.registerPlugin(ScrollTrigger)

interface SmoothScrollProviderProps {
  children: ReactNode
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null)
  const progressBarRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (prefersReducedMotion) {
      ScrollTrigger.refresh()
      return
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
      anchors: true,
      autoRaf: false,
    })

    lenisRef.current = lenis

    const handleLenisScroll = () => {
      ScrollTrigger.update()
    }
    lenis.on('scroll', handleLenisScroll)

    const onTick = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(onTick)
    gsap.ticker.lagSmoothing(0)

    let progressTween: gsap.core.Tween | null = null
    if (progressBarRef.current) {
      progressTween = gsap.to(progressBarRef.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          invalidateOnRefresh: true,
        },
      })
    }

    // Recalculate ScrollTrigger range when expandable sections or drawers resize height.
    let refreshTimer: number | null = null
    const scheduleRefresh = () => {
      if (refreshTimer !== null) {
        window.clearTimeout(refreshTimer)
      }
      refreshTimer = window.setTimeout(() => {
        lenis.resize()
        ScrollTrigger.refresh()
      }, 140)
    }

    const resizeObserver = new ResizeObserver(scheduleRefresh)
    resizeObserver.observe(document.body)

    const rafRefresh = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })

    return () => {
      window.cancelAnimationFrame(rafRefresh)
      if (refreshTimer !== null) {
        window.clearTimeout(refreshTimer)
      }
      resizeObserver.disconnect()
      progressTween?.scrollTrigger?.kill()
      progressTween?.kill()
      gsap.ticker.remove(onTick)
      lenis.off('scroll', handleLenisScroll)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const getLenis = useCallback(() => lenisRef.current, [])

  const scrollTo = useCallback(
    (target: SmoothScrollTarget, options?: ScrollToOptions) => {
      const lenis = lenisRef.current
      if (lenis) {
        lenis.scrollTo(target, {
          duration: 1.25,
          ...options,
        })
        return
      }

      if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: 'auto' })
        return
      }

      const element =
        typeof target === 'string'
          ? document.querySelector<HTMLElement>(target)
          : target
      element?.scrollIntoView({ behavior: 'auto', block: 'start' })
    },
    [],
  )

  const stopScroll = useCallback(() => {
    lenisRef.current?.stop()
  }, [])

  const startScroll = useCallback(() => {
    lenisRef.current?.start()
  }, [])

  const contextValue = useMemo(
    () => ({
      getLenis,
      scrollTo,
      stopScroll,
      startScroll,
    }),
    [getLenis, scrollTo, stopScroll, startScroll],
  )

  return (
    <SmoothScrollContext.Provider value={contextValue}>
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-[2px] pointer-events-none"
      >
        <div
          className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-accent via-amber-500 to-accent/80"
          ref={progressBarRef}
        />
      </div>
      {children}
    </SmoothScrollContext.Provider>
  )
}
