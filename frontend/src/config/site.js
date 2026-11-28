export const SITE_NAME = 'ClipSaver'
export const SITE_URL = (import.meta.env?.VITE_SITE_URL || 'https://clipsaver.app').replace(/\/+$/, '')
export const CONTACT_EMAIL = 'support@clipsaver.app'
export const DMCA_EMAIL = 'dmca@clipsaver.app'

export function buildCanonicalUrl(path = '/') {
  if (!path || path === '/') {
    return `${SITE_URL}/`
  }
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${SITE_URL}${normalized}`
}

export function buildBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  }
}

export function buildFaqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}
