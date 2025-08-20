import Seo from '../components/common/Seo.jsx'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import PageTransition from '../components/common/PageTransition.jsx'
import Reveal from '../components/common/Reveal.jsx'
import { FiCalendar, FiClock, FiArrowRight, FiSearch, FiTag } from 'react-icons/fi'
import { blogPosts } from '../data/content.js'

const posts = blogPosts
const allCategories = Array.from(new Set(blogPosts.flatMap(p => p.categories || [])))

function BlogListPage() {
  const [active, setActive] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  
  // Filter posts by category and search term
  const filteredByCategory = active === 'All' ? posts : posts.filter(p => (p.categories || []).includes(active))
  const visible = searchTerm 
    ? filteredByCategory.filter(p => 
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : filteredByCategory

  return (
    <PageTransition>
      <Seo title="Blog | Modern Tech Agency" description="Insights on development, design, SEO, and growth." />

      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-slate-50 via-indigo-50/50 to-purple-50 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0iIzMzMzMzMzIwIi8+Cjwvc3ZnPg==')] opacity-30"></div>
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center">
              <div className="inline-flex items-center rounded-full bg-indigo-100 px-4 py-2 mb-8">
                <span className="text-sm font-medium text-indigo-900">📝 Our Blog</span>
              </div>
              
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-gray-900 via-indigo-800 to-purple-800 bg-clip-text text-transparent leading-tight mb-6">
                Insights & Stories from the Digital World
              </h1>
              
              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-10">
                Discover the latest trends, best practices, and expert insights on web development, design, and digital strategy.
              </p>

              {/* Search Bar */}
              <div className="relative max-w-md mx-auto mb-8">
                <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all duration-200 bg-white/80 backdrop-blur"
                />
              </div>

              {/* Stats */}
              <div className="flex justify-center items-center gap-8 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <FiTag className="w-4 h-4 text-indigo-500" />
                  <span>{posts.length} Articles</span>
                </div>
                <div className="flex items-center gap-2">
                  <FiClock className="w-4 h-4 text-purple-500" />
                  <span>Weekly Updates</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Filter Section */}
      <section className="bg-white border-b border-gray-100 sticky top-16 z-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="font-display text-lg font-semibold text-gray-900">
                {searchTerm ? `Search results for "${searchTerm}"` : `${active} Articles`}
                <span className="ml-2 text-sm font-normal text-gray-500">({visible.length} found)</span>
              </h2>
              
              <div className="flex flex-wrap items-center gap-2">
                {['All', ...allCategories].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActive(cat)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                      active === cat 
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg' 
                        : 'bg-gray-100 text-gray-700 hover:bg-indigo-50 hover:text-indigo-700 hover:scale-105'
                    }`}
                    aria-pressed={active === cat}
                  >
                    <FiTag className="w-3 h-3" />
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {visible.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in">
              {visible.map((p, i) => {
                const contentText = (p.content || []).join(' ')
                const words = contentText.split(/\s+/).filter(Boolean).length
                const readMins = Math.max(1, Math.round(words / 200))
                const formattedDate = p.date ? new Date(p.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : ''
                const cover = `https://picsum.photos/seed/blog-${p.slug}/600/400`
                
                return (
                  <Reveal key={p.slug} delay={i * 0.1}>
                    <Link
                      to={`/blog/${p.slug}`}
                      className="group block bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-lg hover:shadow-2xl hover:border-indigo-300 transform hover:-translate-y-2 hover:scale-105 transition-all duration-300"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <img 
                          src={cover} 
                          alt={p.title} 
                          loading="lazy" 
                          className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent"></div>
                        
                        {/* Hover Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-indigo-600/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        
                        {/* Meta Info */}
                        <div className="absolute bottom-4 left-4 right-4">
                          <div className="flex items-center justify-between">
                            <div className="inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur px-3 py-1 text-xs font-medium text-gray-700">
                              <FiCalendar className="w-3 h-3" />
                              <span>{formattedDate}</span>
                            </div>
                            <div className="inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur px-3 py-1 text-xs font-medium text-gray-700">
                              <FiClock className="w-3 h-3" />
                              <span>{readMins} min</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-6">
                        <div className="flex flex-wrap gap-2 mb-3">
                          {(p.categories || []).slice(0, 2).map(c => (
                            <span key={c} className="inline-flex items-center rounded-full bg-indigo-100 px-2.5 py-1 text-xs font-medium text-indigo-700">
                              {c}
                            </span>
                          ))}
                        </div>
                        
                        <h3 className="font-display text-xl font-semibold text-gray-900 group-hover:text-indigo-700 transition-colors line-clamp-2 mb-3">
                          {p.title}
                        </h3>
                        
                        <p className="text-gray-600 line-clamp-3 leading-relaxed mb-4">
                          {p.excerpt}
                        </p>
                        
                        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                          <div className="inline-flex items-center text-indigo-600 font-medium group-hover:text-indigo-700 transition-colors">
                            <span className="text-sm">Read Article</span>
                            <FiArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </div>
                          
                          <div className="text-xs text-gray-400">
                            {words} words
                          </div>
                        </div>
                      </div>
                    </Link>
                  </Reveal>
                )
              })}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiSearch className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No articles found</h3>
              <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  )
}

export default BlogListPage

