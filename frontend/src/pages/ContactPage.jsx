import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiMail, FiSend, FiShield, FiHelpCircle } from 'react-icons/fi'
import Breadcrumbs from '../components/Breadcrumbs'
import FAQAccordion from '../components/FAQAccordion'
import SeoHead from '../components/SeoHead'
import {
  CONTACT_EMAIL,
  DMCA_EMAIL,
  SITE_NAME,
  SITE_URL,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from '../config/site'

const breadcrumbs = [
  { name: 'Home', path: '/' },
  { name: 'Contact', path: '/contact' },
]

const contactFaqs = [
  {
    question: 'What should I include when reporting a broken TikTok link?',
    answer:
      'Include the type of device and browser you are using (such as Safari on iPhone or Chrome on Windows), what error message appeared, and whether the link was a standard video, short vm.tiktok.com link, or photo slideshow.',
  },
  {
    question: 'How do copyright owners submit a DMCA notice?',
    answer:
      'Send an email directly to our copyright address with proof of ownership and the exact public TikTok URL. You can also review our DMCA Policy page for complete instructions.',
  },
  {
    question: 'Does the contact form save my message to a server or cookie?',
    answer:
      'No. To honor our zero-storage and zero-tracking policy, clicking Send opens your own email app pre-filled with your message via a standard mailto link.',
  },
]

const schemas = [
  buildBreadcrumbSchema(breadcrumbs),
  buildFaqSchema(contactFaqs),
  {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: `Contact ${SITE_NAME}`,
    url: `${SITE_URL}/contact`,
    description:
      'Get in touch with the ClipSaver team for bug reports, feature feedback, or copyright inquiries.',
  },
]

export default function ContactPage() {
  const [topic, setTopic] = useState('General Question')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const recipient = topic === 'DMCA / Copyright Inquiry' ? DMCA_EMAIL : CONTACT_EMAIL
    const finalSubject = subject.trim() ? `[${topic}] ${subject.trim()}` : `[${topic}] ClipSaver Inquiry`
    const bodyText = message.trim() || 'Hello ClipSaver team,'
    const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent(finalSubject)}&body=${encodeURIComponent(bodyText)}`
    window.location.href = mailtoUrl
  }

  return (
    <div className="mx-auto max-w-4xl space-y-14 py-10 sm:py-16">
      <SeoHead
        title="Contact ClipSaver – Support, Feedback & Copyright Inquiries"
        description="Need help with ClipSaver or want to report a broken link or copyright concern? Reach our team directly by email with no tracking forms."
        path="/contact"
        jsonLd={schemas}
      />

      <div>
        <Breadcrumbs items={breadcrumbs} />
        <section className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700 dark:text-[#00F2EA]">
            Contact
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl dark:text-white">
            Get in Touch with ClipSaver
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-zinc-700 sm:text-lg dark:text-zinc-300">
            Have a question about saving TikTok videos, photo slideshows, or MP3 files—or need to submit a copyright inquiry? Reach out directly using the options below.
          </p>
        </section>
      </div>

      <section aria-label="Direct email channels" className="grid gap-5 md:grid-cols-2">
        <article className="rounded-2xl border border-zinc-200 bg-white/95 p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-teal-500/20 bg-teal-500/10 text-teal-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-[#00F2EA]">
            <FiMail size={18} aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-zinc-950 dark:text-white">
            General Support &amp; Bug Reports
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
            Let us know if a public link format isn&apos;t working properly, if you have a feature suggestion, or if you need troubleshooting help on iPhone, Android, Windows, or Mac.
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900 dark:text-[#00F2EA] dark:hover:text-white"
          >
            {CONTACT_EMAIL}
          </a>
        </article>

        <article className="rounded-2xl border border-zinc-200 bg-white/95 p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-rose-500/20 bg-rose-500/10 text-[#C8003F] dark:border-white/10 dark:bg-white/[0.05] dark:text-[#FF5C8D]">
            <FiShield size={18} aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-zinc-950 dark:text-white">
            DMCA &amp; Copyright Requests
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
            ClipSaver does not host TikTok videos or images. If you are a rights holder and want to report an issue or request a URL block, email our copyright desk or read our{' '}
            <Link
              to="/dmca"
              className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900 dark:text-[#00F2EA] dark:hover:text-white"
            >
              DMCA Policy
            </Link>
            .
          </p>
          <a
            href={`mailto:${DMCA_EMAIL}`}
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#C8003F] underline underline-offset-4 hover:text-rose-900 dark:text-[#FF5C8D] dark:hover:text-white"
          >
            {DMCA_EMAIL}
          </a>
        </article>
      </section>

      <section aria-labelledby="compose-heading" className="rounded-2xl border border-zinc-200 bg-white/95 p-6 shadow-sm sm:p-8 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
        <div className="flex items-center gap-2 text-sm font-semibold text-teal-700 dark:text-[#00F2EA]">
          <FiHelpCircle size={16} aria-hidden="true" />
          <span>Email Composer</span>
        </div>
        <h2 id="compose-heading" className="mt-2 text-2xl font-bold text-zinc-950 dark:text-white">
          Send a Message via Your Email App
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
          Because ClipSaver stores zero user data on servers or in browser storage, this helper prepares an email in your default mail client rather than submitting your personal details to a third-party database.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block space-y-1.5 text-sm">
              <span className="font-medium text-zinc-900 dark:text-zinc-100">Topic</span>
              <select
                value={topic}
                onChange={(event) => setTopic(event.target.value)}
                className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 outline-none focus:border-teal-600 focus-visible:ring-2 focus-visible:ring-[#00F2EA] dark:border-white/15 dark:bg-[#0C0C0F] dark:text-white"
              >
                <option value="General Question">General Question</option>
                <option value="Bug Report">Bug Report</option>
                <option value="Feature Request">Feature Request</option>
                <option value="DMCA / Copyright Inquiry">DMCA / Copyright Inquiry</option>
              </select>
            </label>

            <label className="block space-y-1.5 text-sm">
              <span className="font-medium text-zinc-900 dark:text-zinc-100">Subject</span>
              <input
                type="text"
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
                placeholder="Brief summary of your question"
                className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 placeholder-zinc-500 outline-none focus:border-teal-600 focus-visible:ring-2 focus-visible:ring-[#00F2EA] dark:border-white/15 dark:bg-[#0C0C0F] dark:text-white dark:placeholder-zinc-400"
              />
            </label>
          </div>

          <label className="block space-y-1.5 text-sm">
            <span className="font-medium text-zinc-900 dark:text-zinc-100">Message</span>
            <textarea
              rows={4}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Share details such as your device, browser, or the issue you ran into..."
              className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 placeholder-zinc-500 outline-none focus:border-teal-600 focus-visible:ring-2 focus-visible:ring-[#00F2EA] dark:border-white/15 dark:bg-[#0C0C0F] dark:text-white dark:placeholder-zinc-400"
            />
          </label>

          <button
            type="submit"
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-zinc-950/15 transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F2EA] dark:bg-gradient-to-r dark:from-[#00F2EA] dark:to-[#FF0050] dark:text-zinc-950 dark:hover:brightness-110"
          >
            <FiSend size={15} aria-hidden="true" />
            <span>Open in Email App</span>
          </button>
        </form>
      </section>

      <section aria-labelledby="contact-tips-heading" className="rounded-2xl border border-zinc-200 bg-white/95 p-6 shadow-sm sm:p-8 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
        <h2
          id="contact-tips-heading"
          className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white"
        >
          Before You Email Us: Quick Troubleshooting Checklist
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
          Most download issues can be resolved in seconds without waiting for a reply. Check these quick points first, or browse our{' '}
          <Link
            to="/faq"
            className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900 dark:text-[#00F2EA] dark:hover:text-white"
          >
            Frequently Asked Questions
          </Link>{' '}
          and{' '}
          <Link
            to="/blog"
            className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900 dark:text-[#00F2EA] dark:hover:text-white"
          >
            device guides
          </Link>
          :
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
          <li>
            <strong>Confirm the post is public:</strong> ClipSaver only works with public TikTok videos, photo posts, and slideshows. Private accounts, friends-only videos, and deleted posts cannot be accessed.
          </li>
          <li>
            <strong>Re-copy the complete URL:</strong> Open TikTok, tap <strong>Share → Copy Link</strong>, and paste the full link without extra caption text.
          </li>
          <li>
            <strong>Check storage space &amp; permissions:</strong> On iPhone, Safari saves files inside Apple Files → Downloads. On Android, allow Chrome to save multiple images if downloading an entire photo slideshow.
          </li>
          <li>
            <strong>Mention helpful context:</strong> If the issue persists, tell us your operating system, browser version, and whether you were using our{' '}
            <Link
              to="/"
              className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900 dark:text-[#00F2EA] dark:hover:text-white"
            >
              video downloader
            </Link>
            ,{' '}
            <Link
              to="/tiktok-mp3-downloader"
              className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900 dark:text-[#00F2EA] dark:hover:text-white"
            >
              MP3 converter
            </Link>
            , or{' '}
            <Link
              to="/tiktok-slideshow-downloader"
              className="font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900 dark:text-[#00F2EA] dark:hover:text-white"
            >
              slideshow saver
            </Link>
            .
          </li>
        </ul>
      </section>

      <FAQAccordion
        items={contactFaqs}
        heading="Contact & Support FAQ"
        subtitle="Quick answers before reaching out to our team."
      />
    </div>
  )
}
