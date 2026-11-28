import { spawn } from 'child_process'
import crypto from 'crypto'
import fs from 'fs'
import os from 'os'
import path from 'path'
import axios from 'axios'
import ffmpegPath from 'ffmpeg-static'

export const QUALITY_PRESETS = {
  '480p': {
    id: '480p',
    label: '480p',
    tag: 'Data Saver',
    shortSide: 480,
    videoBitrate: '320k',
    maxrate: '420k',
    bufsize: '840k',
    audioArgs: ['-c:a', 'aac', '-b:a', '64k', '-ac', '2'],
    estimatedTotalKbps: 390,
  },
  '720p': {
    id: '720p',
    label: '720p',
    tag: 'HD',
    shortSide: 720,
    videoBitrate: '680k',
    maxrate: '880k',
    bufsize: '1760k',
    audioArgs: ['-c:a', 'copy'],
    estimatedTotalKbps: 810,
  },
  '1080p': {
    id: '1080p',
    label: '1080p',
    tag: 'Full HD',
    shortSide: 1080,
    videoBitrate: '1400k',
    maxrate: '1850k',
    bufsize: '3700k',
    audioArgs: ['-c:a', 'copy'],
    estimatedTotalKbps: 1530,
  },
}

export function isValidQuality(quality) {
  return Boolean(quality && Object.prototype.hasOwnProperty.call(QUALITY_PRESETS, quality))
}

async function safeUnlink(filePath) {
  if (!filePath) return
  try {
    await fs.promises.unlink(filePath)
  } catch {
    // Ignore cleanup errors for already-removed temp files
  }
}

async function downloadToFile(url, destPath, headerAttempts) {
  let lastError = null

  for (const headers of headerAttempts) {
    try {
      const response = await axios({
        method: 'GET',
        url,
        headers,
        timeout: 30000,
        responseType: 'stream',
        maxRedirects: 5,
        validateStatus: () => true,
      })

      if (response.status >= 400) {
        response.data?.destroy?.()
        throw new Error(`Upstream request failed with status ${response.status}`)
      }

      await new Promise((resolve, reject) => {
        const writer = fs.createWriteStream(destPath)
        response.data.pipe(writer)
        response.data.on('error', reject)
        writer.on('error', reject)
        writer.on('finish', resolve)
      })

      const stat = await fs.promises.stat(destPath)
      if (stat.size > 0) {
        return
      }
      throw new Error('Downloaded upstream file was empty')
    } catch (err) {
      lastError = err
      await safeUnlink(destPath)
    }
  }

  throw lastError || new Error('Failed to fetch upstream video')
}

function runFfmpegTranscode({ inputPath, outputPath, preset, onChildSpawn }) {
  return new Promise((resolve, reject) => {
    if (!ffmpegPath) {
      reject(new Error('FFmpeg binary is not available'))
      return
    }

    // Scale short side down to target without ever upscaling, keeping even dimensions for H.264
    const target = preset.shortSide
    const scaleFilter = `scale=if(gt(iw\\,ih)\\,-2\\,min(${target}\\,iw)):if(gt(iw\\,ih)\\,min(${target}\\,ih)\\,-2):flags=bilinear`

    const args = [
      '-y',
      '-hide_banner',
      '-loglevel',
      'error',
      '-i',
      inputPath,
      '-map',
      '0:v:0',
      '-map',
      '0:a?',
      '-vf',
      scaleFilter,
      '-c:v',
      'libx264',
      '-pix_fmt',
      'yuv420p',
      '-profile:v',
      'main',
      '-level',
      '4.1',
      '-preset',
      'superfast',
      '-b:v',
      preset.videoBitrate,
    ]

    if (preset.maxrate && preset.bufsize) {
      args.push('-maxrate', preset.maxrate, '-bufsize', preset.bufsize)
    }

    args.push(
      ...preset.audioArgs,
      '-movflags',
      '+faststart',
      '-threads',
      '0',
      outputPath,
    )

    const child = spawn(ffmpegPath, args, {
      stdio: ['ignore', 'ignore', 'pipe'],
      windowsHide: true,
    })

    if (typeof onChildSpawn === 'function') {
      onChildSpawn(child)
    }

    let stderrText = ''
    child.stderr.on('data', (chunk) => {
      stderrText += chunk.toString('utf8')
    })

    child.on('error', (err) => {
      reject(err)
    })

    child.on('close', (code) => {
      if (code === 0) {
        resolve()
      } else {
        reject(new Error(stderrText.trim() || `FFmpeg exited with code ${code}`))
      }
    })
  })
}

export async function transcodeAndStreamVideo({
  url,
  quality,
  headerAttempts,
  req,
  res,
}) {
  const preset = QUALITY_PRESETS[quality]
  if (!preset) {
    throw new Error(`Unsupported quality preset: ${quality}`)
  }

  const jobId = crypto.randomBytes(8).toString('hex')
  const tmpDir = os.tmpdir()
  const inputPath = path.join(tmpDir, `ttdl-in-${jobId}.mp4`)
  const outputPath = path.join(tmpDir, `ttdl-out-${jobId}.mp4`)

  let ffmpegChild = null
  let aborted = false
  let cleanedUp = false

  const cleanup = () => {
    if (cleanedUp) return
    cleanedUp = true
    safeUnlink(inputPath)
    safeUnlink(outputPath)
  }

  const handleAbort = () => {
    aborted = true
    if (ffmpegChild && !ffmpegChild.killed) {
      try {
        ffmpegChild.kill('SIGKILL')
      } catch {
        // Ignore kill error
      }
    }
    cleanup()
  }

  req.on('close', () => {
    if (!res.writableEnded) {
      handleAbort()
    }
  })

  try {
    console.log(`🎞️ Fetching source video for ${quality} H.264 encode...`)
    await downloadToFile(url, inputPath, headerAttempts)
    if (aborted) return

    console.log(`⚙️ Encoding ${quality} H.264 MP4 with FFmpeg...`)
    await runFfmpegTranscode({
      inputPath,
      outputPath,
      preset,
      onChildSpawn: (child) => {
        ffmpegChild = child
      },
    })
    if (aborted) return

    await safeUnlink(inputPath)

    const stat = await fs.promises.stat(outputPath)
    res.setHeader('Content-Type', 'video/mp4')
    res.setHeader('Content-Length', stat.size)
    res.setHeader('X-Video-Quality', quality)

    console.log(`✅ Streaming ${quality} H.264 MP4 (${stat.size} bytes) to client...`)
    const stream = fs.createReadStream(outputPath)
    stream.on('close', cleanup)
    stream.on('error', (err) => {
      console.error('Stream read error:', err.message)
      cleanup()
      if (!res.headersSent) {
        res.status(502).json({ success: false, message: 'Failed to stream encoded video.' })
      }
    })
    res.on('finish', cleanup)
    stream.pipe(res)
  } catch (err) {
    cleanup()
    throw err
  }
}
