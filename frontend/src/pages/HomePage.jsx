import { Link } from 'react-router-dom'
import {
  FaAndroid,
  FaApple,
  FaBolt,
  FaCheckCircle,
  FaDesktop,
  FaDownload,
  FaGlobe,
  FaHeadphones,
  FaImages,
  FaMusic,
  FaShieldAlt,
  FaVideo,
} from 'react-icons/fa'
import { FiArrowRight, FiLink2 } from 'react-icons/fi'
import DownloaderTool from '../components/DownloaderTool'
import FeatureCard from '../components/FeatureCard'
import FAQAccordion from '../components/FAQAccordion'
import SeoHead from '../components/SeoHead'
import { SITE_NAME, SITE_URL, buildFaqSchema } from '../config/site'
import { homeFaqs } from '../data/homeFaqs'

const howToSteps = [
  {
    step: '01',
    title: 'Copy the link',
    description: 'Open TikTok, tap Share on a public video, and choose Copy Link.',
  },
  {
    step: '02',
    title: 'Paste it above',
    description: 'Paste the link into the box and tap Download.',
  },
  {
    step: '03',
    title: 'Save your file',
    description: 'Choose HD MP4, photos, or MP3, and it saves to your device.',
  },
]

const features = [
  {
    title: 'Fast downloads',
    description: 'Videos, photos and audio are ready in seconds.',
    icon: FaBolt,
  },
  {
    title: 'Clean, watermark-free files',
    description:
      'Save the original clip without the TikTok overlay when the source allows it.',
    icon: FaShieldAlt,
  },
  {
    title: 'HD quality',
    description: 'Get the highest MP4 resolution available.',
    icon: FaVideo,
  },
  {
    title: 'Photo slideshow saver',
    description: 'Download each slide as a full-resolution image.',
    icon: FaImages,
  },
  {
    title: 'TikTok to MP3',
    description: 'Extract the original sound as an audio file.',
    icon: FaHeadphones,
  },
  {
    title: 'Works everywhere',
    description: 'iPhone, Android, Windows and Mac, directly in your browser.',
    icon: FaGlobe,
  },
]

const supportedLinks = [
  {
    label: 'Standard public video links',
    example: 'tiktok.com/@user/video/1234567890123456789',
    to: '/',
  },
  {
    label: 'Short mobile share links',
    example: 'vm.tiktok.com/... or vt.tiktok.com/...',
    to: '/tiktok-mp3-downloader',
  },
  {
    label: 'Photo & slideshow carousel posts',
    example: 'tiktok.com/@user/photo/1234567890123456789',
    to: '/tiktok-slideshow-downloader',
  },
]

const deviceGuides = [
  {
    name: 'iPhone',
    icon: FaApple,
    description: 'Use Safari, tap Download, then Save to Files or Photos.',
    guidePath: '/blog/how-to-save-tiktok-videos-on-iphone',
    guideLabel: 'Read iPhone guide',
  },
  {
    name: 'Android',
    icon: FaAndroid,
    description:
      'Use Chrome, tap Download, and the file goes to your gallery or Downloads folder.',
    guidePath: '/blog/how-to-download-tiktok-videos-on-android',
    guideLabel: 'Read Android guide',
  },
  {
    name: 'PC or Mac',
    icon: FaDesktop,
    description: 'The file saves directly to your Downloads folder.',
    guidePath: '/blog/how-to-convert-tiktok-to-mp3',
    guideLabel: 'Read MP3 guide',
  },
]

