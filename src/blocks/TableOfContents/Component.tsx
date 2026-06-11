'use client'

import React, { useEffect, useState } from 'react'

interface TocEntry {
  id: string
  text: string
  level: 2 | 3
}

interface TableOfContentsBlockProps {
  heading?: string | null
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function assignId(el: HTMLElement, base: string, usedIds: Set<string>): string {
  if (el.id) return el.id

  let candidate = base || 'heading'
  if (usedIds.has(candidate)) {
    let counter = 2
    while (usedIds.has(`${candidate}-${counter}`)) counter++
    candidate = `${candidate}-${counter}`
  }
  el.id = candidate
  usedIds.add(candidate)
  return candidate
}

export const TableOfContentsBlock: React.FC<TableOfContentsBlockProps> = ({ heading }) => {
  const [entries, setEntries] = useState<TocEntry[]>([])

  useEffect(() => {
    const container = document.querySelector('article')
    if (!container) return

    const headings = Array.from(container.querySelectorAll<HTMLElement>('h2, h3')).filter(
      (el) => !el.closest('[data-toc-ignore]'),
    )

    const usedIds = new Set<string>()
    const result: TocEntry[] = headings.map((el) => {
      const text = el.textContent?.trim() ?? ''
      const id = assignId(el, slugify(text), usedIds)
      return { id, text, level: el.tagName === 'H2' ? 2 : 3 }
    })

    setEntries(result)
  }, [])

  if (entries.length === 0) return null

  const prefersReducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string): void => {
    e.preventDefault()
    const target = document.getElementById(id)
    if (!target) return
    target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })
    // Update hash without triggering a jump
    history.pushState(null, '', `#${id}`)
  }

  return (
    <nav aria-label={heading ?? 'Inhalt'} data-toc-ignore>
      {heading && <p className="fw-semibold mb-2">{heading}</p>}
      <ul className="list-unstyled mb-0">
        {entries.map((entry) => (
          <li key={entry.id} className={entry.level === 3 ? 'ps-4' : undefined}>
            <a
              href={`#${entry.id}`}
              onClick={(e) => handleClick(e, entry.id)}
            >
              {entry.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
