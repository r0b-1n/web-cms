'use client'

import { useConfig } from '@payloadcms/ui'
import React, { useState } from 'react'

type OpenverseResult = {
  id: string
  title?: string
  url: string
  thumbnail?: string
  creator?: string
  license: string
  license_version?: string
  license_url?: string
}

/**
 * Admin view "/admin/stock-bilder": searches Openverse (CC-licensed,
 * commercial use) and imports a picked image into the media collection
 * via the /api/stock-import endpoint (attribution stored in alt/caption).
 */
export const StockImagesView: React.FC = () => {
  const { config } = useConfig()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<OpenverseResult[]>([])
  const [status, setStatus] = useState<string | null>(null)
  const [searching, setSearching] = useState(false)
  const [importing, setImporting] = useState<string | null>(null)

  const search = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return
    setSearching(true)
    setStatus(null)
    try {
      const res = await fetch(
        `https://api.openverse.org/v1/images/?q=${encodeURIComponent(query)}&license_type=commercial&page_size=20`,
      )
      if (!res.ok) throw new Error(`Openverse: ${res.status}`)
      const data = await res.json()
      setResults(data.results ?? [])
      if (!data.results?.length) setStatus('Keine Ergebnisse.')
    } catch (err) {
      setStatus(`Suche fehlgeschlagen: ${err instanceof Error ? err.message : 'Fehler'}`)
    } finally {
      setSearching(false)
    }
  }

  const importImage = async (result: OpenverseResult) => {
    setImporting(result.id)
    setStatus(null)
    try {
      const res = await fetch(`${config.routes.api}/stock-import`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: result.url,
          title: result.title,
          creator: result.creator,
          license: `CC ${result.license.toUpperCase()}${result.license_version ? ` ${result.license_version}` : ''}`,
          licenseUrl: result.license_url,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error ?? `${res.status}`)
      setStatus(`„${result.title ?? 'Bild'}" importiert (Medien-ID ${data.id}).`)
    } catch (err) {
      setStatus(`Import fehlgeschlagen: ${err instanceof Error ? err.message : 'Fehler'}`)
    } finally {
      setImporting(null)
    }
  }

  return (
    <div className="gutter--left gutter--right" style={{ paddingTop: 'calc(var(--base) * 2)' }}>
      <h1>Stock-Bilder</h1>
      <p style={{ maxWidth: 640 }}>
        Suche in <a href="https://openverse.org" rel="noreferrer" target="_blank">Openverse</a>{' '}
        (frei lizenzierte Bilder, kommerzielle Nutzung erlaubt). „Importieren" lädt das Bild in die
        Medien-Bibliothek; Urheber und Lizenz werden automatisch in der Bildunterschrift
        hinterlegt — diese Attribution muss bei Verwendung sichtbar bleiben.
      </p>

      <form onSubmit={search} style={{ display: 'flex', gap: 8, margin: 'calc(var(--base)) 0' }}>
        <input
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Suchbegriff, z.B. office team"
          style={{ flex: 1, maxWidth: 420, padding: '8px 12px' }}
          type="search"
          value={query}
        />
        <button className="btn btn--style-primary btn--size-medium" disabled={searching} type="submit">
          {searching ? 'Sucht…' : 'Suchen'}
        </button>
      </form>

      {status && <p role="status">{status}</p>}

      <div
        style={{
          display: 'grid',
          gap: 16,
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        }}
      >
        {results.map((result) => (
          <figure key={result.id} style={{ margin: 0 }}>
            {result.thumbnail && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                alt={result.title ?? ''}
                loading="lazy"
                src={result.thumbnail}
                style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', borderRadius: 4 }}
              />
            )}
            <figcaption style={{ fontSize: 12, marginTop: 4 }}>
              <strong>{result.title ?? 'Ohne Titel'}</strong>
              <br />
              {result.creator && <>© {result.creator} · </>}
              CC {result.license.toUpperCase()}
            </figcaption>
            <button
              className="btn btn--style-secondary btn--size-small"
              disabled={importing !== null}
              onClick={() => importImage(result)}
              type="button"
            >
              {importing === result.id ? 'Importiert…' : 'Importieren'}
            </button>
          </figure>
        ))}
      </div>
    </div>
  )
}
