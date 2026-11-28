import { Link } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs'
import SeoHead from '../components/SeoHead'
import { DMCA_EMAIL, SITE_NAME, SITE_URL, buildBreadcrumbSchema } from '../config/site'

const breadcrumbs = [
  { name: 'Home', path: '/' },
  { name: 'DMCA Policy', path: '/dmca' },
]

const schemas = [
  buildBreadcrumbSchema(breadcrumbs),
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: `DMCA Policy – ${SITE_NAME}`,
    url: `${SITE_URL}/dmca`,
  },
]

export default function DmcaPage() {
  return (
    <div className="mx-auto max-w-4xl py-10 sm:py-16">
      <SeoHead
        title="DMCA & Copyright Policy | ClipSaver"
        description="ClipSaver respects creator copyrights and hosts zero TikTok media. Learn how to remove content at the source or submit a DMCA copyright notice."
        path="/dmca"
        jsonLd={schemas}
      />

      <Breadcrumbs items={breadcrumbs} />

      <article className="space-y-8 rounded-2xl border border-zinc-200 bg-white/95 p-6 shadow-sm sm:p-10 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
        <header className="border-b border-zinc-200 pb-6 dark:border-white/10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C8003F] dark:text-[#FF5C8D]">
            Copyright
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            DMCA &amp; Copyright Policy
          </h1>
          <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">
            Last updated: November 28, 2026
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
            1. ClipSaver Does Not Host or Store Media
          </h2>
          <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            ClipSaver respects the intellectual property rights of creators, musicians, and publishers. Our platform acts purely as a technical browser utility that fetches publicly accessible links requested directly by a user. We do not host, index, mirror, archive, or store any TikTok videos, photo slideshows, or audio tracks on our servers.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
            2. Fastest Way to Remove Content
          </h2>
          <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            Because ClipSaver only reads publicly available TikTok posts, deleting a video on TikTok or switching the post or account to private immediately prevents ClipSaver from accessing that media. If someone else re-uploaded your work on TikTok, filing a copyright report directly through TikTok removes the media at the source across all tools.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
            3. Submitting a DMCA Notice to ClipSaver
          </h2>
          <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            If you are a copyright owner or authorized agent and want us to block a specific public URL from being processed through ClipSaver, please send a written notice to{' '}
            <a
              href={`mailto:${DMCA_EMAIL}`}
              className="font-semibold text-[#C8003F] underline underline-offset-4 hover:text-rose-900 dark:text-[#FF5C8D] dark:hover:text-white"
            >
              {DMCA_EMAIL}
            </a>{' '}
            containing:
          </p>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            <li>Your full legal name, organization (if applicable), and valid contact email.</li>
            <li>Identification of the copyrighted work you claim has been infringed.</li>
            <li>The exact TikTok URL(s) you are requesting to be blocked from processing.</li>
            <li>
              A good-faith statement that the disputed use is not authorized by the copyright owner, its agent, or the law.
            </li>
            <li>
              A statement under penalty of perjury that the information in your notice is accurate and that you are authorized to act on behalf of the copyright owner, along with your electronic or physical signature.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
            4. Review Process &amp; Counter-Notification
          </h2>
          <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            Upon receiving a complete, good-faith DMCA notice, we promptly review the submitted URLs and take appropriate technical action to prevent restricted public URLs from being processed through ClipSaver. Incomplete requests missing proof of rights or exact URLs may take longer to verify. We aim to respond to verified rights-holder notices within two business days and will confirm once the requested URLs have been reviewed and addressed.
          </p>
          <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            Please note that under Section 512(f) of the Digital Millennium Copyright Act, any person who knowingly materially misrepresents that material is infringing may be subject to liability. If you believe a restriction was applied in error, you may contact our copyright desk at{' '}
            <a
              href={`mailto:${DMCA_EMAIL}`}
              className="font-semibold text-[#C8003F] underline underline-offset-4 hover:text-rose-900 dark:text-[#FF5C8D] dark:hover:text-white"
            >
              {DMCA_EMAIL}
            </a>{' '}
            with supporting documentation.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
            5. Additional Information
          </h2>
          <p className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            ClipSaver is an independent utility and is not affiliated with, endorsed by, or sponsored by TikTok or ByteDance. You can also review our{' '}
            <Link
              to="/terms"
              className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900 dark:text-[#00F2EA] dark:hover:text-white"
            >
              Terms of Service
            </Link>
            ,{' '}
            <Link
              to="/privacy-policy"
              className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900 dark:text-[#00F2EA] dark:hover:text-white"
            >
              Privacy Policy
            </Link>
            , or reach us via our{' '}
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
