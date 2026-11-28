import { Link } from 'react-router-dom'
import { FaHeadphones, FaBolt, FaLock } from 'react-icons/fa'
import { FiArrowRight } from 'react-icons/fi'
import Breadcrumbs from '../components/Breadcrumbs'
import DownloaderTool from '../components/DownloaderTool'
import FAQAccordion from '../components/FAQAccordion'
import FeatureCard from '../components/FeatureCard'
import SeoHead from '../components/SeoHead'
import { SITE_NAME, SITE_URL, buildBreadcrumbSchema, buildFaqSchema } from '../config/site'

const breadcrumbs = [
  { name: 'Home', path: '/' },
  { name: 'TikTok MP3 Downloader', path: '/tiktok-mp3-downloader' },
]

const mp3Faqs = [
  {
    question: 'How does the ClipSaver TikTok MP3 downloader work?',
    answer:
      'Copy any public TikTok video or slideshow link, paste it into the input box above, and tap Download. Once ClipSaver loads the media preview, select Download MP3 Audio (or Download Background MP3 for slideshows) to save the audio track straight to your device.',
  },
  {
    question: 'Does converting TikTok to MP3 reduce audio quality?',
    answer:
      'No. ClipSaver extracts the original audio stream provided by the TikTok post so music, voiceovers, and sound effects stay crisp and clear.',
  },
  {
    question: 'Can I extract background audio from a TikTok photo slideshow?',
    answer:
      'Yes. When you paste a TikTok slideshow link, ClipSaver shows both the image gallery and a dedicated Download Background MP3 button so you can save the sound independently.',
  },
  {
    question: 'Can I use downloaded TikTok MP3 audio on iPhone and Android?',
    answer:
      'Yes. Standard MP3 files play natively in iPhone Files, Android Music players, Windows Media Player, macOS Finder, and popular mobile video editors.',
  },
  {
    question: 'Is there a signup or daily limit for TikTok to MP3 downloads?',
    answer:
      'No signup, app install, or download quota is required. ClipSaver is free to use in your browser with no tracking and no browser storage.',
  },
]

const mp3Highlights = [
  {
    title: 'Original sound extraction',
    description:
      'Save music clips, spoken commentary, tutorials, and podcast snippets directly as portable MP3 audio files.',
    icon: FaHeadphones,
  },
  {
    title: 'Ready in seconds',
    description:
      'Skip bloated converter apps. Paste a public link and grab your MP3 file directly from Chrome, Safari, Firefox, or Edge.',
    icon: FaBolt,
  },
  {
    title: 'Private by default',
    description:
      'ClipSaver runs without accounts, download history logs, cookies, or local storage—every audio request stays private.',
    icon: FaLock,
  },
]

const schemas = [
  buildBreadcrumbSchema(breadcrumbs),
  buildFaqSchema(mp3Faqs),
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: `${SITE_NAME} TikTok MP3 Downloader`,
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Any',
    url: `${SITE_URL}/tiktok-mp3-downloader`,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    description:
      'Extract original audio and background music from public TikTok videos and slideshows as clean MP3 files.',
  },
]

