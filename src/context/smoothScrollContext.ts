import { createContext, useContext } from 'react'
import type Lenis from 'lenis'
import type { ScrollToOptions } from 'lenis'

export type SmoothScrollTarget = string | number | HTMLElement

export interface SmoothScrollContextValue {
  getLenis: () => Lenis | null
  scrollTo: (target: SmoothScrollTarget, options?: ScrollToOptions) => void
  stopScroll: () => void
  startScroll: () => void
}

const noop = () => {}

const fallbackContext: SmoothScrollContextValue = {
  getLenis: () => null,
  scrollTo: (target) => {
    if (typeof window === 'undefined') return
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
  stopScroll: noop,
  startScroll: noop,
}

export const SmoothScrollContext =
  createContext<SmoothScrollContextValue>(fallbackContext)

export function useSmoothScroll(): SmoothScrollContextValue {
  return useContext(SmoothScrollContext)
}
