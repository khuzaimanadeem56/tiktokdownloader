import { Link } from 'react-router-dom'
import { FaImages, FaDownload, FaHeadphones } from 'react-icons/fa'
import { FiArrowRight } from 'react-icons/fi'
import Breadcrumbs from '../components/Breadcrumbs'
import DownloaderTool from '../components/DownloaderTool'
import FAQAccordion from '../components/FAQAccordion'
import FeatureCard from '../components/FeatureCard'
import SeoHead from '../components/SeoHead'
import { SITE_NAME, SITE_URL, buildBreadcrumbSchema, buildFaqSchema } from '../config/site'

const breadcrumbs = [
  { name: 'Home', path: '/' },
  { name: 'TikTok Slideshow Downloader', path: '/tiktok-slideshow-downloader' },
]

const slideshowFaqs = [
  {
    question: 'How do I download an entire TikTok slideshow at once?',
    answer:
      'Paste the public TikTok slideshow URL into the ClipSaver box above and tap Get Slideshow. Once the carousel gallery appears, click Download All Images to save every slide in order, or download individual slides one by one.',
  },
  {
    question: 'Can I also save the music playing behind a TikTok slideshow?',
    answer:
      'Yes. ClipSaver detects the background soundtrack attached to a TikTok photo carousel and gives you a Download Background MP3 button at the top and bottom of the gallery.',
  },
  {
    question: 'Are slideshow slides downloaded in their original order?',
    answer:
      'Yes. ClipSaver displays slides numbered 01, 02, 03 and names each saved file sequentially (such as title-photo-1.jpg, title-photo-2.jpg) so your slides stay organized.',
  },
  {
    question: 'Do TikTok slideshow images have watermarks?',
    answer:
      'No. ClipSaver retrieves the clean, watermark-free source images whenever the public post provides them, keeping every slide clear of overlays.',
  },
  {
    question: 'What if I paste a regular TikTok video link on this page?',
    answer:
      'ClipSaver automatically recognizes both TikTok photo slideshows and standard videos, so regular links will still load with 480p, 720p, and 1080p HD MP4 options.',
  },
]

const slideshowHighlights = [
  {
    title: 'Numbered slide gallery',
    description:
      'Preview every photo in a TikTok carousel in order before deciding which slides you want to keep.',
    icon: FaImages,
  },
  {
    title: 'One-click bulk save',
    description:
      'Save a single favorite slide or use Download All Images to grab every photo in the slideshow sequentially.',
    icon: FaDownload,
  },
  {
    title: 'Background MP3 included',
    description:
      'Download the slideshow audio track separately as an MP3 file whenever the post includes sound.',
    icon: FaHeadphones,
  },
]

const schemas = [
  buildBreadcrumbSchema(breadcrumbs),
  buildFaqSchema(slideshowFaqs),
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: `${SITE_NAME} TikTok Slideshow Downloader`,
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Any',
    url: `${SITE_URL}/tiktok-slideshow-downloader`,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    description:
      'Download TikTok photo slideshows and carousels without watermark, including individual images, bulk download, and background MP3.',
  },
]

