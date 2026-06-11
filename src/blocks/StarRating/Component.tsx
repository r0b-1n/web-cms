import React from 'react'
import { Star } from 'lucide-react'

type Props = {
  value: number
  label?: string | null
  disableInnerContainer?: boolean
}

export const StarRatingBlock: React.FC<Props> = ({ value, label }) => {
  const clamped = Math.min(5, Math.max(0, value))

  return (
    <div className="flex flex-col items-center gap-2">
      <div aria-label={`${clamped}/5`} className="flex items-center gap-0.5">
        {Array.from({ length: 5 }, (_, i) => {
          const starIndex = i + 1
          const full = clamped >= starIndex
          const half = !full && clamped >= starIndex - 0.5

          return (
            <span key={i} aria-hidden="true" className="relative inline-block h-6 w-6">
              {/* empty star — always rendered as base */}
              <Star className="h-6 w-6 text-muted-foreground/40" />
              {(full || half) && (
                <span
                  className={`absolute inset-0 overflow-hidden ${full ? 'w-full' : 'w-[50%]'}`}
                >
                  <Star className="h-6 w-6 fill-current text-amber-400" />
                </span>
              )}
            </span>
          )
        })}
      </div>
      {label && <p className="text-sm text-muted-foreground">{label}</p>}
    </div>
  )
}
