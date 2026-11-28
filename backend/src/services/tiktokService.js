import axios from 'axios'
import ytdlp from 'yt-dlp-exec'

const TIKWM_API_URL = 'https://www.tikwm.com/api/'
const TIKWM_ORIGIN = 'https://www.tikwm.com'
const BROWSER_USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
const PROBE_CHUNK_BYTES = 131072

function createServiceError(message, statusCode = 502) {
  const err = new Error(message)
  err.statusCode = statusCode
  err.isOperational = true
  return err
}

function classifyMp4CodecFromBuffer(buffer) {
  if (!buffer || buffer.length === 0) return 'unknown'

  const hasAvc =
    buffer.includes('avcC') || buffer.includes('avc1') || buffer.includes('avc3')
  const hasHevc =
    buffer.includes('hvcC') || buffer.includes('hvc1') || buffer.includes('hev1')
  const hasAv1 = buffer.includes('av1C') || buffer.includes('av01')

  if (hasAvc && !hasHevc) return 'avc'
  if (hasHevc && !hasAvc) return 'hevc'
  if (hasAv1 && !hasAvc) return 'av1'
  if (hasAvc) return 'avc'
  return 'unknown'
}

async function fetchByteRange(url, start, end) {
  const response = await axios.get(url, {
    headers: {
      'User-Agent': BROWSER_USER_AGENT,
      Accept: '*/*',
      Range: `bytes=${start}-${end}`,
    },
    responseType: 'arraybuffer',
    timeout: 2500,
    maxRedirects: 5,
    validateStatus: () => true,
  })

  if (response.status !== 200 && response.status !== 206) {
    return null
  }

  return {
    buffer: Buffer.from(response.data),
    contentRange: response.headers['content-range'] || '',
  }
}

function parseMp4DimensionsFromBuffer(buffer) {
  if (!buffer || buffer.length < 100) return { width: 0, height: 0 }

  let bestWidth = 0
  let bestHeight = 0
  let searchOffset = 0

  while (searchOffset < buffer.length - 100) {
    const idx = buffer.indexOf('tkhd', searchOffset)
    if (idx === -1 || idx < 4) break

    const boxStart = idx - 4
    const version = buffer[boxStart + 8]
    const widthOffset = version === 1 ? boxStart + 8 + 88 : boxStart + 8 + 76
    const heightOffset = widthOffset + 4

    if (heightOffset + 4 <= buffer.length) {
      const width = buffer.readUInt32BE(widthOffset) >>> 16
      const height = buffer.readUInt32BE(heightOffset) >>> 16

      if (width >= 100 && width <= 8192 && height >= 100 && height <= 8192) {
        if (width * height > bestWidth * bestHeight) {
          bestWidth = width
          bestHeight = height
        }
      }
    }

    searchOffset = idx + 4
  }

  return { width: bestWidth, height: bestHeight }
}

