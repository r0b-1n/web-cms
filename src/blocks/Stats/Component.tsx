import React from 'react'

import { cn } from '@/utilities/ui'

import { CountUp } from './CountUp'

type StatItem = {
  value: number
  suffix?: string | null
  label: string
  id?: string | null
}

type Props = {
  columns?: '2' | '3' | '4' | null
  items?: StatItem[] | null
  disableInnerContainer?: boolean
  locale?: string
}

const columnClasses: Record<'2' | '3' | '4', string> = {
  '2': 'lg:grid-cols-2',
  '3': 'lg:grid-cols-3',
  '4': 'lg:grid-cols-4',
}

export const StatsBlock: React.FC<Props> = (props) => {
  const { columns, items, locale } = props

  return (
    <div className={cn('grid gap-8 grid-cols-2', columnClasses[columns || '3'])}>
      {(items || []).map((item, index) => (
        <div className="text-center" key={index}>
          <div className="text-4xl md:text-5xl font-bold text-primary">
            <CountUp value={item.value} suffix={item.suffix} locale={locale} />
          </div>
          <div className="text-sm text-muted-foreground mt-2">{item.label}</div>
        </div>
      ))}
    </div>
  )
}
