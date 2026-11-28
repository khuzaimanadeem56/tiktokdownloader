import { useState } from 'react'
import { AiOutlineLoading3Quarters } from 'react-icons/ai'
import {
  FiAlertCircle,
  FiArrowRight,
  FiCheck,
  FiClipboard,
  FiLink2,
  FiLock,
  FiX,
} from 'react-icons/fi'
import toast from 'react-hot-toast'
import DownloadCard from './DownloadCard'
import { fetchDownload } from '../services/downloadService'
import { validateTikTokUrl } from '../utils/validation'

const DEFAULT_BADGES = [
  'HD MP4',
  'Photo Slideshows',
  'MP3 Audio',
  'Works on Any Device',
]

export default function DownloaderTool({
  placeholder = 'Paste a public TikTok video or photo link...',
  ctaLabel = 'Download',
  inputAriaLabel = 'Paste a public TikTok link',
  badges = DEFAULT_BADGES,
}) {
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [errorMessage, setErrorMessage] = useState('')

  const hasInput = url.trim().length > 0

  const handlePasteOrClear = async () => {
    if (hasInput) {
      setUrl('')
      setErrorMessage('')
      return
    }

    try {
      if (!navigator.clipboard || typeof navigator.clipboard.readText !== 'function') {
        toast.error('Clipboard access is unavailable here. Please paste with Ctrl+V.')
        return
      }
      const clipboardText = (await navigator.clipboard.readText()).trim()
      if (!clipboardText) {
        toast.error('Your clipboard is empty.')
        return
      }
      setUrl(clipboardText)
      setErrorMessage('')
      toast.success('Link pasted from clipboard')
    } catch {
      toast.error('Please allow clipboard access or paste manually with Ctrl+V.')
    }
  }

  const handleDownload = async (event) => {
    if (event) {
      event.preventDefault()
    }

    if (loading) return

    const trimmedUrl = url.trim()
    if (!trimmedUrl) {
      const msg = 'Please enter a TikTok video or photo slideshow URL.'
      setErrorMessage(msg)
      toast.error(msg)
      return
    }

    if (!validateTikTokUrl(trimmedUrl)) {
      const msg = 'Please enter a valid TikTok URL (for example, tiktok.com or vm.tiktok.com).'
      setErrorMessage(msg)
      toast.error(msg)
      return
    }

    setLoading(true)
    setResult(null)
    setErrorMessage('')

    try {
      const response = await fetchDownload(trimmedUrl)
      setResult(response)
      toast.success(
        response?.type === 'slideshow'
          ? 'Photo slideshow is ready to download'
          : 'Video is ready to download',
      )
    } catch (error) {
      const msg = error?.message || 'Unable to fetch TikTok media right now. Please try again.'
      setErrorMessage(msg)
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      <div className="mx-auto max-w-2xl">
        <div className="group relative rounded-2xl bg-gradient-to-r from-[#00D8D1]/55 via-zinc-300/80 to-[#FF0050]/45 p-[1.5px] shadow-[0_14px_40px_-14px_rgba(0,200,195,0.28),0_4px_16px_-4px_rgba(24,24,27,0.06)] transition-all duration-300 focus-within:from-[#00C2BC] focus-within:via-zinc-400/70 focus-within:to-[#FF0050] focus-within:shadow-[0_18px_48px_-14px_rgba(255,0,80,0.24)] dark:from-[#00F2EA]/35 dark:via-white/15 dark:to-[#FF0050]/35 dark:p-[1px] dark:shadow-[0_0_60px_-18px_rgba(0,242,234,0.3)] dark:focus-within:from-[#00F2EA]/75 dark:focus-within:via-white/30 dark:focus-within:to-[#FF0050]/75 dark:focus-within:shadow-[0_0_70px_-15px_rgba(255,0,80,0.32)]">
          <form
            onSubmit={handleDownload}
            className="flex flex-col gap-2 rounded-[14.5px] bg-white p-2 sm:flex-row sm:items-center dark:rounded-[15px] dark:bg-[#0C0C0F]"
          >
            <label className="relative flex min-w-0 flex-1 items-center">
              <span className="sr-only">{inputAriaLabel}</span>
              <FiLink2
                size={18}
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 text-zinc-500 transition-colors group-focus-within:text-teal-700 dark:text-zinc-400 dark:group-focus-within:text-[#00F2EA]"
              />
              <input
                type="url"
                value={url}
                onChange={(event) => {
                  setUrl(event.target.value)
                  if (errorMessage) setErrorMessage('')
                }}
                aria-label={inputAriaLabel}
                placeholder={placeholder}
                className="w-full rounded-xl bg-transparent py-3.5 pr-3 pl-11 text-sm text-zinc-950 placeholder-zinc-500 outline-none focus-visible:ring-2 focus-visible:ring-[#00F2EA] sm:text-base dark:text-white dark:placeholder-zinc-400"
              />
            </label>

            <div className="flex items-center gap-2 sm:shrink-0">
              <button
                type="button"
                onClick={handlePasteOrClear}
                aria-label={hasInput ? 'Clear TikTok link input' : 'Paste TikTok link from clipboard'}
                className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-zinc-300 bg-zinc-100 px-4 text-xs font-semibold text-zinc-800 transition-all hover:border-zinc-400 hover:bg-zinc-200 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F2EA] dark:border-white/15 dark:bg-white/[0.08] dark:text-zinc-100 dark:hover:border-white/30 dark:hover:bg-white/[0.14] dark:hover:text-white"
              >
                {hasInput ? (
                  <>
                    <FiX size={14} aria-hidden="true" />
                    <span>Clear</span>
                  </>
                ) : (
                  <>
                    <FiClipboard size={14} aria-hidden="true" />
                    <span>Paste</span>
                  </>
                )}
              </button>

              <button
                type="submit"
                disabled={loading}
                aria-label={`${ctaLabel} TikTok media`}
                className="inline-flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-zinc-950 px-6 text-sm font-semibold text-white shadow-lg shadow-zinc-950/15 transition-all duration-200 hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F2EA] focus-visible:ring-offset-2 focus-visible:ring-offset-white active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none dark:bg-gradient-to-r dark:from-[#00F2EA] dark:to-[#FF0050] dark:text-zinc-950 dark:shadow-[#00F2EA]/20 dark:hover:brightness-110 dark:focus-visible:ring-offset-[#0C0C0F]"
              >
                {loading ? (
                  <>
                    <AiOutlineLoading3Quarters className="animate-spin" size={16} aria-hidden="true" />
                    <span>Fetching...</span>
                  </>
                ) : (
                  <>
                    <span>{ctaLabel}</span>
                    <FiArrowRight size={16} aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Inline Error Alert Banner */}
        {errorMessage && (
          <div
            role="alert"
            className="mt-4 flex items-start gap-3 rounded-xl border border-rose-300 bg-rose-50 px-4 py-3.5 text-left text-sm text-rose-950 shadow-sm backdrop-blur-md dark:border-[#FF0050]/40 dark:bg-[#FF0050]/15 dark:text-rose-50 dark:shadow-none"
          >
            <FiAlertCircle
              className="mt-0.5 shrink-0 text-[#C8003F] dark:text-[#FF5C8D]"
              size={18}
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-rose-950 dark:text-white">Unable to process link</p>
              <p className="mt-0.5 leading-relaxed text-rose-800 dark:text-zinc-200">{errorMessage}</p>
            </div>
            <button
              type="button"
              onClick={() => setErrorMessage('')}
              aria-label="Dismiss error message"
              className="shrink-0 cursor-pointer rounded-lg p-1 text-rose-700 transition hover:bg-rose-200/70 hover:text-rose-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF0050] dark:text-zinc-200 dark:hover:bg-white/15 dark:hover:text-white"
            >
              <FiX size={16} aria-hidden="true" />
            </button>
          </div>
        )}

        {/* High-Contrast Feature & Trust Badges */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-zinc-700 dark:text-zinc-300">
          {badges.map((badge, index) => (
            <span key={badge} className="inline-flex items-center gap-1.5">
              {index === 0 ? (
                <FiCheck size={13} aria-hidden="true" className="text-teal-700 dark:text-[#00F2EA]" />
              ) : (
                <FiCheck size={13} aria-hidden="true" className="text-teal-700 dark:text-[#00F2EA]" />
              )}
              {badge}
            </span>
          ))}
          <span className="inline-flex items-center gap-1.5">
            <FiLock size={13} aria-hidden="true" className="text-teal-700 dark:text-[#00F2EA]" />
            No tracking, no storage
          </span>
        </div>
      </div>

      {/* Loading Skeleton */}
      {loading && (
        <section
          aria-label="Loading media preview"
          className="mx-auto max-w-4xl rounded-2xl border border-zinc-200/90 bg-white/95 p-5 shadow-sm sm:p-6 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none"
        >
          <div className="flex flex-col gap-6 sm:flex-row">
            <div className="h-56 w-full shrink-0 animate-pulse rounded-xl bg-zinc-200/80 sm:h-52 sm:w-44 md:w-52 dark:bg-white/[0.06]" />
            <div className="flex flex-1 flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex gap-2">
                  <div className="h-6 w-32 animate-pulse rounded-full bg-zinc-200/80 dark:bg-white/[0.07]" />
                  <div className="h-6 w-24 animate-pulse rounded-full bg-zinc-200/60 dark:bg-white/[0.05]" />
                </div>
                <div className="h-6 w-4/5 animate-pulse rounded-lg bg-zinc-200/80 dark:bg-white/[0.07]" />
                <div className="h-4 w-3/5 animate-pulse rounded-lg bg-zinc-200/60 dark:bg-white/[0.05]" />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="h-12 animate-pulse rounded-xl bg-zinc-200/80 dark:bg-white/[0.07]" />
                <div className="h-12 animate-pulse rounded-xl bg-zinc-200/60 dark:bg-white/[0.05]" />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Live Result Card (Video MP4/MP3 or Photo Slideshow Gallery) */}
      {result && <DownloadCard item={result} />}
    </div>
  )
}