const homeSchemas = [
  buildFaqSchema(homeFaqs),
  {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Download TikTok Videos (3 Steps)',
    description:
      'Paste a public TikTok link in ClipSaver and save the video in HD MP4, grab slideshow photos, or extract the audio as MP3.',
    step: howToSteps.map((item, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: item.title,
      text: item.description,
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: SITE_NAME,
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Any',
    url: `${SITE_URL}/`,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    description:
      'Download TikTok videos in HD MP4, save photo slideshows, or convert TikTok to MP3. Free, fast, no app or signup needed.',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: `${SITE_URL}/`,
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/favicon.svg`,
  },
]

export default function HomePage() {
  return (
    <div className="space-y-24 pb-8 sm:space-y-28">
      <SeoHead
        title="Free TikTok Video Downloader – HD, No Watermark | ClipSaver"
        description="Download TikTok videos in HD MP4, save photo slideshows, or convert TikTok to MP3. Free, fast, no app or signup needed. Works on iPhone, Android and PC."
        path="/"
        jsonLd={homeSchemas}
      />

      {/* Centered Hero Section */}
      <section
        aria-labelledby="hero-heading"
        className="mx-auto max-w-4xl pt-12 text-center sm:pt-16 lg:pt-20"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/95 px-3.5 py-1.5 text-xs font-medium text-zinc-800 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/[0.06] dark:text-zinc-200 dark:shadow-none">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-teal-600 shadow-[0_0_8px_#0d9488] dark:bg-[#00F2EA] dark:shadow-[0_0_8px_#00F2EA]"
          />
          <span>HD MP4 • Photo Slideshows • MP3 Audio • Works on Any Device</span>
        </div>

        <h1
          id="hero-heading"
          className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.12] dark:text-white"
        >
          Free TikTok Video Downloader –{' '}
          <span className="bg-gradient-to-r from-[#00A8A3] via-zinc-900 to-[#E10048] bg-clip-text text-transparent dark:from-[#00F2EA] dark:via-white dark:to-[#FF0050]">
            HD MP4, Photos &amp; MP3
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-700 sm:text-lg dark:text-zinc-300">
          Paste a public TikTok link and save the video in HD MP4, grab slideshow photos, or extract the audio as MP3. No signup, no app, and no limits.
        </p>

        <div className="mt-9">
          <DownloaderTool />
        </div>
      </section>

      {/* Result Preview Mockup Section */}
      <section aria-labelledby="preview-mockup-heading" className="mx-auto max-w-4xl">
        <div className="mb-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700 dark:text-[#00F2EA]">
            Output Preview
          </p>
          <h2
            id="preview-mockup-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white"
          >
            See What Your Download Options Look Like
          </h2>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white/95 p-5 shadow-[0_2px_4px_rgba(0,0,0,0.03),0_18px_40px_-18px_rgba(24,24,27,0.12)] sm:p-6 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="relative h-56 w-full shrink-0 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-900 sm:h-60 sm:w-44 md:w-48 dark:border-white/10">
              <img
                src="/preview-mockup.svg"
                alt="Sample ClipSaver download preview card showing a 1080p HD MP4 video thumbnail"
                loading="lazy"
                width="360"
                height="450"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-500/25 bg-teal-500/10 px-3 py-1 text-xs font-semibold text-teal-800 dark:border-[#00F2EA]/30 dark:bg-[#00F2EA]/10 dark:text-[#00F2EA]">
                  <FaCheckCircle size={12} aria-hidden="true" />
                  Example Preview
                </span>
                <span className="rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:border-white/15 dark:bg-white/[0.06] dark:text-zinc-200">
                  480p · 720p · 1080p H.264
                </span>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-zinc-950 sm:text-xl dark:text-white">
                  Morning coffee routine in Tokyo #travel #vlog
                </h3>
                <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">
                  Pick the resolution that fits your device storage, or save just the original sound as an MP3 file.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 rounded-xl border border-zinc-200 bg-zinc-100/90 p-1 text-center text-xs dark:border-white/10 dark:bg-white/[0.04]">
                <div className="rounded-lg px-2 py-2 text-zinc-700 dark:text-zinc-300">
                  <span className="block font-semibold">480p</span>
                  <span className="text-[11px]">Data Saver</span>
                </div>
                <div className="rounded-lg px-2 py-2 text-zinc-700 dark:text-zinc-300">
                  <span className="block font-semibold">720p</span>
                  <span className="text-[11px]">HD</span>
                </div>
                <div className="rounded-lg bg-white px-2 py-2 text-zinc-950 shadow-xs ring-1 ring-zinc-200 dark:bg-white/[0.12] dark:text-white dark:ring-[#00F2EA]/45">
                  <span className="block font-semibold">1080p</span>
                  <span className="text-[11px] font-medium text-teal-700 dark:text-[#00F2EA]">
                    Full HD
                  </span>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 py-3 text-sm font-semibold text-white dark:bg-gradient-to-r dark:from-[#00F2EA] dark:to-[#FF0050] dark:text-zinc-950">
                  <FaDownload size={13} aria-hidden="true" />
                  <span>Download HD MP4</span>
                </div>
                <div className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-zinc-50 px-4 py-3 text-sm font-semibold text-zinc-900 dark:border-white/15 dark:bg-white/[0.06] dark:text-white">
                  <FaMusic size={13} aria-hidden="true" />
                  <span>Download MP3 Audio</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to Download TikTok Videos (3 Steps) */}
      <section id="how-to-use" aria-labelledby="how-to-heading" className="scroll-mt-24">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700 dark:text-[#00F2EA]">
            How It Works
          </p>
          <h2
            id="how-to-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white"
          >
            How to Download TikTok Videos (3 Steps)
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            Save any public TikTok video, photo carousel, or audio track in seconds right from your browser.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {howToSteps.map((item) => (
            <article
              key={item.step}
              className="relative rounded-2xl border border-zinc-200/90 bg-white/95 p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03),0_8px_24px_-14px_rgba(24,24,27,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:border-zinc-300 hover:bg-white dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none dark:hover:translate-y-0 dark:hover:border-white/20 dark:hover:bg-white/[0.05]"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-teal-500/25 bg-teal-500/10 font-mono text-sm font-bold text-teal-800 dark:border-[#00F2EA]/30 dark:bg-[#00F2EA]/10 dark:text-[#00F2EA]">
                  {item.step}
                </span>
                <span className="text-xs font-semibold uppercase tracking-widest text-zinc-600 dark:text-zinc-400">
                  Step {Number(item.step)}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Why Use ClipSaver? */}
      <section id="features" aria-labelledby="features-heading" className="scroll-mt-24">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C8003F] dark:text-[#FF5C8D]">
            Features
          </p>
          <h2
            id="features-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white"
          >
            Why Use ClipSaver?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            A reliable TikTok video downloader built for crisp playback, fast saves, and zero tracking.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm">
          <Link
            to="/tiktok-mp3-downloader"
            className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-white px-4 py-2 font-medium text-zinc-900 transition hover:border-teal-600 hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F2EA] dark:border-white/15 dark:bg-white/[0.05] dark:text-zinc-100 dark:hover:border-[#00F2EA]/50 dark:hover:text-[#00F2EA]"
          >
            TikTok MP3 Downloader <FiArrowRight size={14} aria-hidden="true" />
          </Link>
          <Link
            to="/tiktok-photo-downloader"
            className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-white px-4 py-2 font-medium text-zinc-900 transition hover:border-teal-600 hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F2EA] dark:border-white/15 dark:bg-white/[0.05] dark:text-zinc-100 dark:hover:border-[#00F2EA]/50 dark:hover:text-[#00F2EA]"
          >
            TikTok Photo Downloader <FiArrowRight size={14} aria-hidden="true" />
          </Link>
          <Link
            to="/tiktok-slideshow-downloader"
            className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-white px-4 py-2 font-medium text-zinc-900 transition hover:border-teal-600 hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F2EA] dark:border-white/15 dark:bg-white/[0.05] dark:text-zinc-100 dark:hover:border-[#00F2EA]/50 dark:hover:text-[#00F2EA]"
          >
            TikTok Slideshow Downloader <FiArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Supported Link Types */}
      <section aria-labelledby="supported-links-heading" className="mx-auto max-w-4xl">
        <div className="rounded-2xl border border-zinc-200/90 bg-white/95 p-6 shadow-sm sm:p-8 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700 dark:text-[#00F2EA]">
              Compatibility
            </p>
            <h2
              id="supported-links-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white"
            >
              Supported Link Types
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
              Public video links (tiktok.com/@user/video/…), short links (vm.tiktok.com), and photo or slideshow posts. Private videos can&apos;t be downloaded.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {supportedLinks.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-zinc-200 bg-zinc-50/90 p-4 dark:border-white/10 dark:bg-white/[0.04]"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-zinc-950 dark:text-white">
                  <FiLink2
                    size={15}
                    aria-hidden="true"
                    className="shrink-0 text-teal-700 dark:text-[#00F2EA]"
                  />
                  <span>{item.label}</span>
                </div>
                <p className="mt-2 truncate font-mono text-xs text-zinc-700 dark:text-zinc-300">
                  {item.example}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Save TikTok Videos on Any Device */}
      <section aria-labelledby="devices-heading">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700 dark:text-[#00F2EA]">
            Cross-Platform
          </p>
          <h2
            id="devices-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white"
          >
            Save TikTok Videos on Any Device
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            ClipSaver runs smoothly inside your mobile or desktop browser with zero software to install.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {deviceGuides.map((device) => {
            const Icon = device.icon
            return (
              <article
                key={device.name}
                className="flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white/95 p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none"
              >
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-teal-500/20 bg-teal-500/10 text-teal-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-[#00F2EA]">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-zinc-950 dark:text-white">
                    {device.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {device.description}
                  </p>
                </div>

                <Link
                  to={device.guidePath}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 transition hover:text-teal-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F2EA] dark:text-[#00F2EA] dark:hover:text-white"
                >
                  <span>{device.guideLabel}</span>
                  <FiArrowRight size={14} aria-hidden="true" />
                </Link>
              </article>
            )
          })}
        </div>
      </section>

      {/* Frequently Asked Questions (All 12 Q&As in DOM + Copyright Note) */}
      <FAQAccordion items={homeFaqs} showCopyrightNote />
    </div>
  )
}
