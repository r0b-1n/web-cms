import React from 'react'

import { CountdownBlockClient } from './Component.client'

type Props = {
  heading?: string | null
  targetDate?: string | null
  expiredText?: string | null
  locale?: string
}

export const CountdownBlock: React.FC<Props> = (props) => {
  const { heading, targetDate, expiredText, locale } = props

  return (
    <CountdownBlockClient
      heading={heading}
      targetDate={targetDate ?? null}
      expiredText={expiredText}
      locale={locale}
    />
  )
}
