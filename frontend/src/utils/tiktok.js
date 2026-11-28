export function extractTikTokId(url) {
  if (!url || typeof url !== 'string') return null
  const trimmed = url.trim()
  // common patterns: /video/123456, /v/123456, share links that include id
  const m = trimmed.match(/video\/(\d+)|\/v\/(\d+)|id=(\d+)/i)
  if (!m) return null
  return m[1] || m[2] || m[3] || null
}
