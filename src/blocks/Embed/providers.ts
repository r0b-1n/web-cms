// Hostnames a generic iframe may load from. Extend deliberately — every
// entry can run script in a frame on our page.
export const IFRAME_ALLOWED_HOSTS: string[] = []

export type ResolvedEmbed = { src: string; kind: 'youtube' | 'vimeo' | 'maps' | 'generic' }

const YOUTUBE_ID_RE = /^[A-Za-z0-9_-]{6,15}$/
const VIMEO_ID_RE = /^\d+$/

/**
 * Resolves a user-supplied URL to a safe iframe `src`.
 *
 * Security rules:
 * - Only http(s) URLs are considered (rejects `javascript:` etc.).
 * - Hostnames are compared exactly (no substring matching), so
 *   `youtube.com.evil.com` does not pass.
 * - Known providers (YouTube, Vimeo) get a rebuilt, privacy-friendly embed
 *   URL — the raw URL is never echoed into `src` for those.
 * - Google Maps embed URLs and explicitly allow-listed generic hosts are
 *   passed through verbatim.
 * - Everything else resolves to null.
 */
export function resolveEmbed(rawUrl: string): ResolvedEmbed | null {
  let url: URL
  try {
    url = new URL(rawUrl)
  } catch {
    return null
  }

  if (url.protocol !== 'https:' && url.protocol !== 'http:') return null

  const host = url.hostname.toLowerCase()

  // YouTube
  if (host === 'youtube.com' || host === 'www.youtube.com' || host === 'm.youtube.com') {
    let id: string | null = null
    if (url.pathname === '/watch') {
      id = url.searchParams.get('v')
    } else if (url.pathname.startsWith('/shorts/')) {
      id = url.pathname.slice('/shorts/'.length).split('/')[0] || null
    } else if (url.pathname.startsWith('/embed/')) {
      id = url.pathname.slice('/embed/'.length).split('/')[0] || null
    }
    if (id && YOUTUBE_ID_RE.test(id)) {
      return { src: `https://www.youtube-nocookie.com/embed/${id}?rel=0`, kind: 'youtube' }
    }
    return null
  }

  if (host === 'youtu.be') {
    const id = url.pathname.slice(1).split('/')[0]
    if (id && YOUTUBE_ID_RE.test(id)) {
      return { src: `https://www.youtube-nocookie.com/embed/${id}?rel=0`, kind: 'youtube' }
    }
    return null
  }

  // Vimeo
  if (host === 'vimeo.com' || host === 'www.vimeo.com') {
    const id = url.pathname.slice(1).split('/')[0]
    if (id && VIMEO_ID_RE.test(id)) {
      return { src: `https://player.vimeo.com/video/${id}?dnt=1`, kind: 'vimeo' }
    }
    return null
  }

  if (host === 'player.vimeo.com') {
    if (url.pathname.startsWith('/video/')) {
      const id = url.pathname.slice('/video/'.length).split('/')[0]
      if (id && VIMEO_ID_RE.test(id)) {
        return { src: `https://player.vimeo.com/video/${id}?dnt=1`, kind: 'vimeo' }
      }
    }
    return null
  }

  // Google Maps embed — already an embed URL, pass through verbatim.
  // A non-embed maps link (e.g. /maps/place/...) returns null.
  if (host === 'www.google.com' || host === 'google.com') {
    if (url.pathname === '/maps/embed') {
      return { src: rawUrl, kind: 'maps' }
    }
    return null
  }

  // Generic allow-list (exact hostname match)
  if (IFRAME_ALLOWED_HOSTS.includes(host)) {
    return { src: rawUrl, kind: 'generic' }
  }

  return null
}
