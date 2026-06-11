import React from 'react'

import { Linkedin, Mail } from 'lucide-react'

import type { Media as MediaType } from '@/payload-types'

import { Media } from '@/components/Media'
import { cn } from '@/utilities/ui'

type MemberType = {
  photo?: MediaType | number | null
  name: string
  role?: string | null
  email?: string | null
  linkedin?: string | null
  id?: string | null
}

type Props = {
  columns?: '2' | '3' | '4' | null
  members?: MemberType[] | null
  disableInnerContainer?: boolean
  locale?: string
}

const columnClasses: Record<'2' | '3' | '4', string> = {
  '2': 'lg:grid-cols-2',
  '3': 'lg:grid-cols-3',
  '4': 'lg:grid-cols-4',
}

export const TeamBlock: React.FC<Props> = (props) => {
  const { columns, members } = props

  return (
    <div className={cn('grid gap-8 sm:grid-cols-2', columnClasses[columns || '3'])}>
      {(members || []).map((member, index) => {
        const { photo, name, role, email, linkedin } = member

        return (
          <div className="flex flex-col gap-3" key={index}>
            {photo && typeof photo === 'object' && (
              <div className="aspect-square overflow-hidden rounded-lg">
                <Media imgClassName="h-full w-full object-cover" resource={photo} />
              </div>
            )}
            <div>
              <p className="font-medium">{name}</p>
              {role && <p className="text-sm text-muted-foreground">{role}</p>}
            </div>
            {(email || linkedin) && (
              <div className="flex items-center gap-3 text-muted-foreground">
                {email && (
                  <a
                    href={`mailto:${email}`}
                    aria-label={`E-Mail an ${name} schreiben`}
                    className="transition-colors hover:text-foreground"
                  >
                    <Mail className="h-5 w-5" />
                  </a>
                )}
                {linkedin && (
                  <a
                    href={linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`LinkedIn-Profil von ${name}`}
                    className="transition-colors hover:text-foreground"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                )}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
