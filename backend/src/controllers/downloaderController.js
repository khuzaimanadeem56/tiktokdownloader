import axios from 'axios'
import util from 'util'
import ytdlp from 'yt-dlp-exec'
import { getTikTokMedia } from '../services/tiktokService.js'
import { isValidQuality, transcodeAndStreamVideo } from '../utils/videoProcessor.js'

const tiktokUrlRegex = /^(https?:\/\/)?((www|m|vm|vt)\.)?(tiktok\.com|tiktokcdn\.com)\/.+$/i

const allowedMediaHosts = [
  'tiktok.com',
  'tiktokcdn.com',
  'tiktokcdn-us.com',
  'tiktokcdn-eu.com',
  'tiktokcdn-in.com',
  'tiktokv.com',
  'tikwm.com',
  'muscdn.com',
  'byteoversea.com',
  'ibytedtos.com',
  'ibyteimg.com',
  'byteimg.com',
  'douyin.com',
]

function isAllowedMediaUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl)
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return false
    }
    const host = parsed.hostname.toLowerCase()
    return allowedMediaHosts.some((domain) => host === domain || host.endsWith(`.${domain}`))
  } catch {
    return false
  }
}

export async function downloadVideo(req, res, next) {
  try {
    const { url } = req.body
    console.log('POST /api/download received URL:', url)

    if (!url || typeof url !== 'string' || !url.trim()) {
      return res.status(400).json({ success: false, message: 'Please enter a TikTok video URL.' })
    }

    const trimmedUrl = url.trim()

    if (!tiktokUrlRegex.test(trimmedUrl)) {
      return res.status(400).json({ success: false, message: 'Please provide a valid TikTok video URL.' })
    }

    const media = await getTikTokMedia(trimmedUrl)
    console.log('TikTok media resolved:', media.type, media.title)

    return res.status(200).json({
      success: true,
      type: media.type || 'video',
      url: trimmedUrl,
      title: media.title,
      thumbnail: media.thumbnail,
      videoUrl: media.videoUrl || '',
      audioUrl: media.audioUrl || '',
      images: Array.isArray(media.images) ? media.images : [],
      qualities: Array.isArray(media.qualities) ? media.qualities : [],
    })
  } catch (error) {
    next(error)
  }
}

export async function proxyMedia(req, res, next) {
  try {
    const { url, type, source, quality, transcode } = req.query

    if (!url) {
      return res.status(400).json({ success: false, message: 'Media URL is required' })
    }

    const decodedUrl = /^https?%3A/i.test(url) ? decodeURIComponent(url) : url
    const decodedSource = source
      ? /^https?%3A/i.test(source)
        ? decodeURIComponent(source)
        : source
      : decodedUrl
    console.log('📥 Proxy request - Type:', type, quality ? `Quality: ${quality}` : '')
    console.log('📌 URL:', decodedUrl)
    console.log('📌 Source:', decodedSource)

    if (!isAllowedMediaUrl(decodedUrl)) {
      return res.status(400).json({ success: false, message: 'Invalid media source.' })
    }

    const baseHeaders = {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      Accept: '*/*',
      'Accept-Language': 'en-US,en;q=0.9',
    }

    const headerAttempts = [
      baseHeaders,
      {
        ...baseHeaders,
        Referer: 'https://www.tiktok.com/',
        Origin: 'https://www.tiktok.com',
      },
    ]

    const shouldTranscode =
      type === 'video' &&
      isValidQuality(quality) &&
      transcode !== '0' &&
      (transcode === '1' || quality === '480p' || quality === '720p')

    if (shouldTranscode) {
      try {
        await transcodeAndStreamVideo({
          url: decodedUrl,
          quality,
          headerAttempts,
          req,
          res,
        })
        return
      } catch (transcodeError) {
        console.warn(
          `⚠️ FFmpeg ${quality} transcode failed, falling back to direct stream:`,
          transcodeError.message,
        )
        if (res.headersSent) {
          return
        }
      }
    }

    for (const headers of headerAttempts) {
      try {
        console.log('🔗 Fetching media stream...')
        const response = await axios({
          method: 'GET',
          url: decodedUrl,
          headers,
          timeout: 30000,
          responseType: 'stream',
          maxRedirects: 5,
          validateStatus: () => true,
        })

        if (response.status >= 400) {
          response.data?.destroy?.()
          throw Object.assign(new Error(`Upstream request failed with status ${response.status}`), {
            response,
          })
        }

        const fallbackContentType =
          type === 'image' ? 'image/jpeg' : type === 'audio' ? 'audio/mpeg' : 'video/mp4'
        const contentType = response.headers['content-type'] || fallbackContentType
        const contentLength = response.headers['content-length']

        res.setHeader('Content-Type', contentType)
        if (contentLength) {
          res.setHeader('Content-Length', contentLength)
        }
        console.log('✅ Streaming media to client...')
        response.data.pipe(res)
        return
      } catch (proxyError) {
        console.warn('⚠️ Direct proxy attempt failed:', proxyError.message)
      }
    }

    if (type === 'image') {
      return res.status(502).json({
        success: false,
        message: 'Unable to download image right now. Please try again.',
      })
    }

    const ytdlpArgs = {
      quiet: true,
      noWarnings: true,
      noCheckCertificate: true,
      output: '-',
    }

    if (type === 'audio') {
      ytdlpArgs.format = 'bestaudio'
    } else {
      ytdlpArgs.format =
        'bv*[vcodec^=avc1]+ba[ext=m4a]/bv*[vcodec=h264]+ba[ext=m4a]/b[vcodec^=avc1]/b[vcodec=h264]/b[ext=mp4][vcodec!*=hevc][vcodec!*=h265][vcodec!*=hvc1][vcodec!*=hev1][vcodec!*=bytevc]/b[ext=mp4]/best'
      ytdlpArgs.mergeOutputFormat = 'mp4'
    }

    if (!isAllowedMediaUrl(decodedSource)) {
      return res.status(400).json({ success: false, message: 'Invalid media source.' })
    }

    console.log('🎬 Using yt-dlp fallback for download')
    const child = ytdlp.exec(decodedSource, ytdlpArgs, { stdio: ['ignore', 'pipe', 'pipe'] })

    res.setHeader('Content-Type', type === 'audio' ? 'audio/mpeg' : 'video/mp4')
    res.setHeader('Cache-Control', 'no-cache')

    child.stderr.on('data', (chunk) => {
      console.warn('yt-dlp:', chunk.toString('utf8'))
    })

    child.on('error', (err) => {
      console.error('yt-dlp spawn error:', err.message)
      if (!res.headersSent) {
        res.status(500).json({ success: false, message: 'yt-dlp failed to start' })
      }
    })

    child.on('close', (code) => {
      if (code !== 0) {
        console.error('yt-dlp exited with code', code)
      }
    })

    child.stdout.pipe(res)
  } catch (error) {
    const responseData = error.response?.data
    const safeData = typeof responseData === 'string'
      ? responseData
      : responseData instanceof Buffer
      ? responseData.toString('utf8')
      : util.inspect(responseData, { depth: 2 })

    console.error('❌ Proxy error:', error.message)
    console.error('Status:', error.response?.status)
    console.error('Data:', safeData || 'N/A')

    if (!res.headersSent) {
      res.status(502).json({
        success: false,
        message: 'Unable to download media right now. Please try again.',
      })
    }
  }
}
