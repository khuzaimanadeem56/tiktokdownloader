import { useEffect } from 'react'
import { SITE_NAME, buildCanonicalUrl } from '../config/site'
import { useSeoRecorder } from '../context/SeoContext'

function setMetaTag(attrName, attrValue, content) {
  if (!content) return
  let tag = document.head.querySelector(`meta[${attrName}="${attrValue}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attrName, attrValue)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function setCanonicalLink(href) {
  let link = document.head.querySelector('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', href)
}

export default function SeoHead({
  title,
  description,
  path = '/',
  ogType = 'website',
  jsonLd = [],
}) {
  const recordSeo = useSeoRecorder()
  const canonicalUrl = buildCanonicalUrl(path)
  const schemas = Array.isArray(jsonLd) ? jsonLd.filter(Boolean) : jsonLd ? [jsonLd] : []
  const schemasSignature = JSON.stringify(schemas)

  // During SSR prerendering, synchronously capture SEO metadata for HTML injection
  if (typeof recordSeo === 'function') {
    recordSeo({
      title,
      description,
      canonicalUrl,
      ogType,
      siteName: SITE_NAME,
      schemas,
    })
  }

  // On client navigation, keep document.head synchronized with the active route
  useEffect(() => {
    if (typeof document === 'undefined') return

    document.title = title
    setMetaTag('name', 'description', description)
    setCanonicalLink(canonicalUrl)

    setMetaTag('property', 'og:type', ogType)
    setMetaTag('property', 'og:site_name', SITE_NAME)
    setMetaTag('property', 'og:title', title)
    setMetaTag('property', 'og:description', description)
    setMetaTag('property', 'og:url', canonicalUrl)

    setMetaTag('name', 'twitter:card', 'summary_large_image')
    setMetaTag('name', 'twitter:title', title)
    setMetaTag('name', 'twitter:description', description)

    document.head
      .querySelectorAll('script[type="application/ld+json"][data-seo-managed="true"]')
      .forEach((node) => node.remove())

    const parsedSchemas = JSON.parse(schemasSignature)
    parsedSchemas.forEach((schema) => {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.setAttribute('data-seo-managed', 'true')
      script.textContent = JSON.stringify(schema)
      document.head.appendChild(script)
    })
  }, [title, description, canonicalUrl, ogType, schemasSignature])

  return null
}
