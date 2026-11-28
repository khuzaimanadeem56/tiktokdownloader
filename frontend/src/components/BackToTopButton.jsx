import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { FiArrowUp } from 'react-icons/fi'

const RADIUS = 20.5
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export default function BackToTopButton() {
  const { pathname } = useLocation()
  const [visible, setVisible] = useState(false)
  const [scrollable, setScrollable] = useState(false)
  const [scrolling, setScrolling] = useState(false)
  const [progress, setProgress] = useState(0)
  const [thumbPercent, setThumbPercent] = useState(28)
  const scrollIdleTimerRef = useRef(null)

  useEffect(() => {
    const updateScrollState = (isUserScroll = false) => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0
      const scrollHeight = document.documentElement.scrollHeight
      const clientHeight = window.innerHeight
      const maxScroll = scrollHeight - clientHeight

      if (maxScroll < 120) {
        setScrollable(false)
        setProgress(0)
        setVisible(false)
        return
      }

      setScrollable(true)
      const nextProgress = Math.min(1, Math.max(0, scrollTop / maxScroll))
      const showThreshold = Math.min(200, Math.max(120, Math.round(clientHeight * 0.3)))
      const ratio = (clientHeight / Math.max(1, scrollHeight)) * 100
      const clampedThumb = Math.min(44, Math.max(18, ratio))

      setProgress(nextProgress)
      setThumbPercent(clampedThumb)
      setVisible(scrollTop > showThreshold)

      if (isUserScroll) {
        setScrolling(true)
        if (scrollIdleTimerRef.current) {
          window.clearTimeout(scrollIdleTimerRef.current)
        }
        scrollIdleTimerRef.current = window.setTimeout(() => {
          setScrolling(false)
        }, 900)
      }
    }

    const onScroll = () => updateScrollState(true)
    const onResize = () => updateScrollState(false)

    updateScrollState(false)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    window.addEventListener('orientationchange', onResize, { passive: true })

    let resizeObserver = null
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(onResize)
      resizeObserver.observe(document.documentElement)
    }

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('orientationchange', onResize)
      if (resizeObserver) {
        resizeObserver.disconnect()
      }
      if (scrollIdleTimerRef.current) {
        window.clearTimeout(scrollIdleTimerRef.current)
      }
    }
  }, [pathname])

  const scrollToTop = () => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }

  const dashOffset = CIRCUMFERENCE * (1 - progress)
  const thumbTopPercent = progress * (100 - thumbPercent)

  return (
    <>
      {/* Custom gradient scrollbar indicator for Mobile & Tablet (where OS ignores ::-webkit-scrollbar) */}
      {scrollable && (
        <div
          aria-hidden="true"
          className={`mobile-scroll-indicator pointer-events-none fixed top-20 right-[3px] bottom-20 z-30 w-[4px] rounded-full bg-zinc-900/[0.07] transition-opacity duration-300 sm:right-1.5 sm:w-[5px] dark:bg-white/[0.07] ${
            scrolling ? 'opacity-100' : 'opacity-70'
          }`}
        >
          <div
            style={{
              height: `${thumbPercent}%`,
              top: `${thumbTopPercent}%`,
            }}
            className="absolute inset-x-0 rounded-full bg-gradient-to-b from-[#00C8C2] to-[#FF0050] shadow-[0_0_10px_rgba(0,242,234,0.45)] transition-[top] duration-75 ease-out dark:from-[#00F2EA] dark:to-[#FF0050] dark:shadow-[0_0_12px_rgba(255,0,80,0.45)]"
          />
        </div>
      )}

      {/* Circular Scroll-Progress Back-to-Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        title="Back to top"
        tabIndex={visible ? 0 : -1}
        aria-hidden={!visible}
        className={`group fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40 inline-flex h-11 w-11 touch-manipulation select-none cursor-pointer items-center justify-center rounded-full border border-zinc-200/90 bg-white/95 text-zinc-900 shadow-[0_10px_28px_-8px_rgba(0,0,0,0.22),0_0_20px_-10px_rgba(0,242,234,0.4)] backdrop-blur-md transition-all duration-300 motion-reduce:transition-none [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F2EA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAFB] active:scale-95 sm:right-6 sm:bottom-6 sm:h-12 sm:w-12 lg:right-7 lg:bottom-7 lg:h-[52px] lg:w-[52px] dark:border-white/15 dark:bg-[#0D0D11]/95 dark:text-white dark:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.85),0_0_24px_-10px_rgba(255,0,80,0.35)] dark:[@media(hover:hover)]:hover:border-white/25 dark:focus-visible:ring-offset-[#09090B] ${
          visible
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <svg
          viewBox="0 0 48 48"
          aria-hidden="true"
          className="pointer-events-none absolute inset-[2px] h-[calc(100%-4px)] w-[calc(100%-4px)] -rotate-90"
        >
          <defs>
            <linearGradient id="clipsaver-scroll-ring" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00F2EA" />
              <stop offset="100%" stopColor="#FF0050" />
            </linearGradient>
          </defs>
          <circle
            cx="24"
            cy="24"
            r={RADIUS}
            fill="none"
            strokeWidth="2.4"
            className="stroke-zinc-200/90 dark:stroke-white/10"
          />
          <circle
            cx="24"
            cy="24"
            r={RADIUS}
            fill="none"
            stroke="url(#clipsaver-scroll-ring)"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
            className="transition-[stroke-dashoffset] duration-100 ease-out motion-reduce:transition-none"
          />
        </svg>

        <FiArrowUp
          strokeWidth={2.35}
          aria-hidden="true"
          className="relative z-10 h-[17px] w-[17px] transition-transform duration-200 motion-reduce:transition-none [@media(hover:hover)]:group-hover:-translate-y-0.5 sm:h-[18px] sm:w-[18px] lg:h-[19px] lg:w-[19px]"
        />
      </button>
    </>
  )
}
