import Seo from '../components/common/Seo.jsx'
import { useParams, Link } from 'react-router-dom'
import PageTransition from '../components/common/PageTransition.jsx'
import Reveal from '../components/common/Reveal.jsx'
import { blogPosts } from '../data/content.js'

function BlogPostPage() {
  const { slug } = useParams()
  const post = blogPosts.find((p) => p.slug === slug)

  return (
    <PageTransition>
      <Seo title={`Blog: ${slug}`} description={`Article: ${slug}`} />

      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
        <Reveal>
          <Link to="/blog" className="text-sm text-primary-700">← Back to Blog</Link>
          <h1 className="mt-4 font-display text-3xl font-semibold text-gray-900">{post?.title || slug?.replace(/-/g, ' ')}</h1>
          <div className="text-xs text-gray-500 mt-1">{post?.date}</div>
        </Reveal>
        <article className="prose prose-gray mt-6 max-w-none">
          {(post?.content || []).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </article>
      </section>
    </PageTransition>
  )
}

export default BlogPostPage

