import { Link, useParams } from 'react-router-dom'
import { FiArrowLeft, FiArrowRight, FiClock } from 'react-icons/fi'
import Breadcrumbs from '../components/Breadcrumbs'
import SeoHead from '../components/SeoHead'
import { SITE_NAME, SITE_URL, buildBreadcrumbSchema } from '../config/site'
import { blogPosts, getBlogPostBySlug } from '../data/blogPosts'

export default function BlogPostPage() {
  const { slug } = useParams()
  const post = getBlogPostBySlug(slug)

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl py-20 text-center">
        <SeoHead
          title="Guide Not Found | ClipSaver"
          description="The requested ClipSaver guide could not be found. Browse all ClipSaver guides and tools."
          path={`/blog/${slug || ''}`}
        />
        <h1 className="text-3xl font-bold text-zinc-950 dark:text-white">Guide Not Found</h1>
        <p className="mt-3 text-base text-zinc-700 dark:text-zinc-300">
          That article isn&apos;t available. Browse our guides or return to the downloader.
        </p>
        <Link
          to="/blog"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white dark:bg-gradient-to-r dark:from-[#00F2EA] dark:to-[#FF0050] dark:text-zinc-950"
        >
          <FiArrowLeft size={15} aria-hidden="true" />
          Back to Blog
        </Link>
      </div>
    )
  }

  const postPath = `/blog/${post.slug}`
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: post.title, path: postPath },
  ]

  const otherPosts = blogPosts.filter((item) => item.slug !== post.slug)

  const schemas = [
    buildBreadcrumbSchema(breadcrumbs),
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.metaDescription,
      datePublished: post.publishedDate,
      dateModified: post.publishedDate,
      author: {
        '@type': 'Organization',
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/favicon.svg`,
        },
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `${SITE_URL}${postPath}`,
      },
    },
  ]

  return (
    <div className="mx-auto max-w-4xl space-y-12 py-10 sm:py-16">
      <SeoHead
        title={post.metaTitle}
        description={post.metaDescription}
        path={postPath}
        ogType="article"
        jsonLd={schemas}
      />

      <div>
        <Breadcrumbs items={breadcrumbs} />

        <article className="rounded-2xl border border-zinc-200 bg-white/95 p-6 shadow-sm sm:p-10 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
          <header className="border-b border-zinc-200 pb-6 dark:border-white/10">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="rounded-full border border-teal-500/25 bg-teal-500/10 px-3 py-1 font-semibold text-teal-800 dark:border-[#00F2EA]/30 dark:bg-[#00F2EA]/10 dark:text-[#00F2EA]">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-300">
                <FiClock size={12} aria-hidden="true" />
                {post.readTime}
              </span>
              <time
                dateTime={post.publishedDate}
                className="text-zinc-700 dark:text-zinc-300"
              >
                Updated {post.publishedDate}
              </time>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
              {post.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
              {post.excerpt}
            </p>
          </header>

          <div className="mt-8 space-y-8">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  {section.heading}
                </h2>
                {section.paragraphs?.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300"
                  >
                    {paragraph}
                  </p>
                ))}
                {Array.isArray(section.steps) && (
                  <ol className="list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
                    {section.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                )}
              </section>
            ))}
          </div>

          <div className="mt-10 rounded-xl border border-zinc-200 bg-zinc-50 p-5 dark:border-white/10 dark:bg-white/[0.04]">
            <h2 className="text-base font-semibold text-zinc-950 dark:text-white">
              Try ClipSaver Tools Directly
            </h2>
            <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">
              Launch any ClipSaver downloader right in your browser—no app or signup needed.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {post.relatedTools.map((tool) => (
                <Link
                  key={tool.path}
                  to={tool.path}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F2EA] dark:bg-gradient-to-r dark:from-[#00F2EA] dark:to-[#FF0050] dark:text-zinc-950 dark:hover:brightness-110"
                >
                  <span>{tool.label}</span>
                  <FiArrowRight size={13} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </article>
      </div>

      <section aria-labelledby="more-guides-heading" className="space-y-5">
        <h2
          id="more-guides-heading"
          className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white"
        >
          More ClipSaver Guides
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {otherPosts.map((other) => (
            <article
              key={other.slug}
              className="rounded-2xl border border-zinc-200 bg-white/95 p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none"
            >
              <span className="text-xs font-semibold text-teal-700 dark:text-[#00F2EA]">
                {other.category}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-zinc-950 dark:text-white">
                <Link
                  to={`/blog/${other.slug}`}
                  className="transition hover:text-teal-700 dark:hover:text-[#00F2EA]"
                >
                  {other.title}
                </Link>
              </h3>
              <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">{other.excerpt}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
