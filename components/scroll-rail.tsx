'use client'

import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function ScrollRail({ children, label }: { children: React.ReactNode; label: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const scroll = (dir: 1 | -1) => {
    const el = ref.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <div>
      <div className="mb-4 flex justify-end gap-2">
        <Button variant="outline" size="icon" onClick={() => scroll(-1)} aria-label={`Scroll ${label} left`}>
          <ChevronLeft className="size-5" />
        </Button>
        <Button variant="outline" size="icon" onClick={() => scroll(1)} aria-label={`Scroll ${label} right`}>
          <ChevronRight className="size-5" />
        </Button>
      </div>
      <div
        ref={ref}
        role="region"
        aria-label={label}
        tabIndex={0}
        className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 lg:-mx-8 lg:px-8 [&>*]:w-[72%] [&>*]:shrink-0 [&>*]:snap-start sm:[&>*]:w-[44%] lg:[&>*]:w-[28%] xl:[&>*]:w-[23%]"
      >
        {children}
      </div>
    </div>
  )
}
