import { Link } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs'
import SeoHead from '../components/SeoHead'
import { CONTACT_EMAIL, SITE_NAME, SITE_URL, buildBreadcrumbSchema } from '../config/site'

const breadcrumbs = [
  { name: 'Home', path: '/' },
  { name: 'Privacy Policy', path: '/privacy-policy' },
]

const schemas = [
  buildBreadcrumbSchema(breadcrumbs),
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: `Privacy Policy – ${SITE_NAME}`,
    url: `${SITE_URL}/privacy-policy`,
  },
]

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl py-10 sm:py-16">
      <SeoHead
        title="Privacy Policy | ClipSaver"
        description="Read ClipSaver's Privacy Policy. We use no accounts, no analytics, no ad trackers, no saved download history, and no localStorage or sessionStorage."
        path="/privacy-policy"
        jsonLd={schemas}
      />

      <Breadcrumbs items={breadcrumbs} />

      <article className="space-y-8 rounded-2xl border border-zinc-200 bg-white/95 p-6 shadow-sm sm:p-10 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
        <header className="border-b border-zinc-200 pb-6 dark:border-white/10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700 dark:text-[#00F2EA]">
            Legal
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">
            Last updated: November 28, 2026
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
            1. Overview &amp; Zero-Tracking Commitment
          </h2>
          <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            ClipSaver is designed to help you save public TikTok videos, photo slideshows, and MP3 audio tracks without sacrificing your privacy. We do not require user accounts, we do not run third-party advertising networks, and we do not embed behavioral analytics or tracking pixels on this website.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
            2. No Browser Storage (localStorage, sessionStorage, or Tracking Cookies)
          </h2>
          <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            ClipSaver does not write data to your browser&apos;s <code>localStorage</code> or <code>sessionStorage</code>, and does not set advertising or analytics cookies. Interface state—such as switching between dark mode and light mode—stays strictly in active React memory for your current visit and resets when you close or reload the tab.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
            3. How Submitted TikTok Links Are Processed
          </h2>
          <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            When you paste a public TikTok URL and tap Download, our backend API resolves the public media metadata on demand so your browser can preview and download the requested MP4, image, or MP3 file. ClipSaver does not store your download history in a database or display past user links.
          </p>
          <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            When you select a resized video quality (such as 480p or 720p H.264 MP4), the backend creates a temporary local file solely for the duration of FFmpeg encoding and automatically deletes both input and output temporary files immediately after the stream completes or is canceled.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
            4. Third-Party Media Sources
          </h2>
          <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            To retrieve publicly available media, our server communicates with external public media APIs and TikTok CDN endpoints on behalf of your request. Those external services operate under their own privacy policies and terms. We never sell, rent, or trade visitor information to third parties.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
            5. Server Logs, Security &amp; Children&apos;s Privacy
          </h2>
          <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            Standard web infrastructure may briefly handle routine technical request metadata (such as HTTP status codes and transient error diagnostics) strictly to keep ClipSaver fast, reliable, and protected against abuse or denial-of-service traffic. We do not build behavioral profiles, fingerprint browsers, or link submitted URLs to personal identities.
          </p>
          <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            ClipSaver is a general-audience utility and does not knowingly collect personal information from children under 13 (or the minimum age required in your jurisdiction). Because no registration or profile data is requested anywhere on the site, no personal accounts are ever created or stored.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
            6. Changes to This Policy &amp; Contact Information
          </h2>
          <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            If ClipSaver introduces new functionality in the future that changes how data is processed, we will update this page and adjust the revision date at the top before those changes take effect. If you have any questions about this Privacy Policy or how ClipSaver handles requests, please email us at{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900 dark:text-[#00F2EA] dark:hover:text-white"
            >
              {CONTACT_EMAIL}
            </a>{' '}
            or visit our{' '}
            <Link
              to="/contact"
              className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900 dark:text-[#00F2EA] dark:hover:text-white"
            >
              Contact page
            </Link>
            .
          </p>
        </section>
      </article>
    </div>
  )
}
