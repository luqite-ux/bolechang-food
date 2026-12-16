'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

export function ScrollReveal({
  children,
  className,
  delayMs = 0,
}: {
  children: React.ReactNode
  className?: string
  delayMs?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [revealed, setRevealed] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mq.matches) {
      setReduced(true)
      setRevealed(true)
      return
    }
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setRevealed(true)
      return
    }

    const checkVisible = () => {
      const rect = el.getBoundingClientRect()
      if (rect.top <= window.innerHeight + 80 && rect.bottom >= -80) {
        setRevealed(true)
        return true
      }
      return false
    }

    if (checkVisible()) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true)
            observer.disconnect()
            window.removeEventListener('scroll', onScroll)
            break
          }
        }
      },
      { threshold: 0.01, rootMargin: '80px 0px 80px 0px' },
    )

    const onScroll = () => {
      if (checkVisible()) {
        observer.disconnect()
        window.removeEventListener('scroll', onScroll)
      }
    }

    observer.observe(el)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <div
      ref={ref}
      data-scroll-reveal={revealed ? 'revealed' : 'pending'}
      style={!reduced && delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={cn(
        reduced
          ? ''
          : 'transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
        revealed || reduced ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0',
        className,
      )}
    >
      {children}
    </div>
  )
}
