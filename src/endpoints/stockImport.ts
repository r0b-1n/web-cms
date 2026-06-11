import type { Endpoint } from 'payload'

import { addDataAndFileToRequest } from 'payload'

const MAX_BYTES = 15 * 1024 * 1024

const extensionByMime: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
}

/** Single-paragraph lexical richText value (for the media caption). */
const captionFromText = (text: string) => ({
  root: {
    type: 'root',
    children: [
      {
        type: 'paragraph',
        version: 1,
        children: [{ type: 'text', text, version: 1 }],
      },
    ],
    direction: null,
    format: '' as const,
    indent: 0,
    version: 1,
  },
})

/**
 * Imports a stock image from Openverse into the media collection,
 * storing license attribution in alt/caption. Used by the
 * "Stock-Bilder" admin view; any logged-in admin user may import.
 */
export const stockImport: Endpoint = {
  path: '/stock-import',
  method: 'post',
  handler: async (req) => {
    if (!req.user) {
      return Response.json({ error: 'forbidden' }, { status: 403 })
    }

    await addDataAndFileToRequest(req)
    const { creator, license, licenseUrl, title, url } = (req.data ?? {}) as {
      url?: string
      title?: string
      creator?: string
      license?: string
      licenseUrl?: string
    }

    let parsed: URL
    try {
      parsed = new URL(url ?? '')
    } catch {
      return Response.json({ error: 'invalid url' }, { status: 400 })
    }
    if (parsed.protocol !== 'https:') {
      return Response.json({ error: 'invalid url' }, { status: 400 })
    }

    const upstream = await fetch(parsed, { redirect: 'follow' })
    if (!upstream.ok) {
      return Response.json({ error: `download failed (${upstream.status})` }, { status: 502 })
    }

    const mimetype = (upstream.headers.get('content-type') ?? '').split(';')[0].trim()
    const extension = extensionByMime[mimetype]
    if (!extension) {
      return Response.json({ error: `unsupported content type: ${mimetype}` }, { status: 400 })
    }

    const buffer = Buffer.from(await upstream.arrayBuffer())
    if (buffer.byteLength > MAX_BYTES) {
      return Response.json({ error: 'file too large' }, { status: 400 })
    }

    const safeName =
      (title ?? 'stock-bild')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 60) || 'stock-bild'

    const attribution = [title, creator && `© ${creator}`, license && `Lizenz: ${license}`, licenseUrl]
      .filter(Boolean)
      .join(' — ')

    const doc = await req.payload.create({
      collection: 'media',
      data: {
        alt: title || safeName,
        caption: captionFromText(attribution),
      },
      file: {
        name: `${safeName}.${extension}`,
        data: buffer,
        mimetype,
        size: buffer.byteLength,
      },
      req,
    })

    return Response.json({ id: doc.id, filename: doc.filename })
  },
}
