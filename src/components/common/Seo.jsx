import { useEffect } from 'react'

function upsertMeta(name, content) {
  if (!content) return
  let el = document.querySelector(`meta[name="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute('name', name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertOg(prop, content) {
  if (!content) return
  let el = document.querySelector(`meta[property="${prop}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute('property', prop)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function Seo({ title, description, ogTitle, ogDescription }) {
  useEffect(() => {
    if (title) document.title = title
    upsertMeta('description', description)
    upsertOg('og:title', ogTitle || title)
    upsertOg('og:description', ogDescription || description)
  }, [title, description, ogTitle, ogDescription])
  return null
}

export default Seo

