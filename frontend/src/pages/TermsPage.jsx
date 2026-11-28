import { Link } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs'
import SeoHead from '../components/SeoHead'
import { CONTACT_EMAIL, SITE_NAME, SITE_URL, buildBreadcrumbSchema } from '../config/site'

const breadcrumbs = [
  { name: 'Home', path: '/' },
  { name: 'Terms of Service', path: '/terms' },
]

const schemas = [
  buildBreadcrumbSchema(breadcrumbs),
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: `Terms of Service – ${SITE_NAME}`,
    url: `${SITE_URL}/terms`,
  },
]

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl py-10 sm:py-16">
      <SeoHead
        title="Terms of Service | ClipSaver"
        description="Read ClipSaver's Terms of Service covering personal use, creator copyright compliance, acceptable use, and our independent tool disclaimer."
        path="/terms"
        jsonLd={schemas}
      />

      <Breadcrumbs items={breadcrumbs} />

      <article className="space-y-8 rounded-2xl border border-zinc-200 bg-white/95 p-6 shadow-sm sm:p-10 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
        <header className="border-b border-zinc-200 pb-6 dark:border-white/10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700 dark:text-[#00F2EA]">
            Legal
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            Terms of Service
          </h1>
          <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">
            Last updated: November 28, 2026
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
            1. Acceptance of Terms
          </h2>
          <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            By accessing or using ClipSaver, you agree to be bound by these Terms of Service and all applicable local, national, and international laws. If you do not agree with these terms, please discontinue use of the site.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
            2. Personal Use &amp; Copyright Responsibility
          </h2>
          <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            ClipSaver is an online utility intended strictly for personal, non-commercial offline viewing or saving media that you own or have explicit permission to download. You are solely responsible for ensuring that your downloads and subsequent use of any video, image, or audio file comply with copyright law and the rights of the original creator.
          </p>
          <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            You must not use ClipSaver to re-upload, redistribute, sell, or claim ownership of another creator&apos;s work without authorization.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
            3. Fair &amp; Automated Use
          </h2>
          <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            ClipSaver does not enforce artificial daily quotas for normal personal browsing. However, you agree not to abuse the service through automated scraping bots, excessive concurrent bulk requests, or attempts to disrupt or reverse-engineer our infrastructure.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
            4. Independent Tool Disclaimer &amp; Supported Scope
          </h2>
          <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            ClipSaver is an independent tool and is not affiliated with, endorsed by, or sponsored by TikTok or ByteDance. TikTok is a trademark of ByteDance Ltd. All media remains the property of its respective owners. ClipSaver only supports publicly accessible TikTok video, photo, slideshow, and audio links and does not provide any mechanism to bypass private accounts, login walls, or digital rights management. If a creator sets a post or profile to private, ClipSaver respects that access restriction automatically.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
            5. Disclaimer of Warranties &amp; Limitation of Liability
          </h2>
          <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            ClipSaver is provided on an &quot;as is&quot; and &quot;as available&quot; basis without warranties of any kind, whether express or implied. Because public third-party media formats and availability can change at any time, uninterrupted access or compatibility with every link cannot be guaranteed. To the maximum extent permitted by law, ClipSaver and its operators shall not be liable for any indirect, incidental, or consequential damages resulting from your use of the site or downloaded files.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
            6. Updates to Terms &amp; Related Policies
          </h2>
          <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            We may revise these Terms of Service periodically to reflect product updates or legal requirements. Continued use of ClipSaver after revisions are posted constitutes acceptance of the updated terms. Please also review our{' '}
            <Link
              to="/privacy-policy"
              className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900 dark:text-[#00F2EA] dark:hover:text-white"
            >
              Privacy Policy
            </Link>{' '}
            and{' '}
            <Link
              to="/dmca"
              className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900 dark:text-[#00F2EA] dark:hover:text-white"
            >
              DMCA Policy
            </Link>
            , or email{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900 dark:text-[#00F2EA] dark:hover:text-white"
            >
              {CONTACT_EMAIL}
            </a>{' '}
            with any questions.
          </p>
        </section>
      </article>
    </div>
  )
}
