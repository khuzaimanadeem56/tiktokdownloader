export function validateTikTokUrl(url) {
  if (!url) return false
  const trimmed = url.trim()
  const regex = /^(https?:\/\/)?((www|m|vm|vt)\.)?(tiktok\.com|tiktokcdn\.com)\/.+$/i
  return regex.test(trimmed)
}
