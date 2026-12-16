'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

export function ProductGallery({ images }: { images: { src: string; alt: string }[] }) {
  const [active, setActive] = useState(0)
  const current = images[active]

  return (
    <div>
      <div className="overflow-hidden rounded-lg border border-border bg-white">
        <img src={current.src} alt={current.alt} className="aspect-square w-full object-cover object-center" />
      </div>
      <ul className="mt-3 grid grid-cols-4 gap-3" aria-label="Product images">
        {images.map((img, i) => (
          <li key={img.src}>
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show image ${i + 1}: ${img.alt}`}
              aria-current={i === active}
              className={cn(
                'block w-full overflow-hidden rounded-md border-2 bg-background',
                i === active ? 'border-primary' : 'border-border hover:border-input',
              )}
            >
              <img src={img.src} alt="" className="aspect-square w-full object-cover" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
