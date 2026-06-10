import React from 'react'
import { ChevronDown } from 'lucide-react'

import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'

import RichText from '@/components/RichText'

type Props = {
  items?:
    | {
        question: string
        answer: DefaultTypedEditorState
        id?: string | null
      }[]
    | null
  disableInnerContainer?: boolean
  locale?: string
}

export const AccordionBlock: React.FC<Props> = (props) => {
  const { items } = props

  return (
    <div>
      {(items || []).map((item, index) => {
        const { question, answer } = item

        return (
          <details className="group border-b border-border py-4" key={index}>
            <summary className="cursor-pointer list-none font-medium flex items-center justify-between">
              {question}
              <ChevronDown
                aria-hidden="true"
                className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
              />
            </summary>
            <div className="pt-3">
              {answer && <RichText data={answer} enableGutter={false} />}
            </div>
          </details>
        )
      })}
    </div>
  )
}
