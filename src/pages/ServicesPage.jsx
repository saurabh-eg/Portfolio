import Seo from '../components/common/Seo.jsx'
import Reveal from '../components/common/Reveal.jsx'
import { serviceIcons, subServiceImages } from '../assets/images.js'
import { serviceCategories } from '../data/content.js'
import PageTransition from '../components/common/PageTransition.jsx'
import { FiArrowRight, FiCheck, FiStar } from 'react-icons/fi'
import { Link } from 'react-router-dom'

const categories = serviceCategories.map((c) => ({ id: c.id, title: c.title, blurb: c.summary, subServices: c.subServices }))

// Slugify helper for sub-service URLs
const slugify = (str) => str.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

function ServicesPage() {
  return (
    <PageTransition>
      <Seo
        title="Our Services | Modern Tech Agency"
        description="Comprehensive digital solutions: development, design, marketing, support, emerging tech, and business solutions."
      />

      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-slate-50 via-blue-50/50 to-indigo-50 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0iIzMzMzMzMzIwIi8+Cjwvc3ZnPg==')] opacity-30"></div>
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center">
              <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 mb-8">
                <span className="text-sm font-medium text-blue-900">🎯 Digital Solutions</span>
              </div>
              
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-800 bg-clip-text text-transparent leading-tight mb-6">
                Our Comprehensive Digital Solutions
              </h1>
              
              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                We provide end-to-end services to design, build, launch, and grow modern digital products across web, mobile, and the cloud with cutting-edge technology.
              </p>
              
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6">
                <Link 
                  to="/contact" 
                  className="group inline-flex items-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-indigo-700 transform hover:-translate-y-0.5 transition-all duration-200"
                >
                  <span className="text-white font-semibold">Get Started</span>
                  <FiArrowRight className="ml-2 text-white group-hover:translate-x-1 transition-transform" />
                </Link>
                
                <Link 
                  to="/portfolio" 
                  className="group inline-flex items-center rounded-xl border-2 border-gray-300 bg-white/80 backdrop-blur px-8 py-4 text-lg font-semibold text-gray-700 hover:bg-white hover:border-blue-300 hover:text-blue-700 shadow-sm hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-200"
                >
                  <FiStar className="mr-2 group-hover:scale-110 transition-transform" />
                  View Case Studies
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Navigation */}
      <section className="sticky top-16 z-30 bg-white/90 backdrop-blur-md border-y border-gray-100 shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 overflow-x-auto">
          <div className="flex items-center gap-3">
            {categories.map((c) => (
              <a 
                key={c.id} 
                href={`#${c.id}`} 
                className="group whitespace-nowrap rounded-full bg-white border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700 shadow-sm hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-200"
              >
                {c.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Services Sections */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 space-y-24">
        {categories.map((c, categoryIndex) => (
          <section id={c.id} key={c.id}>
            <Reveal delay={categoryIndex * 0.1}>
              <div className="grid lg:grid-cols-3 gap-12 items-start">
                {/* Category Header */}
                <div className="lg:col-span-1 lg:sticky lg:top-32">
                  <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 border border-gray-100 shadow-lg hover:shadow-2xl hover:border-blue-200 transform hover:-translate-y-1 transition-all duration-300 group relative">
                    <div className="aspect-video w-full bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl overflow-hidden mb-6 shadow-md group-hover:shadow-lg transition-shadow duration-200 relative">
                      <img 
                        src={serviceIcons[c.id] || serviceIcons['web-app-dev']} 
                        alt={c.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-indigo-500/10"></div>
                    </div>
                    <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">{c.title}</h2>
                    <p className="text-lg text-gray-600 leading-relaxed mb-6">{c.blurb}</p>
                    
                    {/* Category Stats */}
                    {(serviceCategories.find(cat => cat.id === c.id)?.pricing || serviceCategories.find(cat => cat.id === c.id)?.clientResults) && (
                      <div className="bg-blue-50 rounded-lg p-4 mb-6 border border-blue-100">
                        {serviceCategories.find(cat => cat.id === c.id)?.pricing && (
                          <div className="mb-2">
                            <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">Starting From</span>
                            <p className="text-sm font-semibold text-gray-800">{serviceCategories.find(cat => cat.id === c.id)?.pricing}</p>
                          </div>
                        )}
                        {serviceCategories.find(cat => cat.id === c.id)?.clientResults && (
                          <div>
                            <span className="text-xs font-semibold text-green-600 uppercase tracking-wide">Results</span>
                            <p className="text-sm font-medium text-gray-700">{serviceCategories.find(cat => cat.id === c.id)?.clientResults}</p>
                          </div>
                        )}
                      </div>
                    )}
                    
                    <Link to={`/services/${c.id}`} className="inline-flex items-center text-white font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 rounded-xl shadow-lg hover:from-blue-700 hover:to-indigo-700 hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400">
                      <span>Explore {c.title}</span>
                      <FiArrowRight className="ml-2" />
                    </Link>
                  </div>
                </div>
                {/* Services Grid */}
                <div className="lg:col-span-2">
                  <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 animate-fade-in">
                    {c.subServices.map((s, i) => (
                      <Reveal key={s.title} delay={i * 0.1}>
                        <div className="group bg-white rounded-2xl border border-gray-100 shadow-lg hover:shadow-2xl hover:border-blue-300 transform hover:-translate-y-2 transition-all duration-300 overflow-hidden">
                          {/* Service Image/Icon */}
                          <div className="aspect-video bg-gradient-to-br from-blue-50 to-indigo-50 overflow-hidden relative">
                            <img 
                              src={subServiceImages[slugify(s.title)] || serviceIcons[c.id] || serviceIcons['web-app-dev']} 
                              alt={s.title} 
                              className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" 
                              loading="lazy" 
                            />
                            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-indigo-500/10"></div>
                          </div>
                          {/* Service Content */}
                          <div className="p-6">
                            <h3 className="text-xl font-display font-semibold text-gray-900 mb-3 group-hover:text-blue-700 transition-colors">
                              {s.title}
                            </h3>
                            
                            <p className="text-gray-600 leading-relaxed mb-4">{s.description}</p>
                            
                            {/* Pricing and Timeline */}
                            {(s.pricing || s.timeline) && (
                              <div className="grid grid-cols-2 gap-4 mb-4 p-3 bg-gray-50 rounded-lg">
                                {s.pricing && (
                                  <div>
                                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Starting At</span>
                                    <p className="text-sm font-semibold text-blue-600">{s.pricing}</p>
                                  </div>
                                )}
                                {s.timeline && (
                                  <div>
                                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Timeline</span>
                                    <p className="text-sm font-semibold text-gray-700">{s.timeline}</p>
                                  </div>
                                )}
                              </div>
                            )}
                            
                            {/* Benefits List */}
                            <div className="space-y-2 mb-4">
                              {s.benefits.slice(0, 3).map((b) => (
                                <div key={b} className="flex items-start gap-2">
                                  <FiCheck className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                  <span className="text-sm text-gray-600">{b}</span>
                                </div>
                              ))}
                            </div>
                            
                            {/* Technologies */}
                            {s.technologies && (
                              <div className="mb-4">
                                <div className="flex flex-wrap gap-1">
                                  {s.technologies.slice(0, 3).map((tech) => (
                                    <span key={tech} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
                                      {tech}
                                    </span>
                                  ))}
                                  {s.technologies.length > 3 && (
                                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                                      +{s.technologies.length - 3} more
                                    </span>
                                  )}
                                </div>
                              </div>
                            )}
                            
                            {/* Learn More Link */}
                            <div className="mt-6 pt-4 border-t border-gray-100">
                              <Link to={`/services/${c.id}/${slugify(s.title)}`} className="flex items-center text-blue-600 font-medium group-hover:text-blue-700 transition-colors">
                                <span className="text-sm">Learn More</span>
                                <FiArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </section>
        ))}
      </div>

      {/* CTA Section */}
      <section className="relative py-24 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1zbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0iIzMzMzMzMzIwIi8+Cjwvc3ZnPg==')] opacity-20"></div>
        
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <div className="mb-8">
              <div className="inline-flex items-center rounded-full bg-white/10 backdrop-blur px-4 py-2 mb-6">
                <span className="text-sm font-medium text-blue-200">🚀 Ready to Start?</span>
              </div>
              
              <h2 className="text-4xl sm:text-5xl font-display font-bold text-white mb-6 leading-tight">
                Ready to Transform Your 
                <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent"> Digital Presence?</span>
              </h2>
              
              <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
                Let's discuss your project and create a custom solution that drives results. Get started with a free consultation.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link 
                to="/contact" 
                className="group inline-flex items-center rounded-2xl bg-gradient-to-r from-white to-blue-50 px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl hover:scale-105 transform transition-all duration-200"
              >
                <span className="text-gray-900 font-semibold">Get a Free Consultation</span>
                <FiArrowRight className="ml-3 text-gray-900 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link 
                to="/portfolio" 
                className="group inline-flex items-center rounded-2xl border-2 border-white/30 bg-white/10 backdrop-blur px-8 py-4 text-lg font-semibold text-white hover:bg-white/20 hover:border-white/50 transition-all duration-200"
              >
                View Case Studies
                <FiStar className="ml-3 w-5 h-5 group-hover:scale-110 transition-transform" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  )
}

export default ServicesPage