export default function Mp3DownloaderPage() {
  return (
    <div className="space-y-20 py-10 sm:py-14">
      <SeoHead
        title="TikTok MP3 Downloader – Convert TikTok to MP3 Audio | ClipSaver"
        description="Convert TikTok videos and slideshows to MP3 audio free online with ClipSaver. Fast original sound extraction on iPhone, Android, Windows, and Mac with no signup."
        path="/tiktok-mp3-downloader"
        jsonLd={schemas}
      />

      <div className="mx-auto max-w-4xl">
        <Breadcrumbs items={breadcrumbs} />

        <section aria-labelledby="mp3-hero-heading" className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/95 px-3.5 py-1.5 text-xs font-medium text-zinc-800 shadow-sm dark:border-white/15 dark:bg-white/[0.06] dark:text-zinc-200 dark:shadow-none">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-teal-600 dark:bg-[#00F2EA]" />
            <span>TikTok to MP3 • Original Audio • Works Everywhere</span>
          </div>

          <h1
            id="mp3-hero-heading"
            className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl dark:text-white"
          >
            TikTok MP3 Downloader –{' '}
            <span className="bg-gradient-to-r from-[#00A8A3] via-zinc-900 to-[#E10048] bg-clip-text text-transparent dark:from-[#00F2EA] dark:via-white dark:to-[#FF0050]">
              Convert TikTok to MP3
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-zinc-700 sm:text-lg dark:text-zinc-300">
            Paste any public TikTok video or photo slideshow link below to extract the original soundtrack as an MP3 file in seconds—free, fast, and directly in your browser.
          </p>

          <div className="mt-8">
            <DownloaderTool
              placeholder="Paste a public TikTok link to extract MP3 audio..."
              ctaLabel="Get MP3"
              inputAriaLabel="Paste a public TikTok link to convert to MP3"
              badges={['Original MP3 Audio', 'Video & Slideshow Sounds', 'No App Needed']}
            />
          </div>
        </section>
      </div>

      <section aria-labelledby="mp3-benefits-heading" className="mx-auto max-w-5xl">
        <h2
          id="mp3-benefits-heading"
          className="text-center text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white"
        >
          Why Convert TikTok Sounds with ClipSaver?
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {mp3Highlights.map((item) => (
            <FeatureCard
              key={item.title}
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </section>

      <section aria-labelledby="mp3-guide-heading" className="mx-auto max-w-4xl">
        <article className="space-y-6 rounded-2xl border border-zinc-200 bg-white/95 p-6 shadow-sm sm:p-8 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
          <h2
            id="mp3-guide-heading"
            className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white"
          >
            How to Save TikTok Audio as MP3 in Seconds
          </h2>
          <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            Many TikTok posts feature memorable music remixes, educational explanations, language practice clips, or ambient background audio that you only want to listen to offline without keeping a large video file on your phone. ClipSaver gives you a lightweight, browser-based way to convert TikTok to MP3 without installing unknown apps or sharing your account credentials.
          </p>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">
              Step-by-step instructions
            </h3>
            <ol className="list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
              <li>
                Open the TikTok app or website and locate the public video or photo carousel containing the audio you want to save.
              </li>
              <li>
                Tap the <strong>Share</strong> button and choose <strong>Copy Link</strong>. Standard video links, short <code>vm.tiktok.com</code> links, and photo post links are all supported.
              </li>
              <li>
                Return to ClipSaver, tap the <strong>Paste</strong> button inside the input bar above, and select <strong>Get MP3</strong>.
              </li>
              <li>
                Once the preview appears, tap <strong>Download MP3 Audio</strong> (or <strong>Download Background MP3</strong> for photo slideshows). Your browser immediately saves a clean <code>.mp3</code> file to your Downloads or Files folder.
              </li>
            </ol>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">
              Compatible with phones, tablets, and computers
            </h3>
            <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
              Because ClipSaver outputs standard MP3 files, your saved audio opens effortlessly in Apple Files on iPhone and iPad, Chrome Downloads on Android, Windows Media Player, and macOS Quick Look. Looking for full walkthroughs? Read our{' '}
              <Link
                to="/blog/how-to-convert-tiktok-to-mp3"
                className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900 dark:text-[#00F2EA] dark:hover:text-white"
              >
                complete TikTok to MP3 guide
              </Link>
              , or switch to our{' '}
              <Link
                to="/"
                className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900 dark:text-[#00F2EA] dark:hover:text-white"
              >
                HD MP4 TikTok video downloader
              </Link>{' '}
              and{' '}
              <Link
                to="/tiktok-photo-downloader"
                className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900 dark:text-[#00F2EA] dark:hover:text-white"
              >
                TikTok photo downloader
              </Link>
              .
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-zinc-50 px-4 py-2 text-sm font-medium text-zinc-900 transition hover:border-teal-600 hover:text-teal-700 dark:border-white/15 dark:bg-white/[0.05] dark:text-zinc-100 dark:hover:border-[#00F2EA]/50 dark:hover:text-[#00F2EA]"
            >
              Download HD Videos <FiArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link
              to="/tiktok-slideshow-downloader"
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-zinc-50 px-4 py-2 text-sm font-medium text-zinc-900 transition hover:border-teal-600 hover:text-teal-700 dark:border-white/15 dark:bg-white/[0.05] dark:text-zinc-100 dark:hover:border-[#00F2EA]/50 dark:hover:text-[#00F2EA]"
            >
              Save Photo Slideshows <FiArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </article>
      </section>

      <FAQAccordion
        items={mp3Faqs}
        heading="TikTok MP3 Downloader FAQ"
        subtitle="Common questions about extracting MP3 sounds from TikTok videos and slideshows with ClipSaver."
        showCopyrightNote
      />
    </div>
  )
}
