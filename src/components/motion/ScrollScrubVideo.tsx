import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const VIDEO_SRC = '/videos/workspace-bg.mp4'
const POSTER_SRC = '/videos/workspace-poster.jpg'
const FRAME_WIDTH = 1920
const FRAME_HEIGHT = 1080
const END_FRAME_GUARD_SECONDS = 0.045
const SEEK_EPSILON_SECONDS = 0.008

export function ScrollScrubVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [isFrameReady, setIsFrameReady] = useState(false)
  const [prefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )

  useEffect(() => {
    if (prefersReducedMotion) return

    const video = videoRef.current
    const canvas = canvasRef.current
    if (!video || !canvas) return

    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return

    let isDisposed = false
    let latestProgress =
      ScrollTrigger.maxScroll(window) > 0
        ? window.scrollY / ScrollTrigger.maxScroll(window)
        : 0
    let desiredTime = 0
    let hasPaintedFirstFrame = false
    let objectUrl: string | null = null
    let iosPrimed = false

    const updateFocalPoint = (progress: number) => {
      const aspect = window.innerWidth / Math.max(1, window.innerHeight)
      // On narrow/portrait viewports, pan focal anchor from right-seated desk (74%) to wave (51%)
      const xPct = aspect < 1.1 ? 74 - progress * 22 : 50
      const yPct = aspect > 1.85 ? 20 : 24
      canvas.style.objectPosition = `${xPct.toFixed(1)}% ${yPct}%`
    }

    updateFocalPoint(latestProgress)

    const getMaxSeekTime = () => {
      if (!Number.isFinite(video.duration) || video.duration <= 0) return 0
      return Math.max(0, video.duration - END_FRAME_GUARD_SECONDS)
    }

    const paintCurrentFrame = () => {
      if (isDisposed || video.readyState < 2) return
      ctx.drawImage(video, 0, 0, FRAME_WIDTH, FRAME_HEIGHT)
      if (!hasPaintedFirstFrame) {
        hasPaintedFirstFrame = true
        setIsFrameReady(true)
      }
    }

    const dispatchSeekIfNeeded = () => {
      if (isDisposed || video.seeking) return
      const maxSeekTime = getMaxSeekTime()
      if (maxSeekTime <= 0) return

      desiredTime = Math.min(
        Math.max(0, latestProgress * maxSeekTime),
        maxSeekTime,
      )
      if (Math.abs(video.currentTime - desiredTime) > SEEK_EPSILON_SECONDS) {
        video.currentTime = desiredTime
      }
    }

    const handleLoadedMetadata = () => {
      video.pause()
      dispatchSeekIfNeeded()
    }

    const handleLoadedData = () => {
      video.pause()
      paintCurrentFrame()
      dispatchSeekIfNeeded()
    }

    const handleSeeked = () => {
      paintCurrentFrame()
      if (
        !isDisposed &&
        Math.abs(video.currentTime - desiredTime) > SEEK_EPSILON_SECONDS
      ) {
        video.currentTime = desiredTime
      }
    }

    const handlePlayAttempt = () => {
      // Strictly scrub-only: keep video permanently paused.
      video.pause()
    }

    video.addEventListener('loadedmetadata', handleLoadedMetadata)
    video.addEventListener('loadeddata', handleLoadedData)
    video.addEventListener('seeked', handleSeeked)
    video.addEventListener('play', handlePlayAttempt)

    // Unlock frame decoding on mobile Safari / iOS without playing visibly.
    const primeTouchDecode = () => {
      if (iosPrimed) return
      iosPrimed = true
      video
        .play()
        .then(() => {
          video.pause()
          dispatchSeekIfNeeded()
        })
        .catch(() => {
          // Ignore browsers blocking silent prime; seek still works on desktop.
        })
    }
    window.addEventListener('touchstart', primeTouchDecode, {
      passive: true,
      once: true,
    })

    // Cache full MP4 in memory so rapid reverse scrubbing never stalls on HTTP 206 range requests.
    const abortController = new AbortController()
    fetch(VIDEO_SRC, { signal: abortController.signal })
      .then((res) => {
        if (!res.ok) throw new Error('Video preload failed')
        return res.blob()
      })
      .then((blob) => {
        if (isDisposed) return
        objectUrl = URL.createObjectURL(blob)
        const savedProgress = latestProgress
        video.src = objectUrl
        video.load()
        latestProgress = savedProgress
      })
      .catch(() => {
        // Keep streaming directly from VIDEO_SRC fallback if fetch is interrupted.
      })

    const handleResize = () => {
      updateFocalPoint(latestProgress)
    }
    window.addEventListener('resize', handleResize, { passive: true })

    const trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        latestProgress = self.progress
        updateFocalPoint(self.progress)
        dispatchSeekIfNeeded()
      },
    })

    return () => {
      isDisposed = true
      abortController.abort()
      trigger.kill()
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('touchstart', primeTouchDecode)
      video.removeEventListener('loadedmetadata', handleLoadedMetadata)
      video.removeEventListener('loadeddata', handleLoadedData)
      video.removeEventListener('seeked', handleSeeked)
      video.removeEventListener('play', handlePlayAttempt)
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl)
      }
    }
  }, [prefersReducedMotion])

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none bg-background"
    >
      {/* Opening Frame Fallback & Reduced Motion Anchor */}
      <img
        alt=""
        className="h-full w-full object-cover object-[74%_24%] md:object-[center_24%]"
        decoding="async"
        src={POSTER_SRC}
      />

      {!prefersReducedMotion && (
        <>
          {/* Scrub-only decoder source kept hidden while canvas retains last crisp frame */}
          <video
            className="sr-only"
            disablePictureInPicture
            muted
            playsInline
            preload="auto"
            ref={videoRef}
            src={VIDEO_SRC}
            tabIndex={-1}
          />

          <canvas
            className={`absolute inset-0 h-full w-full object-cover object-[74%_24%] md:object-[center_24%] transition-opacity duration-300 ${
              isFrameReady ? 'opacity-100' : 'opacity-0'
            }`}
            height={FRAME_HEIGHT}
            ref={canvasRef}
            width={FRAME_WIDTH}
          />
        </>
      )}

      {/* Adaptive Editorial Scrims preserving typography legibility across dark & light themes */}
      <div className="scroll-video-scrim absolute inset-0" />
    </div>
  )
}
