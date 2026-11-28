import { useMemo, useState } from 'react'
import { FaDownload, FaMusic } from 'react-icons/fa'
import { AiOutlineLoading3Quarters } from 'react-icons/ai'
import { FiCheckCircle, FiExternalLink, FiSliders } from 'react-icons/fi'
import toast from 'react-hot-toast'
import apiClient from '../api/apiClient'
import SlideshowGallery from './SlideshowGallery'

const DEFAULT_QUALITY_META = {
  '480p': { tag: 'Data Saver', hint: 'Smallest file size' },
  '720p': { tag: 'HD', hint: 'Balanced clarity & size' },
  '1080p': { tag: 'Full HD', hint: 'Highest clarity' },
}

function sanitizeFilename(title) {
  const cleaned = (title || 'tiktok-video')
    .replace(/[<>:"/\\|?*]+/g, '')
    .trim()
    .slice(0, 50)
  return cleaned || 'tiktok-video'
}

function formatEstimatedSize(bytes) {
  if (!bytes || !Number.isFinite(bytes) || bytes <= 0) return ''
  const mb = bytes / (1024 * 1024)
  if (mb >= 1) {
    return `~${mb.toFixed(1)} MB`
  }
  return `~${Math.max(100, Math.round(bytes / 1024))} KB`
}

export default function DownloadCard({ item }) {
  const [downloadingType, setDownloadingType] = useState(null)
  const [selectedQuality, setSelectedQuality] = useState('1080p')

  const qualityOptions = useMemo(() => {
    const fallbackUrl = item?.videoUrl || item?.url || ''
    if (Array.isArray(item?.qualities) && item.qualities.length > 0) {
      return item.qualities
    }
    return [
      { id: '480p', label: '480p', tag: 'Data Saver', url: fallbackUrl, transcode: true },
      { id: '720p', label: '720p', tag: 'HD', url: fallbackUrl, transcode: true },
      { id: '1080p', label: '1080p', tag: 'Full HD', url: fallbackUrl, transcode: false },
    ]
  }, [item])

  if (item?.type === 'slideshow' && Array.isArray(item.images) && item.images.length > 0) {
    return <SlideshowGallery item={item} />
  }

  const activeQuality =
    qualityOptions.find((opt) => opt.id === selectedQuality) ||
    qualityOptions[qualityOptions.length - 1]
  const activeMeta = DEFAULT_QUALITY_META[activeQuality?.id] || {
    tag: activeQuality?.tag || 'HD',
    hint: 'MP4 video',
  }
  const estimatedSizeLabel = formatEstimatedSize(activeQuality?.estimatedSize)

  const handleDownload = async (mediaUrl, type, sourceUrl, qualityOption = null) => {
    if (downloadingType) return

    setDownloadingType(type)
    try {
      const params = new URLSearchParams({
        url: mediaUrl,
        type,
      })
      if (sourceUrl) {
        params.set('source', sourceUrl)
      }
      if (type === 'video' && qualityOption?.id) {
        params.set('quality', qualityOption.id)
        params.set('transcode', qualityOption.transcode ? '1' : '0')
      }

      const proxyUrl = `${apiClient.defaults.baseURL}/proxy-media?${params.toString()}`
      const response = await fetch(proxyUrl)

      if (!response.ok) {
        let errorMessage = 'Unable to download media right now. Please try again.'
        try {
          const errorData = await response.json()
          if (errorData?.message) {
            errorMessage = errorData.message
          }
        } catch {
          // Keep generic message when server does not return JSON
        }
        throw new Error(errorMessage)
      }

      const blob = await response.blob()
      const objectUrl = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = objectUrl

      const baseName = sanitizeFilename(item.title)
      const filename =
        type === 'audio'
          ? `${baseName}.mp3`
          : `${baseName}-${qualityOption?.id || 'hd'}.mp4`

      a.download = filename
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      window.URL.revokeObjectURL(objectUrl)
      toast.success(
        type === 'audio'
          ? 'Audio download started'
          : `${qualityOption?.label || 'HD'} video download started`,
      )
    } catch (error) {
      toast.error(error?.message || 'Download failed. Please try again.')
    } finally {
      setDownloadingType(null)
    }
  }

  return (
    <section
      aria-label="Download ready preview"
      className="mx-auto max-w-4xl rounded-2xl border border-zinc-200/90 bg-white/95 p-5 shadow-[0_2px_4px_rgba(0,0,0,0.03),0_18px_40px_-18px_rgba(24,24,27,0.14)] backdrop-blur-xl transition-colors duration-300 sm:p-6 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-2xl dark:shadow-black/50"
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-stretch">
        <div className="relative h-64 w-full shrink-0 overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-100 sm:h-auto sm:w-48 md:w-52 dark:border-white/10 dark:bg-zinc-900">
          <img
            src={item.thumbnail}
            alt={item.title || 'TikTok video thumbnail'}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <span className="absolute top-3 left-3 inline-flex items-center rounded-md border border-white/20 bg-zinc-950/75 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-md">
            {activeQuality?.label || 'HD'} MP4
          </span>
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-500/25 bg-teal-500/10 px-3 py-1 text-xs font-semibold text-teal-700 dark:border-[#00F2EA]/25 dark:bg-[#00F2EA]/10 dark:font-medium dark:text-[#00F2EA]">
                <FiCheckCircle size={13} />
                Ready to Download
              </span>
              <span className="inline-flex items-center rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
                No Watermark
              </span>
              <span className="inline-flex items-center rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
                H.264 MP4
              </span>
            </div>

            <h2 className="line-clamp-2 text-xl font-semibold tracking-tight text-zinc-950 sm:text-2xl dark:text-white">
              {item.title}
            </h2>

            {item.url && (
              <p className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                <FiExternalLink size={12} className="shrink-0 text-zinc-400 dark:text-zinc-500" />
                <span className="truncate">{item.url}</span>
              </p>
            )}
          </div>

          {/* Sleek Video Quality Selector (480p - 1080p) */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-medium text-zinc-700 dark:text-zinc-300">
                <FiSliders size={13} className="text-teal-600 dark:text-[#00F2EA]" />
                Video Quality
              </span>
              <span className="text-zinc-500 dark:text-zinc-400">
                {estimatedSizeLabel ? `${estimatedSizeLabel} · ` : ''}
                {activeMeta.hint}
              </span>
            </div>

            <div
              role="radiogroup"
              aria-label="Select video download quality"
              className="grid grid-cols-3 gap-1.5 rounded-xl border border-zinc-200/80 bg-zinc-100/80 p-1 dark:border-white/10 dark:bg-white/[0.04]"
            >
              {qualityOptions.map((option) => {
                const isSelected = option.id === activeQuality?.id
                const meta = DEFAULT_QUALITY_META[option.id]
                const tag = option.tag || meta?.tag || ''

                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    disabled={Boolean(downloadingType)}
                    onClick={() => setSelectedQuality(option.id)}
                    className={`flex cursor-pointer flex-col items-center justify-center rounded-lg px-2 py-2 text-center transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60 ${
                      isSelected
                        ? 'bg-white text-zinc-950 shadow-sm ring-1 ring-zinc-200/90 dark:bg-white/[0.12] dark:text-white dark:shadow-[0_0_20px_-6px_rgba(0,242,234,0.35)] dark:ring-1 dark:ring-[#00F2EA]/45'
                        : 'text-zinc-600 hover:bg-white/60 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.05] dark:hover:text-zinc-200'
                    }`}
                  >
                    <span className="text-sm font-semibold leading-tight">{option.label}</span>
                    {tag && (
                      <span
                        className={`mt-0.5 text-[10px] font-medium leading-tight ${
                          isSelected
                            ? 'text-teal-600 dark:text-[#00F2EA]'
                            : 'text-zinc-500 dark:text-zinc-500'
                        }`}
                      >
                        {tag}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              disabled={Boolean(downloadingType)}
              onClick={() =>
                handleDownload(
                  activeQuality?.url || item.videoUrl || item.url,
                  'video',
                  item.url,
                  activeQuality,
                )
              }
              className="inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-zinc-950 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-zinc-950/15 transition-all duration-200 hover:bg-zinc-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-gradient-to-r dark:from-[#00F2EA] dark:to-[#FF0050] dark:text-zinc-950 dark:shadow-[#00F2EA]/15 dark:hover:brightness-110"
            >
              {downloadingType === 'video' ? (
                <>
                  <AiOutlineLoading3Quarters className="animate-spin" size={15} />
                  Preparing {activeQuality?.label || 'HD'} MP4...
                </>
              ) : (
                <>
                  <FaDownload size={14} />
                  Download {activeQuality?.label || 'HD'} MP4
                </>
              )}
            </button>

            <button
              type="button"
              disabled={Boolean(downloadingType)}
              onClick={() => handleDownload(item.audioUrl || item.url, 'audio', item.url)}
              className="inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-zinc-200 bg-zinc-50 px-5 py-3.5 text-sm font-semibold text-zinc-900 transition-all duration-200 hover:border-teal-500/40 hover:bg-teal-50/70 hover:text-teal-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/15 dark:bg-white/[0.05] dark:text-white dark:hover:border-[#00F2EA]/40 dark:hover:bg-white/[0.09] dark:hover:text-[#00F2EA]"
            >
              {downloadingType === 'audio' ? (
                <>
                  <AiOutlineLoading3Quarters className="animate-spin" size={15} />
                  Extracting MP3...
                </>
              ) : (
                <>
                  <FaMusic size={14} />
                  Download MP3 Audio
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