async function probeMp4VideoInfo(url) {
  const empty = { codec: 'unknown', width: 0, height: 0, shortSide: 0 }
  if (!url || !/^https?:\/\//i.test(url)) return empty

  try {
    const head = await fetchByteRange(url, 0, PROBE_CHUNK_BYTES - 1)
    if (!head) return empty

    let codec = classifyMp4CodecFromBuffer(head.buffer)
    let dims = parseMp4DimensionsFromBuffer(head.buffer)

    // Some MP4 files place the `moov` atom at the end of the file.
    if ((codec === 'unknown' || dims.width === 0) && !head.buffer.includes('moov') && head.contentRange) {
      const totalMatch = head.contentRange.match(/\/(\d+)$/)
      const totalSize = totalMatch ? Number(totalMatch[1]) : 0
      if (totalSize > PROBE_CHUNK_BYTES) {
        const tailStart = Math.max(0, totalSize - PROBE_CHUNK_BYTES)
        const tail = await fetchByteRange(url, tailStart, totalSize - 1)
        if (tail) {
          if (codec === 'unknown') codec = classifyMp4CodecFromBuffer(tail.buffer)
          if (dims.width === 0) dims = parseMp4DimensionsFromBuffer(tail.buffer)
        }
      }
    }

    return {
      codec,
      width: dims.width,
      height: dims.height,
      shortSide: dims.width && dims.height ? Math.min(dims.width, dims.height) : 0,
    }
  } catch (err) {
    console.warn('MP4 probe skipped:', err.message)
    return empty
  }
}

function isUrlHintHevc(url) {
  return /hevc|h265|hvc1|hev1|bytevc1|bytevc2/i.test(url || '')
}

function buildQualityOptions({ probed, fallbackUrl, info }) {
  const safeProbed = Array.isArray(probed) ? probed : []
  const avcCandidates = safeProbed.filter((item) => item.codec === 'avc')
  const highestSource =
    [...safeProbed].sort((a, b) => (b.shortSide || 0) - (a.shortSide || 0))[0] || null
  const bestAvc =
    avcCandidates.sort((a, b) => (b.shortSide || 0) - (a.shortSide || 0))[0] || null

  const baseSourceUrl = highestSource?.url || fallbackUrl
  const baseAvcUrl = bestAvc?.url || fallbackUrl

  const rawSize = Number(info?.size) || Number(info?.hd_size) || 0
  const durationSec = Number(info?.duration) || 0
  const maxNativeShortSide = highestSource?.shortSide || 0

  const estimateEncodedBytes = (totalKbps, fallbackFactor) => {
    if (durationSec > 0) {
      return Math.max(120000, Math.round((durationSec * totalKbps * 1000) / 8))
    }
    return rawSize ? Math.max(120000, Math.round(rawSize * fallbackFactor)) : null
  }

  const tiers = [
    { id: '480p', label: '480p', tag: 'Data Saver', targetShortSide: 480, totalKbps: 390, factor: 0.4 },
    { id: '720p', label: '720p', tag: 'HD', targetShortSide: 720, totalKbps: 810, factor: 0.72 },
    { id: '1080p', label: '1080p', tag: 'Full HD', targetShortSide: 1080, totalKbps: 1530, factor: 1.15 },
  ]

  return tiers.map((tier) => {
    // Check if an existing native H.264 stream already closely matches this target quality
    const exactAvcMatch = avcCandidates.find((item) => {
      if (!item.shortSide) return false
      if (tier.id === '1080p') {
        // Direct stream for 1080p if this H.264 stream is already the highest available resolution
        return item.shortSide >= Math.max(960, maxNativeShortSide)
      }
      if (tier.id === '720p') {
        return item.shortSide >= 680 && item.shortSide <= 760
      }
      return item.shortSide <= 480
    })

    if (exactAvcMatch) {
      const exactSize =
        exactAvcMatch.label === 'hdplay'
          ? Number(info?.hd_size) || rawSize
          : Number(info?.size) || rawSize
      return {
        id: tier.id,
        label: tier.label,
        tag: tier.tag,
        url: exactAvcMatch.url,
        transcode: false,
        estimatedSize: exactSize || null,
      }
    }

    // For 1080p: if the highest source is higher-res (e.g. 1080p HEVC), transcode it to 1080p H.264.
    // If no stream exceeds the native H.264 stream, stream the native H.264 directly (no needless upscaling).
    if (tier.id === '1080p') {
      const hasHigherResNonAvc =
        highestSource &&
        highestSource.codec !== 'avc' &&
        (!bestAvc || (highestSource.shortSide || 0) > (bestAvc.shortSide || 0))

      if (hasHigherResNonAvc) {
        return {
          id: tier.id,
          label: tier.label,
          tag: tier.tag,
          url: highestSource.url,
          transcode: true,
          estimatedSize: estimateEncodedBytes(tier.totalKbps, tier.factor),
        }
      }

      return {
        id: tier.id,
        label: tier.label,
        tag: tier.tag,
        url: baseAvcUrl,
        transcode: false,
        estimatedSize: Number(info?.size) || rawSize || null,
      }
    }

    // For 480p and 720p: pick highest-resolution input so downscaling stays sharp, transcode via FFmpeg
    const sourceForScale =
      tier.id === '720p' && highestSource && (highestSource.shortSide || 0) >= 720
        ? highestSource.url
        : baseAvcUrl || baseSourceUrl

    return {
      id: tier.id,
      label: tier.label,
      tag: tier.tag,
      url: sourceForScale,
      transcode: true,
      estimatedSize: estimateEncodedBytes(tier.totalKbps, tier.factor),
    }
  })
}

async function selectBestH264VideoUrl(info) {
  const hdPlayUrl = resolveTikWmUrl(info.hdplay || '')
  const playUrl = resolveTikWmUrl(info.play || '')
  const wmPlayUrl = resolveTikWmUrl(info.wmplay || '')

  // Inspect optional bit_rate list if returned by a TikTok API payload
  const bitRateH264Candidates = []
  if (Array.isArray(info.bit_rate)) {
    const h264Entries = info.bit_rate
      .filter((item) => {
        if (!item || typeof item !== 'object') return false
        const isHevcFlag = item.is_h265 === 1 || item.is_bytevc1 === 1 || item.codec_type === 1
        const gearName = String(item.gear_name || '')
        return !isHevcFlag && !/bytevc|h265|hevc/i.test(gearName)
      })
      .sort((a, b) => (b.bit_rate || 0) - (a.bit_rate || 0))

    for (const entry of h264Entries) {
      const candidate = resolveTikWmUrl(entry.play_addr?.url_list?.[0] || entry.url || '')
      if (candidate && !bitRateH264Candidates.includes(candidate)) {
        bitRateH264Candidates.push(candidate)
      }
    }
  }

  const watermarkFreeCandidates = []
  const addCandidate = (label, url) => {
    if (url && !watermarkFreeCandidates.some((item) => item.url === url)) {
      watermarkFreeCandidates.push({ label, url })
    }
  }

  if (hdPlayUrl) addCandidate('hdplay', hdPlayUrl)
  for (const brUrl of bitRateH264Candidates) {
    addCandidate('bit_rate_h264', brUrl)
  }
  if (playUrl) addCandidate('play', playUrl)

  if (watermarkFreeCandidates.length === 0) {
    return {
      videoUrl: wmPlayUrl,
      codec: 'unknown',
      sourceLabel: wmPlayUrl ? 'wmplay' : 'none',
      qualities: wmPlayUrl
        ? buildQualityOptions({ probed: [], fallbackUrl: wmPlayUrl, info })
        : [],
    }
  }

  // Probe watermark-free candidates in parallel (only first ~128KB per candidate)
  const probed = await Promise.all(
    watermarkFreeCandidates.map(async (candidate) => {
      const infoProbe = await probeMp4VideoInfo(candidate.url)
      return {
        ...candidate,
        ...infoProbe,
        codec: isUrlHintHevc(candidate.url) ? 'hevc' : infoProbe.codec,
      }
    }),
  )

  console.log(
    'TikWM video stream candidates:',
    probed
      .map((item) => `${item.label}:${item.codec}${item.shortSide ? `(${item.width}x${item.height})` : ''}`)
      .join(', '),
  )

  // 1. Prefer verified H.264 (AVC) in highest-quality order (hdplay -> bit_rate -> play)
  const verifiedAvc = probed.find((item) => item.codec === 'avc')
  let chosen = verifiedAvc

  // 2. Avoid confirmed HEVC/AV1 streams; prefer standard `play` if non-HEVC
  if (!chosen) {
    chosen = probed.find(
      (item) => item.label === 'play' && item.codec !== 'hevc' && item.codec !== 'av1',
    )
  }

  if (!chosen) {
    chosen = probed.find((item) => item.codec !== 'hevc' && item.codec !== 'av1')
  }

  // 3. Fallback: if only HEVC/AV1 streams exist, keep the highest-quality stream so downloads never fail
  if (!chosen) {
    chosen = probed[0]
  }

  const qualities = buildQualityOptions({
    probed,
    fallbackUrl: chosen.url,
    info,
  })

  return {
    videoUrl: chosen.url,
    codec: chosen.codec,
    sourceLabel: chosen.label,
    qualities,
  }
}

function normalizeUrl(url) {
  if (typeof url !== 'string') return url
  let cleaned = url.trim().split('?')[0].split('#')[0]
  if (cleaned && !/^https?:\/\//i.test(cleaned)) {
    cleaned = `https://${cleaned}`
  }
  return cleaned
}

function resolveTikWmUrl(value) {
  if (!value || typeof value !== 'string') return ''
  if (/^https?:\/\//i.test(value)) return value
  if (value.startsWith('/')) return `${TIKWM_ORIGIN}${value}`
  return value
}

function mapExtractionError(error) {
  const rawMessage = [
    error?.response?.data?.msg,
    error?.response?.data?.message,
    error?.stderr,
    error?.shortMessage,
    error?.message,
  ]
    .filter(Boolean)
    .join(' ')

  if (
    /url parsing is failed|unable to extract|not found|404|unavailable|private|deleted|10204|doesn't exist|missing id/i.test(
      rawMessage,
    )
  ) {
    return createServiceError(
      'This TikTok video could not be found. Please check that the link is complete and the video is public.',
      404,
    )
  }

  if (
    /_solve_challenge|unexpected response from webpage|captcha|verify|blocked|403|429|rate limit/i.test(
      rawMessage,
    )
  ) {
    return createServiceError(
      'TikTok temporarily blocked automated access for this link. Please make sure the video URL is complete and public, or try again later.',
      503,
    )
  }

  if (/unsupported url|not a valid url/i.test(rawMessage)) {
    return createServiceError('Please enter a valid public TikTok video link.', 400)
  }

  if (/timeout|etimedout|econnreset|enotfound/i.test(rawMessage)) {
    return createServiceError(
      'The request timed out while contacting TikTok. Please try again in a moment.',
      504,
    )
  }

  return createServiceError(
    'Unable to fetch this TikTok video right now. Please verify the link and try again.',
    502,
  )
}

function extractSlideshowImages(info) {
  const urls = []

  const pushUrl = (candidate) => {
    const resolved = resolveTikWmUrl(candidate)
    if (resolved && !urls.includes(resolved)) {
      urls.push(resolved)
    }
  }

  if (Array.isArray(info.images) && info.images.length > 0) {
    for (const entry of info.images) {
      if (typeof entry === 'string') {
        pushUrl(entry)
      } else if (entry && typeof entry === 'object') {
        pushUrl(
          entry.url ||
            entry.display_image?.url_list?.[0] ||
            entry.url_list?.[0] ||
            entry.thumbnail?.url_list?.[0] ||
            '',
        )
      }
    }
  }

  if (urls.length === 0 && Array.isArray(info.image_post_info?.images)) {
    for (const entry of info.image_post_info.images) {
      if (entry && typeof entry === 'object') {
        pushUrl(
          entry.display_image?.url_list?.[0] ||
            entry.owner_watermark_image?.url_list?.[0] ||
            entry.thumbnail?.url_list?.[0] ||
            '',
        )
      }
    }
  }

  return urls
}

async function parseTikWmResponse(payload) {
  const info = payload?.data
  if (!info || typeof info !== 'object') return null

  const images = extractSlideshowImages(info)
  const thumbnail = resolveTikWmUrl(
    info.cover || info.origin_cover || info.ai_dynamic_cover || images[0] || '',
  )
  const audioUrl = resolveTikWmUrl(info.music || info.music_info?.play || '')

  if (images.length > 0) {
    const title =
      (typeof info.title === 'string' && info.title.trim()) || 'TikTok Photo Slideshow'
    const fallbackAudio = resolveTikWmUrl(info.play || '')
    const resolvedAudio =
      audioUrl || (fallbackAudio && /\.mp3|audio|music/i.test(fallbackAudio) ? fallbackAudio : '')

    return {
      type: 'slideshow',
      title,
      thumbnail: thumbnail || images[0],
      images,
      videoUrl: '',
      audioUrl: resolvedAudio,
    }
  }

  const title = (typeof info.title === 'string' && info.title.trim()) || 'TikTok Video'
  const selected = await selectBestH264VideoUrl(info)

  if (!selected.videoUrl) return null

  console.log(
    `Selected TikWM video stream: ${selected.sourceLabel} (codec: ${selected.codec})`,
  )

  return {
    type: 'video',
    title,
    thumbnail,
    images: [],
    videoUrl: selected.videoUrl,
    audioUrl,
    qualities: selected.qualities || [],
  }
}

async function requestTikWm(url) {
  const body = new URLSearchParams({ url, hd: '1' })
  const response = await axios.post(TIKWM_API_URL, body.toString(), {
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Accept: 'application/json',
      'User-Agent': BROWSER_USER_AGENT,
    },
    timeout: 12000,
  })

  const payload = response?.data
  if (!payload || typeof payload !== 'object') {
    throw new Error('Empty TikWM response')
  }

  if (payload.code !== 0) {
    throw new Error(payload.msg || 'TikWM lookup failed')
  }

  const parsed = await parseTikWmResponse(payload)
  if (!parsed) {
    throw new Error('TikWM returned no downloadable video link')
  }

  return parsed
}

