import { Link } from 'react-router-dom'
import { FiArrowRight, FiLock, FiShield, FiZap } from 'react-icons/fi'
import Breadcrumbs from '../components/Breadcrumbs'
import SeoHead from '../components/SeoHead'
import { SITE_NAME, SITE_URL, buildBreadcrumbSchema } from '../config/site'

const breadcrumbs = [
  { name: 'Home', path: '/' },
  { name: 'About ClipSaver', path: '/about' },
]

const highlights = [
  {
    icon: FiZap,
    title: 'Fast, clean media saving',
    description:
      'Save public TikTok videos in 480p, 720p, or 1080p H.264 MP4, grab slideshow photos at full resolution, or extract MP3 audio in seconds.',
  },
  {
    icon: FiLock,
    title: 'Zero tracking & zero storage',
    description:
      'ClipSaver runs without user accounts, ad networks, analytics trackers, server download logs, localStorage, or sessionStorage.',
  },
  {
    icon: FiShield,
    title: 'Works on every modern browser',
    description:
      'Built mobile-first for Safari on iPhone, Chrome on Android, and desktop browsers on Windows, macOS, and Linux.',
  },
]

const schemas = [
  buildBreadcrumbSchema(breadcrumbs),
  {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: `About ${SITE_NAME}`,
    url: `${SITE_URL}/about`,
    description:
      'Learn how ClipSaver provides a fast, private, browser-based TikTok video, photo slideshow, and MP3 downloader with zero tracking.',
  },
]

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-12 py-10 sm:py-16">
      <SeoHead
        title="About ClipSaver – Privacy-First TikTok Video & Photo Saver"
        description="Learn how ClipSaver works, why we built a privacy-first TikTok video, photo slideshow, and MP3 downloader with zero tracking, and how we respect creators."
        path="/about"
        jsonLd={schemas}
      />

      <div>
        <Breadcrumbs items={breadcrumbs} />
        <section className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700 dark:text-[#00F2EA]">
            About ClipSaver
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl dark:text-white">
            A Fast, Privacy-First Way to Save Public TikTok Media
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-700 sm:text-lg dark:text-zinc-300">
            ClipSaver was built to replace cluttered, ad-heavy downloader sites with a clean, dependable browser tool for saving HD MP4 videos, photo slideshows, and MP3 audio.
          </p>
        </section>
      </div>

      <section aria-label="ClipSaver core principles" className="grid gap-5 md:grid-cols-3">
        {highlights.map((item) => {
          const Icon = item.icon
          return (
            <article
              key={item.title}
              className="rounded-2xl border border-zinc-200/90 bg-white/95 p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-teal-500/20 bg-teal-500/10 text-teal-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-[#00F2EA]">
                <Icon size={18} aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-lg font-semibold text-zinc-950 dark:text-white">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                {item.description}
              </p>
            </article>
          )
        })}
      </section>

      <article className="space-y-6 rounded-2xl border border-zinc-200 bg-white/95 p-6 shadow-sm sm:p-8 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-zinc-950 dark:text-white">
            Why We Built ClipSaver
          </h2>
          <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            Most free online video downloaders bury the actual download button beneath pop-ups, misleading banners, and third-party tracking scripts. Worse, many return HEVC-encoded files that fail to play in Windows Media Player or break entirely on multi-image TikTok photo carousels.
          </p>
          <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            ClipSaver takes the opposite approach. We focus on speed, universal H.264 MP4 playback compatibility, flexible 480p / 720p / 1080p quality choices for devices with limited storage, full-resolution photo slideshow galleries, and clean MP3 audio extraction—all inside a focused dark and light interface with zero ads or trackers.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-zinc-950 dark:text-white">
            How ClipSaver Works Under the Hood
          </h2>
          <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            When you copy a public TikTok video, short share link, or photo carousel URL and paste it into ClipSaver, our server inspects the available public media streams in real time. For standard videos, ClipSaver prioritizes universal H.264 MP4 streams so your saved files play cleanly in Windows Media Player, QuickTime on Mac, Apple Photos on iPhone, and Android Gallery without missing-codec warnings.
          </p>
          <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            If you need to save phone storage, you can pick 480p Data Saver or 720p HD right on the preview card, or choose 1080p Full HD when maximum sharpness matters. For TikTok photo posts, ClipSaver automatically switches to a numbered gallery so you can download full-resolution slides individually, grab all slides together, or save the background soundtrack as an MP3 file. Explore our{' '}
            <Link
              to="/tiktok-mp3-downloader"
              className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900 dark:text-[#00F2EA] dark:hover:text-white"
            >
              TikTok MP3 downloader
            </Link>
            ,{' '}
            <Link
              to="/tiktok-photo-downloader"
              className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900 dark:text-[#00F2EA] dark:hover:text-white"
            >
              TikTok photo downloader
            </Link>
            , and{' '}
            <Link
              to="/tiktok-slideshow-downloader"
              className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900 dark:text-[#00F2EA] dark:hover:text-white"
            >
              TikTok slideshow downloader
            </Link>
            .
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-zinc-950 dark:text-white">
            Privacy &amp; Creator Respect
          </h2>
          <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            ClipSaver processes public links strictly on demand. We do not host or archive TikTok videos, we do not store your past downloads in a database, and we never write to browser localStorage or sessionStorage. We also encourage every visitor to respect creator copyrights—save media only for personal offline viewing or when you have permission from the original author. For full details, review our{' '}
            <Link
              to="/privacy-policy"
              className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900 dark:text-[#00F2EA] dark:hover:text-white"
            >
              Privacy Policy
            </Link>
            ,{' '}
            <Link
              to="/terms"
              className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900 dark:text-[#00F2EA] dark:hover:text-white"
            >
              Terms of Service
            </Link>
            , and{' '}
            <Link
              to="/dmca"
              className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900 dark:text-[#00F2EA] dark:hover:text-white"
            >
              DMCA Policy
            </Link>
            .
          </p>
        </div>
      </article>

      <section className="flex flex-col items-center justify-between gap-5 rounded-2xl border border-zinc-200 bg-white/95 p-6 text-center shadow-sm sm:flex-row sm:p-8 sm:text-left dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
        <div>
          <h2 className="text-xl font-semibold text-zinc-950 dark:text-white">
            Ready to save a video, slideshow, or MP3?
          </h2>
          <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">
            Jump into ClipSaver and paste any public TikTok link.
          </p>
        </div>
        <Link
          to="/"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-zinc-950/15 transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F2EA] dark:bg-gradient-to-r dark:from-[#00F2EA] dark:to-[#FF0050] dark:text-zinc-950 dark:hover:brightness-110"
        >
          Open ClipSaver
          <FiArrowRight size={15} aria-hidden="true" />
        </Link>
      </section>
    </div>
  )
}
