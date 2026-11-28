import { Link } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs'
import FAQAccordion from '../components/FAQAccordion'
import SeoHead from '../components/SeoHead'
import { buildBreadcrumbSchema, buildFaqSchema } from '../config/site'
import { homeFaqs } from '../data/homeFaqs'

const breadcrumbs = [
  { name: 'Home', path: '/' },
  { name: 'FAQ', path: '/faq' },
]

const schemas = [buildBreadcrumbSchema(breadcrumbs), buildFaqSchema(homeFaqs)]

export default function FAQPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-12 py-10 sm:py-16">
      <SeoHead
        title="Frequently Asked Questions | ClipSaver"
        description="Get answers to common questions about ClipSaver: saving TikTok videos in 480p, 720p, and 1080p HD MP4, downloading photo slideshows, converting TikTok to MP3, and privacy."
        path="/faq"
        jsonLd={schemas}
      />

      <div>
        <Breadcrumbs items={breadcrumbs} />
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700 dark:text-[#00F2EA]">
            Help Center
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl dark:text-white">
            ClipSaver Frequently Asked Questions
          </h1>
          <p className="mt-4 text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
            Clear answers about downloading public TikTok videos, saving photo slideshows, converting sounds to MP3, and our zero-storage privacy model.
          </p>
        </div>
      </div>

      <FAQAccordion items={homeFaqs} showHeader={false} showCopyrightNote />

      <section className="mx-auto max-w-3xl rounded-2xl border border-zinc-200 bg-white/95 p-6 text-center shadow-sm dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
        <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
          Still need help?
        </h2>
        <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">
          Browse our{' '}
          <Link
            to="/blog"
            className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900 dark:text-[#00F2EA] dark:hover:text-white"
          >
            step-by-step device guides
          </Link>{' '}
          or reach out directly on our{' '}
          <Link
            to="/contact"
            className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900 dark:text-[#00F2EA] dark:hover:text-white"
          >
            Contact page
          </Link>
          .
        </p>
      </section>
    </div>
  )
}
