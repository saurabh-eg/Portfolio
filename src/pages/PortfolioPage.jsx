import Seo from '../components/common/Seo.jsx'
import { Link, useSearchParams } from 'react-router-dom'
import PageTransition from '../components/common/PageTransition.jsx'
import Reveal from '../components/common/Reveal.jsx'
import { portfolioImages } from '../assets/images.js'
import { projects as projectData } from '../data/content.js'
import ImageWithFallback from '../components/common/ImageWithFallback.jsx'
import { FiArrowRight, FiExternalLink, FiEye, FiStar, FiFilter } from 'react-icons/fi'
import { useState } from 'react'

const projects = projectData

const categories = [
  { id: 'all', label: 'All Projects', icon: FiStar },
  { id: 'web-app-dev', label: 'Web & App Dev', icon: FiEye },
  { id: 'design-branding', label: 'Design & Branding', icon: FiStar },
  { id: 'digital-marketing', label: 'Digital Marketing', icon: FiArrowRight },
  { id: 'business-solutions', label: 'Business Solutions', icon: FiExternalLink },
  { id: 'tech-support', label: 'Tech & Support', icon: FiFilter },
  { id: 'emerging-tech', label: 'Emerging Tech', icon: FiStar },
]

function PortfolioPage() {
  const [params, setParams] = useSearchParams()
  const [viewMode, setViewMode] = useState('grid') // 'grid' or 'list'
  const filter = params.get('cat') ?? 'all'
  const filtered = filter === 'all' ? projects : projects.filter((p) => p.category === filter)

  return (
    <PageTransition>
      <Seo title="Our Work | Modern Tech Agency" description="Explore our selected projects across development, design, and marketing." />

      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-slate-50 via-purple-50/50 to-pink-50 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0iIzMzMzMzMzIwIi8+Cjwvc3ZnPg==')] opacity-30"></div>
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center">
              <div className="inline-flex items-center rounded-full bg-purple-100 px-4 py-2 mb-8">
                <span className="text-sm font-medium text-purple-900">🎨 Our Portfolio</span>
              </div>
              
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-gray-900 via-purple-800 to-pink-800 bg-clip-text text-transparent leading-tight mb-6">
                Showcasing Our Digital Masterpieces
              </h1>
              
              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-10">
                A collection of successful projects that highlight our expertise in creating exceptional digital experiences that drive results and delight users.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">200+</div>
                  <div className="text-sm text-gray-600">Projects Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">100+</div>
                  <div className="text-sm text-gray-600">Happy Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-600">98%</div>
                  <div className="text-sm text-gray-600">Success Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">5 Years</div>
                  <div className="text-sm text-gray-600">Experience</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Filter and Controls */}
      <section className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            
            {/* Category Filters */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 text-gray-600 font-medium">
                <FiFilter className="w-4 h-4" />
                <span className="text-sm">Filter by:</span>
              </div>
              
              {categories.map((c) => {
                const Icon = c.icon
                return (
                  <button
                    key={c.id}
                    onClick={() => setParams(c.id === 'all' ? {} : { cat: c.id })}
                    className={`group inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                      filter === c.id 
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg' 
                        : 'bg-white border border-gray-200 text-gray-700 hover:bg-purple-50 hover:border-purple-200 hover:text-purple-700 shadow-sm'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {c.label}
                  </button>
                )
              })}
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600 font-medium">View:</span>
              <div className="flex items-center bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`px-3 py-1 text-sm rounded-md transition-all duration-200 ${
                    viewMode === 'grid' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Grid
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`px-3 py-1 text-sm rounded-md transition-all duration-200 ${
                    viewMode === 'list' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  List
                </button>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-6 text-sm text-gray-600">
            Showing {filtered.length} of {projects.length} projects
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in">
              {filtered.map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.1}>
                  <Link 
                    to={`/portfolio/${p.slug}`} 
                    className="group block bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-lg hover:shadow-2xl hover:border-purple-200 transform hover:-translate-y-2 transition-all duration-300"
                  >
                    {/* Project Image */}
                    <div className="aspect-[4/3] bg-gradient-to-br from-purple-50 to-pink-50 overflow-hidden relative">
                      <ImageWithFallback 
                        src={p.image || portfolioImages(i)} 
                        alt="Project" 
                        className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" 
                        fallbackSeed={p.slug} 
                      />
                      <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/30 via-transparent to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      
                      {/* Overlay Badge */}
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur rounded-full px-3 py-1">
                        <span className="text-xs font-medium text-gray-700">{categories.find(c=>c.id===p.category)?.label || p.category}</span>
                      </div>
                    </div>
                    
                    {/* Project Info */}
                    <div className="p-6">
                      <h3 className="text-xl font-display font-semibold text-gray-900 mb-2 group-hover:text-purple-700 transition-colors">
                        {p.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-4 line-clamp-2">
                        {p.challenge}
                      </p>
                      
                      {/* Services Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {p.services.slice(0, 3).map((service) => (
                          <span 
                            key={service} 
                            className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700"
                          >
                            {service}
                          </span>
                        ))}
                      </div>
                      
                      {/* View Project Link */}
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div className="flex items-center text-purple-600 font-medium group-hover:text-purple-700 transition-colors">
                          <span className="text-sm">View Project</span>
                          <FiArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                        
                        <div className="flex items-center gap-2 text-gray-400">
                          <FiEye className="w-4 h-4" />
                          <span className="text-xs">{Math.floor(Math.random() * 1000) + 100} views</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              {filtered.map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.05}>
                  <Link 
                    to={`/portfolio/${p.slug}`} 
                    className="group flex flex-col md:flex-row bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-lg hover:shadow-2xl hover:border-purple-200 transition-all duration-300"
                  >
                    {/* Project Image */}
                    <div className="md:w-1/3 aspect-[4/3] md:aspect-auto bg-gradient-to-br from-purple-50 to-pink-50 overflow-hidden relative">
                      <ImageWithFallback 
                        src={p.image || portfolioImages(i)} 
                        alt="Project" 
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" 
                        fallbackSeed={p.slug} 
                      />
                    </div>
                    
                    {/* Project Info */}
                    <div className="md:w-2/3 p-8">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-2xl font-display font-semibold text-gray-900 mb-2 group-hover:text-purple-700 transition-colors">
                            {p.title}
                          </h3>
                          <p className="text-purple-600 font-medium text-sm">{p.client}</p>
                        </div>
                        
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700">
                          {categories.find(c=>c.id===p.category)?.label || p.category}
                        </span>
                      </div>
                      
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {p.challenge}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-2">
                          {p.services.slice(0, 4).map((service) => (
                            <span 
                              key={service} 
                              className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700"
                            >
                              {service}
                            </span>
                          ))}
                        </div>
                        
                        <div className="flex items-center text-purple-600 font-medium group-hover:text-purple-700 transition-colors">
                          <span>View Details</span>
                          <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}

          {/* Empty State */}
          {filtered.length === 0 && (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiStar className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No projects found</h3>
              <p className="text-gray-600">Try selecting a different category filter.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0iIzMzMzMzMzIwIi8+Cjwvc3ZnPg==')] opacity-20"></div>
        
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="text-4xl sm:text-5xl font-display font-bold text-white mb-6 leading-tight">
              Ready to Create Your 
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"> Success Story?</span>
            </h2>
            
            <p className="text-xl text-purple-100 mb-10 max-w-2xl mx-auto leading-relaxed">
              Let's discuss your project and create something amazing together. Get started with a free consultation.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link 
                to="/contact" 
                className="group inline-flex items-center rounded-2xl bg-gradient-to-r from-white to-purple-50 px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl hover:scale-105 transform transition-all duration-200"
              >
                <span className="text-gray-900 font-semibold">Start Your Project</span>
                <FiArrowRight className="ml-3 text-gray-900 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  )
}

export default PortfolioPage
