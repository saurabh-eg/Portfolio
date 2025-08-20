import Seo from '../components/common/Seo.jsx'
import { Link } from 'react-router-dom'
import PageTransition from '../components/common/PageTransition.jsx'
import Reveal from '../components/common/Reveal.jsx'
import { blogPosts } from '../data/content.js'

const posts = blogPosts

function BlogListPage() {
  return (
    <PageTransition>
      <Seo title="Blog | Modern Tech Agency" description="Insights on development, design, SEO, and growth." />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <Reveal>
          <h1 className="font-display text-3xl font-semibold text-gray-900">Insights & Articles</h1>
        </Reveal>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.03}>
              <Link to={`/blog/${p.slug}`} className="rounded-xl border border-gray-200 p-6 hover:shadow-sm">
                <div className="text-xs text-gray-500">{p.date}</div>
                <h3 className="mt-2 font-medium text-gray-900">{p.title}</h3>
                <p className="mt-1 text-sm text-gray-600">{p.excerpt}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </PageTransition>
  )
}

export default BlogListPage

