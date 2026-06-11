import React from 'react'

import { Icon } from '@/components/Icon'
import { cn } from '@/utilities/ui'

type IconListItem = {
  icon?: string | null
  text: string
  id?: string | null
}

type Props = {
  items?: IconListItem[] | null
  columns?: '1' | '2' | null
}

export const IconListBlock: React.FC<Props> = ({ items, columns }) => {
  return (
    <ul
      className={cn('grid gap-3', {
        'sm:grid-cols-2': columns === '2',
      })}
    >
      {(items || []).map((item, index) => (
        <li key={item.id ?? index} className="flex items-start gap-3">
          <Icon
            name={item.icon ?? 'check'}
            className="h-5 w-5 shrink-0 text-primary mt-0.5"
          />
          <span>{item.text}</span>
        </li>
      ))}
    </ul>
  )
}