export default function SlideshowDownloaderPage() {
  return (
    <div className="space-y-20 py-10 sm:py-14">
      <SeoHead
        title="TikTok Slideshow Downloader – Save Carousel Photos & Audio | ClipSaver"
        description="Download TikTok slideshows and photo carousels cleanly with ClipSaver. Save individual full-resolution slides, all images in order, and the background MP3 track free."
        path="/tiktok-slideshow-downloader"
        jsonLd={schemas}
      />

      <div className="mx-auto max-w-4xl">
        <Breadcrumbs items={breadcrumbs} />

        <section aria-labelledby="slideshow-hero-heading" className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/95 px-3.5 py-1.5 text-xs font-medium text-zinc-800 shadow-sm dark:border-white/15 dark:bg-white/[0.06] dark:text-zinc-200 dark:shadow-none">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-teal-600 dark:bg-[#00F2EA]" />
            <span>TikTok Carousel Saver • Ordered Slides • Background MP3</span>
          </div>

          <h1
            id="slideshow-hero-heading"
            className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl dark:text-white"
          >
            TikTok Slideshow Downloader –{' '}
            <span className="bg-gradient-to-r from-[#00A8A3] via-zinc-900 to-[#E10048] bg-clip-text text-transparent dark:from-[#00F2EA] dark:via-white dark:to-[#FF0050]">
              Save Every Slide &amp; Sound
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-zinc-700 sm:text-lg dark:text-zinc-300">
            Paste a public TikTok slideshow link to view all slides in a responsive gallery, save full-resolution images without overlays, and export the background MP3 audio.
          </p>

          <div className="mt-8">
            <DownloaderTool
              placeholder="Paste a public TikTok slideshow link..."
              ctaLabel="Get Slideshow"
              inputAriaLabel="Paste a public TikTok slideshow link"
              badges={['All Carousel Slides', 'Sequential Naming', 'Background MP3']}
            />
          </div>
        </section>
      </div>

      <section aria-labelledby="slideshow-benefits-heading" className="mx-auto max-w-5xl">
        <h2
          id="slideshow-benefits-heading"
          className="text-center text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white"
        >
          Everything You Need for TikTok Photo Carousels
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {slideshowHighlights.map((item) => (
            <FeatureCard
              key={item.title}
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </section>

      <section aria-labelledby="slideshow-guide-heading" className="mx-auto max-w-4xl">
        <article className="space-y-6 rounded-2xl border border-zinc-200 bg-white/95 p-6 shadow-sm sm:p-8 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
          <h2
            id="slideshow-guide-heading"
            className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white"
          >
            How ClipSaver Handles Multi-Photo TikTok Slideshows
          </h2>
          <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            TikTok photo mode lets creators publish swipeable carousels containing anywhere from two to thirty-five images paired with a background track. Standard video downloaders often fail on these links or merge them poorly. ClipSaver specifically detects TikTok slideshow posts and returns every image cleanly alongside the original background audio.
          </p>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">
              Saving slides cleanly on mobile and desktop
            </h3>
            <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
              After pasting a slideshow URL (including full <code>tiktok.com/@user/photo/...</code> links and short <code>vm.tiktok.com</code> links), ClipSaver displays numbered cards for every slide. You can download a single image to keep your storage lean, use <strong>Download All Images</strong> to save the whole gallery in order, or tap <strong>Download Background MP3</strong> if you only want the soundtrack.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">
              Explore more ClipSaver tools
            </h3>
            <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
              Need to save standard video clips in 480p, 720p, or 1080p MP4? Head back to the{' '}
              <Link
                to="/"
                className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900 dark:text-[#00F2EA] dark:hover:text-white"
              >
                ClipSaver TikTok video downloader
              </Link>
              , or check out our dedicated{' '}
              <Link
                to="/tiktok-photo-downloader"
                className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900 dark:text-[#00F2EA] dark:hover:text-white"
              >
                TikTok photo downloader
              </Link>{' '}
              and{' '}
              <Link
                to="/tiktok-mp3-downloader"
                className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900 dark:text-[#00F2EA] dark:hover:text-white"
              >
                TikTok MP3 downloader
              </Link>
              .
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/tiktok-photo-downloader"
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-zinc-50 px-4 py-2 text-sm font-medium text-zinc-900 transition hover:border-teal-600 hover:text-teal-700 dark:border-white/15 dark:bg-white/[0.05] dark:text-zinc-100 dark:hover:border-[#00F2EA]/50 dark:hover:text-[#00F2EA]"
            >
              TikTok Photo Downloader <FiArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link
              to="/tiktok-mp3-downloader"
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-zinc-50 px-4 py-2 text-sm font-medium text-zinc-900 transition hover:border-teal-600 hover:text-teal-700 dark:border-white/15 dark:bg-white/[0.05] dark:text-zinc-100 dark:hover:border-[#00F2EA]/50 dark:hover:text-[#00F2EA]"
            >
              TikTok MP3 Downloader <FiArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </article>
      </section>

      <FAQAccordion
        items={slideshowFaqs}
        heading="TikTok Slideshow Downloader FAQ"
        subtitle="Answers about saving TikTok photo carousels and background audio with ClipSaver."
        showCopyrightNote
      />
    </div>
  )
}
