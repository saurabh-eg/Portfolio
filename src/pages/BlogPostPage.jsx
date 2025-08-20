import Seo from '../components/common/Seo.jsx'
import { useParams, Link } from 'react-router-dom'
import PageTransition from '../components/common/PageTransition.jsx'
import Reveal from '../components/common/Reveal.jsx'
import { FiArrowLeft, FiCalendar, FiClock, FiUser, FiShare2, FiBookmark, FiEye } from 'react-icons/fi'
import { blogPosts } from '../data/content.js'

function BlogPostPage() {
  const { slug } = useParams()
  const post = blogPosts.find((p) => p.slug === slug)
  
  if (!post) {
    return (
      <PageTransition>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Post Not Found</h1>
            <Link to="/blog" className="text-indigo-600 hover:text-indigo-700">← Back to Blog</Link>
          </div>
        </div>
      </PageTransition>
    )
  }

  const contentText = (post.content || []).join(' ')
  const words = contentText.split(/\s+/).filter(Boolean).length
  const readMins = Math.max(1, Math.round(words / 200))
  const formattedDate = post.date ? new Date(post.date).toLocaleDateString(undefined, { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  }) : ''
  const cover = `https://picsum.photos/seed/blog-${post.slug}/1200/600`

  return (
    <PageTransition>
      <Seo title={post.title || `Blog: ${slug}`} description={post.excerpt || `Article: ${slug}`} />

      {/* Reading progress bar */}
      <div className="fixed left-0 right-0 top-0 h-1 z-50 bg-gray-100">
        <div 
          id="reading-progress" 
          className="h-full bg-gradient-to-r from-indigo-600 to-purple-600 transition-[width] duration-100" 
          style={{ width: '0%' }}
        ></div>
      </div>

      {/* Hero Section */}
      <section className="relative py-16 bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={cover} 
            alt={post.title} 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-slate-900/60"></div>
        </div>
        
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            {/* Back Button */}
            <Link 
              to="/blog" 
              className="inline-flex items-center gap-2 text-indigo-300 hover:text-white transition-colors mb-8 group"
            >
              <FiArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Back to Blog
            </Link>
            
            {/* Categories */}
            <div className="flex flex-wrap gap-2 mb-6">
              {(post.categories || []).map(c => (
                <span key={c} className="inline-flex items-center rounded-full bg-indigo-500/20 backdrop-blur px-3 py-1 text-sm font-medium text-indigo-200 border border-indigo-400/30">
                  {c}
                </span>
              ))}
            </div>
            
            {/* Title */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              {post.title}
            </h1>
            
            {/* Excerpt */}
            <p className="text-xl text-gray-300 leading-relaxed mb-8 max-w-3xl">
              {post.excerpt}
            </p>
            
            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-6 text-gray-400">
              <div className="flex items-center gap-2">
                <FiUser className="w-4 h-4" />
                <span>Modern Tech Agency</span>
              </div>
              <div className="flex items-center gap-2">
                <FiCalendar className="w-4 h-4" />
                <span>{formattedDate}</span>
              </div>
              <div className="flex items-center gap-2">
                <FiClock className="w-4 h-4" />
                <span>{readMins} min read</span>
              </div>
              <div className="flex items-center gap-2">
                <FiEye className="w-4 h-4" />
                <span>{Math.floor(Math.random() * 1000) + 500} views</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          
          {/* Action Buttons */}
          <div className="flex items-center justify-between mb-12 pb-6 border-b border-gray-200">
            <div className="flex items-center gap-4">
              <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-100 text-indigo-700 hover:bg-indigo-200 transition-colors">
                <FiBookmark className="w-4 h-4" />
                Save
              </button>
              <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors">
                <FiShare2 className="w-4 h-4" />
                Share
              </button>
            </div>
            
            <div className="text-sm text-gray-500">
              Published on {formattedDate}
            </div>
          </div>

          
          {/* Article Content */}
          <Reveal>
            <div className="prose prose-lg prose-gray max-w-none">
              {(post.content || []).map((paragraph, i) => (
                <p key={i} className="mb-6 text-gray-700 leading-relaxed text-lg">
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          {/* Article Footer */}
          <div className="mt-16 pt-8 border-t border-gray-200">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              {/* Share Buttons */}
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-gray-700">Share this article:</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      try {
                        navigator.clipboard?.writeText(window.location.href)
                        alert('Link copied to clipboard!')
                      } catch {}
                    }}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-indigo-100 text-indigo-700 hover:bg-indigo-200 transition-colors text-sm"
                  >
                    <FiShare2 className="w-4 h-4" />
                    Copy Link
                  </button>
                  <button className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors text-sm">
                    <FiBookmark className="w-4 h-4" />
                    Bookmark
                  </button>
                </div>
              </div>

              {/* Article Stats */}
              <div className="flex items-center gap-6 text-sm text-gray-500">
                <span>{words} words</span>
                <span>•</span>
                <span>{readMins} min read</span>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Navigation to Previous/Next Posts */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {(() => {
            const idx = blogPosts.findIndex(p => p.slug === slug)
            const prev = idx > 0 ? blogPosts[idx - 1] : null
            const next = idx >= 0 && idx < blogPosts.length - 1 ? blogPosts[idx + 1] : null
            
            if (!prev && !next) return null
            
            return (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {prev && (
                  <Link 
                    to={`/blog/${prev.slug}`}
                    className="group bg-white rounded-2xl p-6 border border-gray-200 hover:border-indigo-300 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                      <FiArrowLeft className="w-4 h-4" />
                      Previous Article
                    </div>
                    <h3 className="font-display font-semibold text-gray-900 group-hover:text-indigo-700 transition-colors">
                      {prev.title}
                    </h3>
                  </Link>
                )}
                
                {next && (
                  <Link 
                    to={`/blog/${next.slug}`}
                    className="group bg-white rounded-2xl p-6 border border-gray-200 hover:border-indigo-300 hover:shadow-lg transition-all duration-300 text-right md:ml-auto"
                  >
                    <div className="flex items-center justify-end gap-2 text-sm text-gray-500 mb-2">
                      Next Article
                      <FiArrowLeft className="w-4 h-4 rotate-180" />
                    </div>
                    <h3 className="font-display font-semibold text-gray-900 group-hover:text-indigo-700 transition-colors">
                      {next.title}
                    </h3>
                  </Link>
                )}
              </div>
            )
          })()}
        </div>
      </section>

      {/* JavaScript for reading progress */}
      <script dangerouslySetInnerHTML={{
        __html: `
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
      }} />
    </PageTransition>
  )
}

export default BlogPostPage

