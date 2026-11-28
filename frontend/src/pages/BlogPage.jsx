import { Link } from 'react-router-dom'
import { FiArrowRight, FiClock } from 'react-icons/fi'
import Breadcrumbs from '../components/Breadcrumbs'
import SeoHead from '../components/SeoHead'
import { SITE_NAME, SITE_URL, buildBreadcrumbSchema } from '../config/site'
import { blogPosts } from '../data/blogPosts'

const breadcrumbs = [
  { name: 'Home', path: '/' },
  { name: 'Blog & Guides', path: '/blog' },
]

const schemas = [
  buildBreadcrumbSchema(breadcrumbs),
  {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: `${SITE_NAME} Guides & Blog`,
    url: `${SITE_URL}/blog`,
    description:
      'Step-by-step tutorials for saving public TikTok videos on iPhone, Android, and desktop, plus converting TikTok sounds to MP3 with ClipSaver.',
    blogPost: blogPosts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      url: `${SITE_URL}/blog/${post.slug}`,
      datePublished: post.publishedDate,
      description: post.metaDescription,
    })),
  },
]

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-12 py-10 sm:py-16">
      <SeoHead
        title="ClipSaver Blog – Guides to Save TikTok Videos, Photos & MP3"
        description="Read step-by-step ClipSaver guides for downloading public TikTok videos on iPhone and Android, saving storage with 480p/720p MP4, and converting TikTok to MP3."
        path="/blog"
        jsonLd={schemas}
      />

      <div>
        <Breadcrumbs items={breadcrumbs} />
        <header className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700 dark:text-[#00F2EA]">
            Guides &amp; Tutorials
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl dark:text-white">
            ClipSaver Blog &amp; How-To Guides
          </h1>
          <p className="mt-4 text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
            Clear, practical walkthroughs for saving public TikTok videos, photo slideshows, and MP3 audio on iPhone, Android, Windows, and Mac.
          </p>
        </header>
      </div>

      <section aria-label="Blog articles" className="grid gap-6 md:grid-cols-3">
        {blogPosts.map((post) => (
          <article
            key={post.slug}
            className="flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white/95 p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none dark:hover:translate-y-0 dark:hover:border-white/20 dark:hover:bg-white/[0.05]"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="rounded-full border border-teal-500/25 bg-teal-500/10 px-2.5 py-0.5 font-semibold text-teal-800 dark:border-[#00F2EA]/30 dark:bg-[#00F2EA]/10 dark:text-[#00F2EA]">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1 text-zinc-600 dark:text-zinc-300">
                  <FiClock size={12} aria-hidden="true" />
                  {post.readTime}
                </span>
              </div>

              <h2 className="mt-4 text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                <Link
                  to={`/blog/${post.slug}`}
                  className="transition-colors hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F2EA] dark:hover:text-[#00F2EA]"
                >
                  {post.title}
                </Link>
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                {post.excerpt}
              </p>
            </div>

            <div className="mt-6 border-t border-zinc-200/80 pt-4 dark:border-white/[0.08]">
              <Link
                to={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 transition hover:text-teal-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F2EA] dark:text-[#00F2EA] dark:hover:text-white"
              >
                <span>Read full guide</span>
                <FiArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
