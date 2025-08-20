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
      <Seo title={post?.title || `Blog: ${slug}`} description={post?.excerpt || `Article: ${slug}`} />

      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
        <Reveal>
          <Link to="/blog" className="text-sm text-primary-700">← Back to Blog</Link>
          <h1 className="mt-4 font-display text-4xl font-bold text-gray-900 leading-tight">{post?.title || slug?.replace(/-/g, ' ')}</h1>
          {(() => {
            const contentText = (post?.content || []).join(' ')
            const words = contentText.split(/\s+/).filter(Boolean).length
            const readMins = Math.max(1, Math.round(words / 200))
            const formattedDate = post?.date ? new Date(post.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : ''
            return (
              <div className="mt-2 flex items-center gap-3 text-xs text-gray-600">
                <span>{formattedDate}</span>
                <span className="text-gray-300">•</span>
                <span>{readMins} min read</span>
              </div>
            )
          })()}
        </Reveal>

        {/* Reading progress bar */}
        <div className="fixed left-0 right-0 top-0 h-1 z-50">
          {(() => {
            // Simple inline progress calculation using scroll position
            const script = `
              (function(){
                const el = document.getElementById('reading-progress');
                const onScroll = () => {
                  const doc = document.documentElement;
                  const total = doc.scrollHeight - doc.clientHeight;
                  const value = total > 0 ? (doc.scrollTop / total) * 100 : 0;
                  if (el) el.style.width = value + '%';
                };
                window.removeEventListener('scroll', onScroll);
                window.addEventListener('scroll', onScroll, { passive: true });
                onScroll();
              })();
            `
            return (
              <>
                <div id="reading-progress" className="h-full bg-gradient-to-r from-primary-600 to-indigo-600 transition-[width] duration-100" style={{ width: 0 }}></div>
                <script dangerouslySetInnerHTML={{ __html: script }} />
              </>
            )
          })()}
        </div>

        <article className="prose prose-gray mt-6 max-w-none">
          {(post?.content || []).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </article>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              try {
                navigator.clipboard?.writeText(window.location.href)
              } catch {}
            }}
            className="inline-flex items-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 text-sm font-medium transition-colors"
          >
            Share article
            <svg className="ml-2 h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path d="M15 8a3 3 0 10-2.83-4h-4.34a3 3 0 100 2h4.34A3 3 0 0015 8zM6 9a3 3 0 100 2h8a3 3 0 100-2H6z"/></svg>
          </button>

          {(() => {
            const idx = blogPosts.findIndex(p => p.slug === slug)
            const prev = idx > 0 ? blogPosts[idx - 1] : null
            const next = idx >= 0 && idx < blogPosts.length - 1 ? blogPosts[idx + 1] : null
            return (
              <div className="flex items-center gap-3">
                {prev && (
                  <Link to={`/blog/${prev.slug}`} className="text-sm text-gray-700 hover:text-primary-700">← {prev.title}</Link>
                )}
                {next && prev && <span className="text-gray-300">|</span>}
                {next && (
                  <Link to={`/blog/${next.slug}`} className="text-sm text-gray-700 hover:text-primary-700">{next.title} →</Link>
                )}
              </div>
            )
          })()}
        </div>
      </section>
    </PageTransition>
  )
}

export default BlogPostPage

