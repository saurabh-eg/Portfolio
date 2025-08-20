import { useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import Seo from '../components/common/Seo.jsx'
import PageTransition from '../components/common/PageTransition.jsx'
import Reveal from '../components/common/Reveal.jsx'
import { serviceCategories, projects } from '../data/content.js'
import { serviceIcons } from '../assets/images.js'
import { FiCheck, FiArrowRight, FiClock, FiDollarSign, FiTrendingUp, FiZap, FiUsers, FiAward } from 'react-icons/fi'

const slugify = (str) => str.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

const accentFor = (id) => ({
  'web-app-dev': {
    gradient: 'from-blue-500 to-indigo-600',
    lightGradient: 'from-blue-50 to-indigo-100',
    text: 'text-blue-700',
    icon: 'text-blue-500',
    button: 'bg-blue-600 hover:bg-blue-700',
  },
  'design-branding': {
    gradient: 'from-pink-500 to-rose-600',
    lightGradient: 'from-pink-50 to-rose-100',
    text: 'text-rose-700',
    icon: 'text-rose-500',
    button: 'bg-rose-600 hover:bg-rose-700',
  },
  'digital-marketing': {
    gradient: 'from-amber-500 to-orange-600',
    lightGradient: 'from-amber-50 to-orange-100',
    text: 'text-orange-700',
    icon: 'text-orange-500',
    button: 'bg-orange-600 hover:bg-orange-700',
  },
  'tech-support': {
    gradient: 'from-emerald-500 to-teal-600',
    lightGradient: 'from-emerald-50 to-teal-100',
    text: 'text-emerald-700',
    icon: 'text-emerald-500',
    button: 'bg-emerald-600 hover:bg-emerald-700',
  },
  'emerging-tech': {
    gradient: 'from-violet-500 to-fuchsia-600',
    lightGradient: 'from-violet-50 to-fuchsia-100',
    text: 'text-fuchsia-700',
    icon: 'text-fuchsia-500',
    button: 'bg-fuchsia-600 hover:bg-fuchsia-700',
  },
  'business-solutions': {
    gradient: 'from-cyan-500 to-sky-600',
    lightGradient: 'from-cyan-50 to-sky-100',
    text: 'text-sky-700',
    icon: 'text-sky-500',
    button: 'bg-sky-600 hover:bg-sky-700',
  },
}[id] || {
  gradient: 'from-blue-500 to-indigo-600',
  lightGradient: 'from-blue-50 to-indigo-100',
  text: 'text-blue-700',
  icon: 'text-blue-500',
  button: 'bg-blue-600 hover:bg-blue-700',
})

function ServiceCategoryPage() {
  const { category } = useParams()
  const data = useMemo(() => serviceCategories.find(c => c.id === category), [category])
  const title = data?.title || (category || '').replace(/-/g, ' ')
  const accent = accentFor(data?.id)

  const relatedProjects = useMemo(() => projects.filter(p => p.category === category).slice(0, 3), [category])

  return (
    <PageTransition>
      <Seo title={`${title} | Services`} description={`Explore ${title} services, benefits, and related work.`} />

      {/* Enhanced Hero */}
      <section className={`relative py-24 overflow-hidden bg-gradient-to-br ${accent.lightGradient}`}>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0iIzMzMzMzMzEwIi8+Cjwvc3ZnPg==')] opacity-40"></div>
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid gap-12 lg:grid-cols-12 items-start">
              {/* Enhanced Sidebar */}
              <aside className="lg:col-span-4">
                <div className="sticky top-32 rounded-3xl border border-white/50 bg-white/80 backdrop-blur-xl p-8 shadow-2xl">
                  <div className={`w-20 h-20 rounded-3xl bg-gradient-to-r ${accent.gradient} flex items-center justify-center mb-8 shadow-xl`}>
                    <img src={serviceIcons[data?.id || 'web-app-dev']} alt="" className="w-10 h-10" />
                  </div>
                  
                  <h1 className="font-display text-4xl font-bold text-gray-900 leading-tight mb-4">{title}</h1>
                  <p className="text-lg text-gray-700 mb-8 leading-relaxed">{data?.summary || `Explore our comprehensive ${title} services.`}</p>

                  {/* Category Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="rounded-2xl bg-gradient-to-br from-gray-50 to-white p-4 border border-gray-100">
                      <FiZap className={`w-6 h-6 ${accent.icon} mb-2`} />
                      <div className="text-gray-900 font-semibold">Fast Delivery</div>
                      <div className="text-sm text-gray-600">{data?.deliveryTime || '4-12 weeks'}</div>
                    </div>
                    <div className="rounded-2xl bg-gradient-to-br from-gray-50 to-white p-4 border border-gray-100">
                      <FiUsers className={`w-6 h-6 ${accent.icon} mb-2`} />
                      <div className="text-gray-900 font-semibold">Expert Team</div>
                      <div className="text-sm text-gray-600">Senior specialists</div>
                    </div>
                    <div className="rounded-2xl bg-gradient-to-br from-gray-50 to-white p-4 border border-gray-100">
                      <FiTrendingUp className={`w-6 h-6 ${accent.icon} mb-2`} />
                      <div className="text-gray-900 font-semibold">Proven Results</div>
                      <div className="text-sm text-gray-600">98% success rate</div>
                    </div>
                    <div className="rounded-2xl bg-gradient-to-br from-gray-50 to-white p-4 border border-gray-100">
                      <FiAward className={`w-6 h-6 ${accent.icon} mb-2`} />
                      <div className="text-gray-900 font-semibold">Quality First</div>
                      <div className="text-sm text-gray-600">Premium standards</div>
                    </div>
                  </div>

                  {/* Pricing Info */}
                  {data?.pricing && (
                    <div className={`rounded-2xl bg-gradient-to-r ${accent.gradient} p-6 mb-8 text-white`}>
                      <div className="flex items-center gap-3 mb-2">
                        <FiDollarSign className="w-5 h-5" />
                        <span className="font-semibold">Investment</span>
                      </div>
                      <div className="text-2xl font-bold mb-2">{data.pricing}</div>
                      <div className="text-sm opacity-90">Transparent, value-driven pricing</div>
                    </div>
                  )}

                  <Link 
                    to="/contact" 
                    className={`w-full inline-flex items-center justify-center rounded-2xl px-8 py-4 font-semibold text-white shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-200 ${accent.button}`}
                  >
                    Start Your Project 
                    <FiArrowRight className="ml-2" />
                  </Link>
                </div>
              </aside>

              {/* Main content */}
              <div className="lg:col-span-8">
                <div className="mb-8">
                  <span className="text-sm font-medium text-gray-600 mb-2 block">Service Category</span>
                  <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">Our {title} Services</h2>
                  <p className="text-gray-700 leading-relaxed">{data?.description}</p>
                </div>

                {/* Enhanced Sub-services */}
                <div className="space-y-8">
                  {(data?.subServices || []).map((s, index) => (
                    <Reveal key={s.title} delay={index * 0.1}>
                      <div className="group rounded-3xl border border-gray-200 bg-white p-8 shadow-lg hover:shadow-2xl hover:border-gray-300 transform hover:-translate-y-1 transition-all duration-300">
                        <div className="flex flex-col lg:flex-row gap-6">
                          {/* Service Content */}
                          <div className="flex-1">
                            <h3 className="font-display text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-700 transition-colors">
                              {s.title}
                            </h3>
                            <p className="text-gray-700 mb-6 leading-relaxed">{s.description}</p>

                            {/* Pricing & Timeline */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                              {s.pricing && (
                                <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
                                  <FiDollarSign className={`w-5 h-5 ${accent.icon}`} />
                                  <div>
                                    <div className="text-xs text-gray-600 uppercase tracking-wide font-semibold">Investment</div>
                                    <div className="font-semibold text-gray-900">{s.pricing}</div>
                                  </div>
                                </div>
                              )}
                              {s.timeline && (
                                <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
                                  <FiClock className={`w-5 h-5 ${accent.icon}`} />
                                  <div>
                                    <div className="text-xs text-gray-600 uppercase tracking-wide font-semibold">Timeline</div>
                                    <div className="font-semibold text-gray-900">{s.timeline}</div>
                                  </div>
                                </div>
                              )}
                            </div>

                            {/* Benefits */}
                            <div className="grid sm:grid-cols-2 gap-3 mb-6">
                              {s.benefits.map((b) => (
                                <div key={b} className="flex items-start gap-3 p-3 rounded-xl bg-gradient-to-r from-gray-50 to-white border border-gray-100">
                                  <FiCheck className={`mt-0.5 ${accent.text} flex-shrink-0`} />
                                  <span className="text-sm text-gray-700 font-medium">{b}</span>
                                </div>
                              ))}
                            </div>

                            {/* Technologies */}
                            {s.technologies && s.technologies.length > 0 && (
                              <div className="mb-6">
                                <div className="text-sm font-semibold text-gray-900 mb-3">Technologies & Tools</div>
                                <div className="flex flex-wrap gap-2">
                                  {s.technologies.map((tech) => (
                                    <span key={tech} className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${accent.text} bg-gray-50 border border-gray-200`}>
                                      {tech}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}

                            <Link 
                              to={`/services/${data?.id}/${slugify(s.title)}`} 
                              className={`inline-flex items-center font-semibold ${accent.text} hover:underline group-hover:translate-x-1 transition-transform`}
                            >
                              Learn More About {s.title}
                              <FiArrowRight className="ml-2" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>

                {/* Enhanced Related work */}
                {relatedProjects.length > 0 && (
                  <div className="mt-16">
                    <Reveal>
                      <h3 className="text-3xl font-display font-bold text-gray-900 mb-8">Success Stories</h3>
                      <div className="grid gap-8 lg:grid-cols-2">
                        {relatedProjects.map((p, index) => (
                          <Reveal key={p.slug} delay={index * 0.1}>
                            <Link 
                              to={`/portfolio/${p.slug}`} 
                              className="group rounded-3xl border border-gray-200 bg-white overflow-hidden shadow-lg hover:shadow-2xl hover:border-gray-300 transform hover:-translate-y-1 transition-all duration-300"
                            >
                              <div className="aspect-video overflow-hidden relative">
                                <img 
                                  src={p.image} 
                                  alt="" 
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                              </div>
                              <div className="p-6">
                                <div className="text-sm font-medium text-gray-500 mb-2">{p.client}</div>
                                <div className="text-xl font-display font-bold text-gray-900 mb-3 group-hover:text-blue-700 transition-colors">
                                  {p.title}
                                </div>
                                <div className="text-gray-600 line-clamp-2 mb-4">{p.challenge}</div>
                                <div className="flex items-center text-sm font-medium text-blue-600">
                                  <span>View Case Study</span>
                                  <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                                </div>
                              </div>
                            </Link>
                          </Reveal>
                        ))}
                      </div>
                    </Reveal>
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  )
}

export default ServiceCategoryPage