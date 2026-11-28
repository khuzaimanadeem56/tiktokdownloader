import { Link } from 'react-router-dom'
import { FiDownload } from 'react-icons/fi'
import { SITE_NAME } from '../config/site'

const toolLinks = [
  { label: 'TikTok Video Downloader', to: '/' },
  { label: 'TikTok MP3 Downloader', to: '/tiktok-mp3-downloader' },
  { label: 'TikTok Photo Downloader', to: '/tiktok-photo-downloader' },
  { label: 'TikTok Slideshow Downloader', to: '/tiktok-slideshow-downloader' },
]

const resourceLinks = [
  { label: 'Guides & Blog', to: '/blog' },
  { label: 'FAQ', to: '/faq' },
  { label: 'About ClipSaver', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

const legalLinks = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms of Service', to: '/terms' },
  { label: 'DMCA Policy', to: '/dmca' },
]

export default function Footer() {
  return (
    <footer className="relative z-10 mt-24 border-t border-zinc-200/90 bg-white/80 backdrop-blur-sm transition-colors duration-300 dark:border-white/[0.08] dark:bg-[#09090B]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr_1fr_0.9fr]">
          <div className="space-y-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 rounded-lg text-base font-bold text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F2EA] dark:text-white"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#00D8D1] to-[#FF0050] p-[1.5px] dark:p-[1px]">
                <span className="flex h-full w-full items-center justify-center rounded-[6.5px] bg-white dark:rounded-[7px] dark:bg-[#09090B]">
                  <FiDownload size={14} aria-hidden="true" className="text-teal-700 dark:text-[#00F2EA]" />
                </span>
              </span>
              {SITE_NAME}
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              Fast, browser-based tools to save public TikTok videos in HD MP4, download full-resolution photo slideshows, and extract MP3 audio with zero tracking or browser storage.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-950 dark:text-white">
              Tools
            </p>
            <nav aria-label="Footer tools" className="mt-3 flex flex-col gap-2.5 text-sm">
              {toolLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-zinc-700 transition-colors hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F2EA] dark:text-zinc-300 dark:hover:text-[#00F2EA]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-950 dark:text-white">
              Resources
            </p>
            <nav aria-label="Footer resources" className="mt-3 flex flex-col gap-2.5 text-sm">
              {resourceLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-zinc-700 transition-colors hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F2EA] dark:text-zinc-300 dark:hover:text-[#00F2EA]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-950 dark:text-white">
              Legal
            </p>
            <nav aria-label="Footer legal" className="mt-3 flex flex-col gap-2.5 text-sm">
              {legalLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-zinc-700 transition-colors hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F2EA] dark:text-zinc-300 dark:hover:text-[#00F2EA]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Prominent, High-Contrast Trust Disclaimer */}
        <div className="mt-10 rounded-xl border border-zinc-200 bg-zinc-50 px-5 py-4 dark:border-white/10 dark:bg-white/[0.04]">
          <p className="text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">
            <strong className="font-semibold text-zinc-950 dark:text-white">Disclaimer:</strong>{' '}
            ClipSaver is an independent tool and is not affiliated with, endorsed by, or sponsored by TikTok or ByteDance. TikTok is a trademark of ByteDance Ltd. Please download only content you have the right to save.
          </p>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 border-t border-zinc-200/80 pt-5 text-sm text-zinc-700 sm:flex-row sm:items-center dark:border-white/[0.08] dark:text-zinc-300">
          <p>© 2026 {SITE_NAME}. All rights reserved.</p>
          <p>No tracking · No ads · No browser storage</p>
        </div>
      </div>
    </footer>
  )
}
