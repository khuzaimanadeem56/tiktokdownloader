import { useState } from 'react'
import { FaDownload, FaImages, FaMusic } from 'react-icons/fa'
import { AiOutlineLoading3Quarters } from 'react-icons/ai'
import { FiCheckCircle, FiExternalLink } from 'react-icons/fi'
import toast from 'react-hot-toast'
import apiClient from '../api/apiClient'

function sanitizeFilename(title) {
  const cleaned = (title || 'tiktok-slideshow')
    .replace(/[<>:"/\\|?*]+/g, '')
    .trim()
    .slice(0, 45)
  return cleaned || 'tiktok-slideshow'
}

function getImageExtension(contentType) {
  if (!contentType) return 'jpg'
  if (/png/i.test(contentType)) return 'png'
  if (/webp/i.test(contentType)) return 'webp'
  return 'jpg'
}

function buildProxyUrl(mediaUrl, type, sourceUrl) {
  return `${apiClient.defaults.baseURL}/proxy-media?url=${encodeURIComponent(mediaUrl)}&type=${type}${sourceUrl ? `&source=${encodeURIComponent(sourceUrl)}` : ''}`
}

function triggerBlobDownload(blob, filename) {
  const objectUrl = window.URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = objectUrl
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  window.URL.revokeObjectURL(objectUrl)
}

export default function SlideshowGallery({ item }) {
  const images = Array.isArray(item.images) ? item.images : []
  const [downloadingIndex, setDownloadingIndex] = useState(null)
  const [downloadingAllProgress, setDownloadingAllProgress] = useState(null)
  const [downloadingAudio, setDownloadingAudio] = useState(false)
  const [proxiedPreviews, setProxiedPreviews] = useState({})

  const isBusy =
    downloadingIndex !== null || downloadingAllProgress !== null || downloadingAudio

  const fetchMediaBlob = async (mediaUrl, type) => {
    const proxyUrl = buildProxyUrl(mediaUrl, type, item.url)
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

    const contentType = response.headers.get('content-type') || ''
    const blob = await response.blob()
    return { blob, contentType }
  }

  const handleDownloadImage = async (imageUrl, index) => {
    if (isBusy) return

    setDownloadingIndex(index)
    try {
      const { blob, contentType } = await fetchMediaBlob(imageUrl, 'image')
      const ext = getImageExtension(contentType)
      const baseName = sanitizeFilename(item.title)
      triggerBlobDownload(blob, `${baseName}-photo-${index + 1}.${ext}`)
      toast.success(`Photo ${index + 1} download started`)
    } catch (error) {
      toast.error(error?.message || 'Unable to download this image. Please try again.')
    } finally {
      setDownloadingIndex(null)
    }
  }

  const handleDownloadAll = async () => {
    if (isBusy || images.length === 0) return

    const baseName = sanitizeFilename(item.title)
    let savedCount = 0

    try {
      for (let i = 0; i < images.length; i += 1) {
        setDownloadingAllProgress({ current: i + 1, total: images.length })
        try {
          const { blob, contentType } = await fetchMediaBlob(images[i], 'image')
          const ext = getImageExtension(contentType)
          triggerBlobDownload(blob, `${baseName}-photo-${i + 1}.${ext}`)
          savedCount += 1
        } catch {
          // Continue with remaining images if one slide fails
        }

        if (i < images.length - 1) {
          await new Promise((resolve) => setTimeout(resolve, 350))
        }
      }

      if (savedCount === images.length) {
        toast.success(`Downloaded all ${savedCount} slideshow images`)
      } else if (savedCount > 0) {
        toast.success(`Downloaded ${savedCount} of ${images.length} images`)
      } else {
        toast.error('Could not download slideshow images. Please try again.')
      }
    } finally {
      setDownloadingAllProgress(null)
    }
  }

  const handleDownloadAudio = async () => {
    if (isBusy || !item.audioUrl) return

    setDownloadingAudio(true)
    try {
      const { blob } = await fetchMediaBlob(item.audioUrl, 'audio')
      const baseName = sanitizeFilename(item.title)
      triggerBlobDownload(blob, `${baseName}.mp3`)
      toast.success('Background MP3 download started')
    } catch (error) {
      toast.error(error?.message || 'Unable to download background audio.')
    } finally {
      setDownloadingAudio(false)
    }
  }

  const renderActionButtons = () => (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        disabled={isBusy}
        onClick={handleDownloadAll}
        className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-zinc-950/15 transition-all duration-200 hover:bg-zinc-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-gradient-to-r dark:from-[#00F2EA] dark:to-[#FF0050] dark:text-zinc-950 dark:shadow-[#00F2EA]/15 dark:hover:brightness-110"
      >
        {downloadingAllProgress ? (
          <>
            <AiOutlineLoading3Quarters className="animate-spin" size={15} />
            <span>
              Downloading {downloadingAllProgress.current}/{downloadingAllProgress.total}...
            </span>
          </>
        ) : (
          <>
            <FaDownload size={13} />
            <span>Download All Images ({images.length})</span>
          </>
        )}
      </button>

      {item.audioUrl && (
        <button
          type="button"
          disabled={isBusy}
          onClick={handleDownloadAudio}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-5 py-3 text-sm font-semibold text-zinc-900 transition-all duration-200 hover:border-teal-500/40 hover:bg-teal-50/70 hover:text-teal-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/15 dark:bg-white/[0.05] dark:text-white dark:hover:border-[#00F2EA]/40 dark:hover:bg-white/[0.09] dark:hover:text-[#00F2EA]"
        >
          {downloadingAudio ? (
            <>
              <AiOutlineLoading3Quarters className="animate-spin" size={15} />
              <span>Extracting MP3...</span>
            </>
          ) : (
            <>
              <FaMusic size={13} />
              <span>Download Background MP3</span>
            </>
          )}
        </button>
      )}
    </div>
  )

  return (
    <section
      aria-label="TikTok photo slideshow gallery"
      className="mx-auto max-w-5xl rounded-2xl border border-zinc-200/90 bg-white/95 p-5 shadow-[0_2px_4px_rgba(0,0,0,0.03),0_18px_40px_-18px_rgba(24,24,27,0.14)] backdrop-blur-xl transition-colors duration-300 sm:p-7 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-2xl dark:shadow-black/50"
    >
      {/* Slideshow Header */}
      <div className="flex flex-col justify-between gap-5 border-b border-zinc-200/80 pb-6 lg:flex-row lg:items-end dark:border-white/[0.08]">
        <div className="min-w-0 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-500/25 bg-teal-500/10 px-3 py-1 text-xs font-semibold text-teal-700 dark:border-[#00F2EA]/25 dark:bg-[#00F2EA]/10 dark:font-medium dark:text-[#00F2EA]">
              <FaImages size={12} />
              Photo Slideshow
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
              <FiCheckCircle size={12} className="text-teal-600 dark:text-[#00F2EA]" />
              {images.length} {images.length === 1 ? 'Photo' : 'Photos'} • No Watermark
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

        <div className="shrink-0">{renderActionButtons()}</div>
      </div>

      {/* Responsive Slideshow Image Grid */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((imageUrl, index) => {
          const isCurrentLoading = downloadingIndex === index
          const previewSrc = proxiedPreviews[index]
            ? buildProxyUrl(imageUrl, 'image', item.url)
            : imageUrl

          return (
            <article
              key={`${imageUrl}-${index}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-50/70 transition-all duration-200 hover:border-zinc-300 dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-white/20"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-zinc-200/70 dark:bg-zinc-900">
                <img
                  src={previewSrc}
                  alt={`${item.title || 'TikTok slideshow'} — photo ${index + 1}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => {
                    if (!proxiedPreviews[index]) {
                      setProxiedPreviews((prev) => ({ ...prev, [index]: true }))
                    }
                  }}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute top-2.5 left-2.5 inline-flex items-center rounded-md border border-white/20 bg-zinc-950/70 px-2 py-0.5 font-mono text-[11px] font-semibold text-white backdrop-blur-md">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="p-3">
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => handleDownloadImage(imageUrl, index)}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-900 shadow-xs transition-all hover:border-teal-500/40 hover:bg-teal-50/60 hover:text-teal-700 disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/10 dark:bg-white/[0.05] dark:text-white dark:shadow-none dark:hover:border-[#00F2EA]/40 dark:hover:bg-[#00F2EA]/10 dark:hover:text-[#00F2EA]"
                >
                  {isCurrentLoading ? (
                    <>
                      <AiOutlineLoading3Quarters className="animate-spin" size={13} />
                      <span>Downloading...</span>
                    </>
                  ) : (
                    <>
                      <FaDownload size={12} />
                      <span>Download Image</span>
                    </>
                  )}
                </button>
              </div>
            </article>
          )
        })}
      </div>

      {/* Bottom Action Bar for Larger Slideshows */}
      {images.length > 3 && (
        <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-zinc-200/80 pt-5 sm:flex-row sm:items-center dark:border-white/[0.08]">
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            All {images.length} slideshow photos are ready in original quality without watermark.
          </p>
          {renderActionButtons()}
        </div>
      )}
    </section>
  )
}