async function extractWithYtDlp(url) {
  const info = await ytdlp(url, {
    dumpSingleJson: true,
    noWarnings: true,
    skipDownload: true,
    quiet: true,
    noCheckCertificate: true,
  })

  if (!info || typeof info !== 'object') {
    throw new Error('yt-dlp returned invalid metadata')
  }

  const thumbnail =
    info.thumbnail ||
    (Array.isArray(info.thumbnails) && info.thumbnails.reverse()[0]?.url) ||
    ''
  const title = info.title || 'TikTok Video'

  let videoUrl = ''
  let audioUrl = ''

  if (Array.isArray(info.formats) && info.formats.length) {
    const getCodecPriority = (format) => {
      const vcodec = String(format.vcodec || '').toLowerCase()
      const formatHint = `${format.format_id || ''} ${format.format_note || ''} ${format.format || ''}`.toLowerCase()

      if (/^(avc1|avc3|h264|h\.264)/.test(vcodec) || /\bh264\b|\bavc1\b/.test(formatHint)) {
        return 3 // Best: H.264 / AVC (universal Windows/macOS/mobile compatibility)
      }
      if (/hev1|hvc1|hevc|h265|h\.265|bytevc1|bytevc2|av01/.test(vcodec) || /bytevc|hevc|h265/.test(formatHint)) {
        return 0 // Lowest: HEVC / ByteVC1 / AV1 (fallback only)
      }
      return 1
    }

    const isNoWatermark = (format) =>
      !/watermark/i.test(`${format.format_id || ''} ${format.format_note || ''} ${format.format || ''}`)

    const hasAudioTrack = (format) => Boolean(format.acodec && format.acodec !== 'none')
    const isMp4Ext = (format) => /^(mp4|m4v)$/i.test(format.ext || '')

    const videoFormats = info.formats
      .filter((format) => format.url && format.vcodec && format.vcodec !== 'none')
      .sort((a, b) => {
        const audioDiff = Number(hasAudioTrack(b)) - Number(hasAudioTrack(a))
        if (audioDiff !== 0) return audioDiff

        const wmDiff = Number(isNoWatermark(b)) - Number(isNoWatermark(a))
        if (wmDiff !== 0) return wmDiff

        const codecDiff = getCodecPriority(b) - getCodecPriority(a)
        if (codecDiff !== 0) return codecDiff

        const extDiff = Number(isMp4Ext(b)) - Number(isMp4Ext(a))
        if (extDiff !== 0) return extDiff

        return (b.height || 0) - (a.height || 0) || (b.tbr || b.bitrate || 0) - (a.tbr || a.bitrate || 0)
      })

    videoUrl = videoFormats[0]?.url || ''

    const audioFormats = info.formats
      .filter((format) => format.url && format.vcodec === 'none' && format.acodec && format.acodec !== 'none')
      .sort((a, b) => (b.abr || 0) - (a.abr || 0))

    audioUrl = audioFormats[0]?.url || ''
  }

  if (!videoUrl && info.url && /^https?:/.test(info.url)) {
    videoUrl = info.url
  }

  if (!videoUrl) {
    throw new Error('yt-dlp did not return a downloadable video URL')
  }

  return {
    type: 'video',
    title,
    thumbnail,
    images: [],
    videoUrl,
    audioUrl,
    qualities: buildQualityOptions({ probed: [], fallbackUrl: videoUrl, info: {} }),
  }
}

export async function getTikTokMedia(url) {
  const sanitized = normalizeUrl(url)
  let primaryError = null

  try {
    return await requestTikWm(sanitized)
  } catch (error) {
    primaryError = error
    const message = error?.response?.data?.msg || error?.message || ''
    console.warn('TikWM lookup failed, falling back to yt-dlp:', message)
  }

  try {
    console.log('Falling back to yt-dlp for TikTok URL:', sanitized)
    return await extractWithYtDlp(sanitized)
  } catch (fallbackError) {
    console.error(
      'TikTok service error:',
      fallbackError.response?.data || fallbackError.stderr || fallbackError.message,
    )
    if (
      primaryError &&
      /url parsing is failed|not found|unavailable|private|deleted/i.test(primaryError.message || '')
    ) {
      throw mapExtractionError(primaryError)
    }
    throw mapExtractionError(fallbackError)
  }
}
