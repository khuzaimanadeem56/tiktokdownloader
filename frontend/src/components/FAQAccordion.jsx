import { FiChevronDown, FiShield } from 'react-icons/fi'

export default function FAQAccordion({
  items,
  showHeader = true,
  heading = 'Frequently Asked Questions',
  subtitle = 'Answers about saving TikTok videos in HD MP4, downloading slideshow photos, extracting MP3 audio, and how ClipSaver protects your privacy.',
  showCopyrightNote = false,
}) {
  return (
    <section
      id="faq"
      aria-labelledby={showHeader ? 'faq-heading' : undefined}
      className="mx-auto max-w-3xl scroll-mt-24"
    >
      {showHeader && (
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700 dark:text-[#00F2EA]">
            FAQ
          </p>
          <h2
            id="faq-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white"
          >
            {heading}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            {subtitle}
          </p>
        </div>
      )}

      <div className="divide-y divide-zinc-200/90 overflow-hidden rounded-2xl border border-zinc-200 bg-white/95 shadow-[0_1px_2px_rgba(0,0,0,0.03),0_12px_30px_-18px_rgba(24,24,27,0.1)] backdrop-blur-sm transition-colors duration-300 dark:divide-white/[0.08] dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
        {items.map((item, index) => (
          <details
            key={item.question}
            open={index === 0}
            className="group transition-colors hover:bg-zinc-50/90 dark:hover:bg-white/[0.02]"
          >
            <summary className="flex w-full cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#00F2EA] sm:px-6 [&::-webkit-details-marker]:hidden">
              <h3 className="text-sm font-semibold text-zinc-950 sm:text-base dark:text-white">
                {item.question}
              </h3>
              <FiChevronDown
                size={18}
                aria-hidden="true"
                className="shrink-0 text-zinc-600 transition-transform duration-200 group-open:rotate-180 group-open:text-teal-700 dark:text-zinc-300 dark:group-open:text-[#00F2EA]"
              />
            </summary>

            <div className="px-5 pb-5 sm:px-6 sm:pb-6">
              <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                {item.answer}
              </p>
            </div>
          </details>
        ))}
      </div>

      {showCopyrightNote && (
        <aside
          aria-label="Copyright notice"
          className="mt-6 flex items-start gap-3 rounded-2xl border border-zinc-200 bg-white/90 px-5 py-4 text-sm text-zinc-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-200"
        >
          <FiShield
            size={18}
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-teal-700 dark:text-[#00F2EA]"
          />
          <p className="leading-relaxed">
            <strong className="font-semibold text-zinc-950 dark:text-white">
              Respect creators&apos; copyright:
            </strong>{' '}
            Use ClipSaver only for personal offline viewing or content you have permission to save. Always credit the original creator and never re-upload someone else&apos;s work without consent.
          </p>
        </aside>
      )}
    </section>
  )
}
