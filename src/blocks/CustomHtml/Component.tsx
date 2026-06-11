import React from 'react'

type Props = {
  html?: string | null
  disableInnerContainer?: boolean
  locale?: string
}

export const CustomHtmlBlock: React.FC<Props> = ({ html }) => {
  return <div dangerouslySetInnerHTML={{ __html: html ?? '' }} />
}
