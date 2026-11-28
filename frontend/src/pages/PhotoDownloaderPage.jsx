import { Link } from 'react-router-dom'
import { FaImages, FaShieldAlt, FaMobileAlt } from 'react-icons/fa'
import { FiArrowRight } from 'react-icons/fi'
import Breadcrumbs from '../components/Breadcrumbs'
import DownloaderTool from '../components/DownloaderTool'
import FAQAccordion from '../components/FAQAccordion'
import FeatureCard from '../components/FeatureCard'
import SeoHead from '../components/SeoHead'
import { SITE_NAME, SITE_URL, buildBreadcrumbSchema, buildFaqSchema } from '../config/site'

const breadcrumbs = [
  { name: 'Home', path: '/' },
  { name: 'TikTok Photo Downloader', path: '/tiktok-photo-downloader' },
]

const photoFaqs = [
  {
    question: 'How do I download photos from a TikTok post without screenshots?',
    answer:
      'Copy the link to any public TikTok photo post using the Share menu, paste it into ClipSaver above, and tap Get Photos. You can preview every photo in the gallery and save individual high-resolution images cleanly without cropping screenshots.',
  },
  {
    question: 'Are downloaded TikTok photos saved in full resolution?',
    answer:
      'Yes. ClipSaver retrieves the original image files from the public post rather than low-resolution thumbnails, keeping colors, text, and fine detail sharp.',
  },
  {
    question: 'Can I save just one specific picture from a multi-photo TikTok post?',
    answer:
      'Yes. Every photo appears as its own numbered card with an individual Download Image button so you can save only the pictures you need, or click Download All Images to save the full set.',
  },
  {
    question: 'Does the photo downloader also include the background sound?',
    answer:
      'Yes. Whenever a TikTok photo post includes background music or narration, ClipSaver provides a Download Background MP3 button right inside the gallery card.',
  },
  {
    question: 'Why won’t a private TikTok photo post download?',
    answer:
      'ClipSaver can only process publicly accessible TikTok links. If an account is private or a post has been removed, the images cannot be accessed.',
  },
]

const photoHighlights = [
  {
    title: 'Original image clarity',
    description:
      'Save sharp, full-resolution JPG, PNG, or WebP images straight from public TikTok photo posts—no blurry screenshots.',
    icon: FaImages,
  },
  {
    title: 'Clean, overlay-free slides',
    description:
      'Skip TikTok UI buttons, captions, and profile icons that clutter manual phone screenshots.',
    icon: FaShieldAlt,
  },
  {
    title: 'Built for mobile & desktop',
    description:
      'Preview and save individual photos or entire galleries directly from Safari, Chrome, Edge, or Firefox.',
    icon: FaMobileAlt,
  },
]

const schemas = [
  buildBreadcrumbSchema(breadcrumbs),
  buildFaqSchema(photoFaqs),
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: `${SITE_NAME} TikTok Photo Downloader`,
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Any',
    url: `${SITE_URL}/tiktok-photo-downloader`,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    description:
      'Save full-resolution photos from public TikTok image posts without UI overlays or screenshots.',
  },
]

