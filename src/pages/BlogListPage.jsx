import Seo from '../components/common/Seo.jsx'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import PageTransition from '../components/common/PageTransition.jsx'
import Reveal from '../components/common/Reveal.jsx'
import { blogPosts } from '../data/content.js'

const posts = blogPosts
const allCategories = Array.from(new Set(blogPosts.flatMap(p => p.categories || [])))

function BlogListPage() {
  const [active, setActive] = useState('All')
  const visible = active === 'All' ? posts : posts.filter(p => (p.categories || []).includes(active))

  return (
    <PageTransition>
      <Seo title="Blog | Modern Tech Agency" description="Insights on development, design, SEO, and growth." />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <h1 className="font-display text-3xl font-semibold text-gray-900 dark:text-white">Insights & Articles</h1>
            <div className="flex flex-wrap items-center gap-2">
              {['All', ...allCategories].map(cat => (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${active === cat ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-slate-800 dark:text-gray-200 dark:hover:bg-slate-700'}`}
                  aria-pressed={active === cat}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {visible.map((p, i) => {
            const contentText = (p.content || []).join(' ')
            const words = contentText.split(/\s+/).filter(Boolean).length
            const readMins = Math.max(1, Math.round(words / 200))
            const formattedDate = p.date ? new Date(p.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : ''
            const cover = `https://picsum.photos/seed/blog-${p.slug}/600/400`
            return (
              <Reveal key={p.slug} delay={i * 0.05}>
                <Link
                  to={`/blog/${p.slug}`}
                  className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-lg transition-shadow duration-200 dark:bg-slate-900 dark:border-slate-800"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img src={cover} alt="" loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-70"></div>
                    <div className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur px-3 py-1 text-xs font-medium text-gray-700 shadow dark:bg-slate-800/90 dark:text-gray-100">
                      <span>{formattedDate}</span>
                      <span className="text-gray-300 dark:text-gray-500">•</span>
                      <span>{readMins} min read</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-lg font-semibold text-gray-900 group-hover:text-primary-700 transition-colors line-clamp-2 dark:text-white">{p.title}</h3>
                    <p className="mt-2 text-sm text-gray-600 line-clamp-3 dark:text-gray-300">{p.excerpt}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {(p.categories || []).map(c => (
                        <span key={c} className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-1 text-xs text-blue-700 dark:bg-blue-400/10 dark:text-blue-300">{c}</span>
                      ))}
                    </div>
                    <div className="mt-4 inline-flex items-center text-primary-700 font-medium dark:text-primary-400">
                      Read article
                      <svg className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" viewBox="0 0 20 20" fill="currentColor"><path d="M10.293 3.293a1 1 0 011.414 0l5 5a1 1 0 010 1.414l-5 5a1 1 0 11-1.414-1.414L13.586 11H4a1 1 0 110-2h9.586l-3.293-3.293a1 1 0 010-1.414z"/></svg>
                    </div>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </section>
    </PageTransition>
  )
}

export default BlogListPage

