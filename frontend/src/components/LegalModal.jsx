import { useEffect } from 'react'
import { FiX } from 'react-icons/fi'

const LEGAL_CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Last updated: November 2026',
    sections: [
      {
        heading: 'Zero Account & Zero History Tracking',
        body: 'We do not require registration, accounts, or personal information to use this TikTok downloader. Submitted links are processed on demand to retrieve publicly accessible media metadata and are not saved to any download history.',
      },
      {
        heading: 'No Browser Storage (localStorage / sessionStorage)',
        body: 'This website does not store data in your browser using localStorage or sessionStorage. Your theme preference stays strictly in memory for the current page session.',
      },
      {
        heading: 'Third-Party Requests',
        body: 'To resolve public TikTok video, photo slideshow, and audio links, our server communicates with public media endpoints on your behalf. We do not sell, rent, or share user data with advertisers.',
      },
    ],
  },
  terms: {
    title: 'Terms of Service',
    updated: 'Last updated: November 2026',
    sections: [
      {
        heading: 'Personal & Lawful Use Only',
        body: 'This tool is provided for personal, non-commercial archiving and offline viewing of publicly available TikTok videos, photo slideshows, and audio tracks. You agree to respect the intellectual property rights of content creators.',
      },
      {
        heading: 'User Responsibility',
        body: 'You are solely responsible for how you use any media downloaded through this service. Do not redistribute, monetize, or re-upload copyrighted content without permission from the original creator.',
      },
      {
        heading: 'No Affiliation & Service Availability',
        body: 'This website is an independent online utility and is not affiliated with, endorsed by, or connected to TikTok or ByteDance. The service is provided on an "as-is" basis without warranties of uninterrupted availability.',
      },
    ],
  },
  dmca: {
    title: 'DMCA & Copyright Policy',
    updated: 'Last updated: November 2026',
    sections: [
      {
        heading: 'No Hosted Content',
        body: 'This TikTok downloader does not host, archive, mirror, or store any videos, photos, or audio files on its servers. All media is fetched directly from publicly accessible third-party URLs requested by the user.',
      },
      {
        heading: 'Removing Content at the Source',
        body: 'Because we only relay publicly accessible links, deleting a video or setting an account to private on TikTok immediately prevents it from being accessed through this tool.',
      },
      {
        heading: 'Copyright Notices',
        body: 'We respect the rights of creators and copyright owners. If you believe a specific public URL should be blocked from processing through this site, please contact the site administrator with proof of ownership and the exact URL in question.',
      },
    ],
  },
}

export default function LegalModal({ activeDoc, onClose }) {
  useEffect(() => {
    if (!activeDoc) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeDoc, onClose])

  if (!activeDoc || !LEGAL_CONTENT[activeDoc]) {
    return null
  }

  const doc = LEGAL_CONTENT[activeDoc]

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-black/65 backdrop-blur-sm"
      />

      <div className="relative z-10 max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-[#111114] sm:p-7">
        <div className="flex items-start justify-between gap-4 border-b border-zinc-200/80 pb-4 dark:border-white/[0.08]">
          <div>
            <h2
              id="legal-modal-title"
              className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white"
            >
              {doc.title}
            </h2>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{doc.updated}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <FiX size={16} />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          {doc.sections.map((section) => (
            <div key={section.heading}>
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">
                {section.heading}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {section.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-end border-t border-zinc-200/80 pt-4 dark:border-white/[0.08]">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl bg-zinc-950 px-4 py-2 text-xs font-semibold text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
