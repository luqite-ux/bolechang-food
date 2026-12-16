'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { assets } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

const slides = [
  {
    title: 'OEM/ODM confectionery and snack food manufacturer',
    copy: 'Gummies, chocolates, preserved fruits, crispy snacks and roasted nuts, made to your brand, recipe and retail format.',
    cta: 'Browse products',
    href: '/products',
    tone: 'light' as const,
  },
  {
    title: '30,000 m² FDA and HACCP certified facility',
    copy: 'Three dedicated workshops and automated lines in Jieyang, with U.S. FDA registration and HACCP certification you can verify.',
    cta: 'View certifications',
    href: '/quality',
    tone: 'dark' as const,
    image: assets.factoryExterior,
    alt: 'BOLECHANG factory building in Jieyang',
  },
  {
    title: 'Custom retail packaging and global export',
    copy: 'Counter display boxes, stand-up pouches, gift boxes and jars, packed and loaded for buyers in the USA, Southeast Asia, Mongolia and Russia.',
    cta: 'Start a private-label project',
    href: '/oem-odm',
    tone: 'dark' as const,
    image: assets.containerLoading,
    alt: 'Export container being loaded at the BOLECHANG factory',
  },
]

export function HeroCarousel() {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    if (!playing || hovered) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), 7000)
    return () => window.clearInterval(id)
  }, [playing, hovered])

  const go = (i: number) => setIndex((i + slides.length) % slides.length)

  return (
    <section
      aria-roledescription="carousel"
      aria-label="BOLECHANG highlights"
      className="relative h-[92svh] min-h-[680px] max-h-[900px] w-full overflow-hidden bg-secondary"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {slides.map((s, i) => {
        const active = i === index
        const Heading = i === 0 ? 'h1' : 'h2'
        const dark = s.tone === 'dark'
        return (
          <div
            key={s.title}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            aria-hidden={!active}
            className={cn(
              'absolute inset-0 transition-opacity duration-700',
              active ? 'opacity-100' : 'pointer-events-none opacity-0',
            )}
          >
            {dark && s.image ? (
              <>
                <img
                  src={s.image}
                  alt={s.alt}
                  className="absolute inset-0 size-full object-cover"
                  loading={i === 0 ? 'eager' : 'lazy'}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/65 to-ink/30 md:bg-gradient-to-r md:from-ink/90 md:via-ink/60 md:to-ink/10" />
              </>
            ) : (
              <div className="absolute inset-x-0 bottom-0 top-[46%] flex items-center justify-center gap-2 px-6 lg:inset-y-0 lg:left-auto lg:right-0 lg:w-[55%] lg:gap-4 lg:px-12 lg:pt-16">
                <img
                  src={assets.chocolateGiftBox}
                  alt="BOLECHANG chocolate gift box"
                  className="h-full max-h-[560px] w-1/2 object-contain drop-shadow-xl lg:-translate-y-6"
                  loading="eager"
                />
                <img
                  src={assets.chocolateBalls}
                  alt="BOLECHANG premium chocolate balls"
                  className="h-full max-h-[560px] w-1/2 object-contain drop-shadow-xl lg:translate-y-10"
                  loading="eager"
                />
              </div>
            )}

            <div className="relative mx-auto flex h-full max-w-7xl items-start px-4 pt-28 lg:items-center lg:px-8 lg:pt-16">
              <div className={cn('max-w-2xl', dark ? 'text-ink-foreground' : 'text-foreground')}>
                <Heading className="text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl">{s.title}</Heading>
                <p className={cn('mt-5 max-w-xl text-lg', dark ? 'text-ink-foreground/85' : 'text-muted-foreground')}>
                  {s.copy}
                </p>
                <Button asChild size="lg" className="mt-8">
                  <Link href={s.href} tabIndex={active ? 0 : -1}>
                    {s.cta}
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        )
      })}

      <div className="absolute inset-x-0 bottom-6 z-10">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 lg:px-8">
          <div
            className={cn(
              'flex items-center gap-1 rounded-md p-1',
              slides[index].tone === 'dark' ? 'bg-ink/70 text-ink-foreground' : 'bg-background text-foreground shadow-sm',
            )}
          >
            <Button variant="ghost" size="icon" className="size-9 hover:bg-accent/30" onClick={() => go(index - 1)} aria-label="Previous slide">
              <ChevronLeft className="size-5" />
            </Button>
            <span className="min-w-12 text-center text-sm font-medium" aria-live="polite">
              {index + 1} / {slides.length}
            </span>
            <Button variant="ghost" size="icon" className="size-9 hover:bg-accent/30" onClick={() => go(index + 1)} aria-label="Next slide">
              <ChevronRight className="size-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="size-9 hover:bg-accent/30"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pause autoplay' : 'Start autoplay'}
            >
              {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
