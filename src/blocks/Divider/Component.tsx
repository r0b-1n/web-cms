import React from 'react'

type Props = {
  showLine?: boolean | null
  disableInnerContainer?: boolean
  locale?: string
}

export const DividerBlock: React.FC<Props> = ({ showLine }) => {
  return showLine ? <hr className="border-border" /> : <div aria-hidden="true" />
}
