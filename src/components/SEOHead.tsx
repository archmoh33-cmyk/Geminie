import { useEffect } from 'react'

interface SEOHeadProps {
  title: string
  description: string
  keywords?: string
  ogImage?: string
}

export default function SEOHead({ title, description, keywords, ogImage }: SEOHeadProps) {
  useEffect(() => {
    document.title = title
    setMeta('description', description)
    if (keywords) setMeta('keywords', keywords)
    setMetaOg('og:title', title)
    setMetaOg('og:description', description)
    if (ogImage) setMetaOg('og:image', ogImage)
  }, [title, description, keywords, ogImage])

  return null
}

function setMeta(name: string, content: string) {
  const el = document.querySelector(`meta[name="${name}"]`)
  if (el) el.setAttribute('content', content)
}

function setMetaOg(property: string, content: string) {
  const el = document.querySelector(`meta[property="${property}"]`)
  if (el) el.setAttribute('content', content)
}