export default function PhotoDownloaderPage() {
  return (
    <div className="space-y-20 py-10 sm:py-14">
      <SeoHead
        title="TikTok Photo Downloader – Save Full-Resolution TikTok Images | ClipSaver"
        description="Download full-resolution photos from public TikTok posts without screenshots or watermarks using ClipSaver. Save single images, entire galleries, or background MP3."
        path="/tiktok-photo-downloader"
        jsonLd={schemas}
      />

      <div className="mx-auto max-w-4xl">
        <Breadcrumbs items={breadcrumbs} />

        <section aria-labelledby="photo-hero-heading" className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/95 px-3.5 py-1.5 text-xs font-medium text-zinc-800 shadow-sm dark:border-white/15 dark:bg-white/[0.06] dark:text-zinc-200 dark:shadow-none">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-teal-600 dark:bg-[#00F2EA]" />
            <span>Full-Resolution Photos • Clean Files • Instant Gallery</span>
          </div>

          <h1
            id="photo-hero-heading"
            className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl dark:text-white"
          >
            TikTok Photo Downloader –{' '}
            <span className="bg-gradient-to-r from-[#00A8A3] via-zinc-900 to-[#E10048] bg-clip-text text-transparent dark:from-[#00F2EA] dark:via-white dark:to-[#FF0050]">
              Save Clean HD Images
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-zinc-700 sm:text-lg dark:text-zinc-300">
            Paste any public TikTok photo link to preview every picture in full quality and download individual images without cropped UI icons or overlays.
          </p>

          <div className="mt-8">
            <DownloaderTool
              placeholder="Paste a public TikTok photo post link..."
              ctaLabel="Get Photos"
              inputAriaLabel="Paste a public TikTok photo post link"
              badges={['Full-Resolution Images', 'Single or Bulk Save', 'Background MP3']}
            />
          </div>
        </section>
      </div>

      <section aria-labelledby="photo-benefits-heading" className="mx-auto max-w-5xl">
        <h2
          id="photo-benefits-heading"
          className="text-center text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white"
        >
          Why Save TikTok Photos with ClipSaver?
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {photoHighlights.map((item) => (
            <FeatureCard
              key={item.title}
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </section>

      <section aria-labelledby="photo-guide-heading" className="mx-auto max-w-4xl">
        <article className="space-y-6 rounded-2xl border border-zinc-200 bg-white/95 p-6 shadow-sm sm:p-8 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
          <h2
            id="photo-guide-heading"
            className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white"
          >
            Download TikTok Pictures Without Taking Screenshots
          </h2>
          <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            Taking manual screenshots inside the TikTok app lowers image sharpness and traps likes, captions, and profile icons on top of the picture. ClipSaver resolves the original photo URLs from public TikTok image posts so you can inspect every frame in a clean gallery and download crisp files directly to your phone or computer.
          </p>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">
              How to download pictures from TikTok
            </h3>
            <ol className="list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
              <li>
                Open the public TikTok photo post and tap <strong>Share → Copy Link</strong>.
              </li>
              <li>
                Paste the copied link into the ClipSaver box above and select <strong>Get Photos</strong>.
              </li>
              <li>
                Browse the numbered gallery preview and click <strong>Download Image</strong> under any photo you want to keep—or choose <strong>Download All Images</strong> to save the entire carousel.
              </li>
            </ol>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">
              Great for wallpapers, recipes, and study notes
            </h3>
            <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
              Whether you are saving step-by-step recipes, photography mood boards, or slide decks shared publicly on TikTok, ClipSaver keeps every image clean and readable offline. Need to download a multi-slide carousel or extract its audio? Explore our{' '}
              <Link
                to="/tiktok-slideshow-downloader"
                className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900 dark:text-[#00F2EA] dark:hover:text-white"
              >
                TikTok slideshow downloader
              </Link>
              ,{' '}
              <Link
                to="/tiktok-mp3-downloader"
                className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900 dark:text-[#00F2EA] dark:hover:text-white"
              >
                TikTok MP3 downloader
              </Link>
              , or our main{' '}
              <Link
                to="/"
                className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900 dark:text-[#00F2EA] dark:hover:text-white"
              >
                TikTok video downloader
              </Link>
              .
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/tiktok-slideshow-downloader"
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-zinc-50 px-4 py-2 text-sm font-medium text-zinc-900 transition hover:border-teal-600 hover:text-teal-700 dark:border-white/15 dark:bg-white/[0.05] dark:text-zinc-100 dark:hover:border-[#00F2EA]/50 dark:hover:text-[#00F2EA]"
            >
              Slideshow Downloader <FiArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-zinc-50 px-4 py-2 text-sm font-medium text-zinc-900 transition hover:border-teal-600 hover:text-teal-700 dark:border-white/15 dark:bg-white/[0.05] dark:text-zinc-100 dark:hover:border-[#00F2EA]/50 dark:hover:text-[#00F2EA]"
            >
              Video Downloader (HD MP4) <FiArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </article>
      </section>

      <FAQAccordion
        items={photoFaqs}
        heading="TikTok Photo Downloader FAQ"
        subtitle="Answers about downloading individual pictures and galleries from public TikTok posts."
        showCopyrightNote
      />
    </div>
  )
}
