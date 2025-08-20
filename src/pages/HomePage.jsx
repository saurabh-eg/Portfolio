import Seo from '../components/common/Seo.jsx'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { serviceIcons } from '../assets/images.js'
import PageTransition from '../components/common/PageTransition.jsx'
import Reveal from '../components/common/Reveal.jsx'
import Testimonials from '../components/sections/Testimonials.jsx'
import Hero from '../components/sections/Hero.jsx'
import LogoCloud from '../components/sections/LogoCloud.jsx'
import { FiArrowRight } from 'react-icons/fi'
import { company, testimonials as realTestimonials, serviceCategories } from '../data/content.js'

// Helper for deep links to sub-services
const slugify = (str) => str.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

const services = [
  { key: 'web-app-dev', title: 'Web & App Development', description: 'Custom websites, apps, and platforms built for performance and scale.' },
  { key: 'design-branding', title: 'Design & Branding', description: 'Beautiful, consistent, user-centered design systems and identities.' },
  { key: 'digital-marketing', title: 'Digital Marketing', description: 'Growth programs across SEO, content, email, and paid.' },
  { key: 'tech-support', title: 'Technology & Support', description: 'Reliable maintenance, hosting, and DevOps support.' },
  { key: 'business-solutions', title: 'Business Solutions', description: 'Automation, integrations, analytics, and more.' },
]

const testimonials = realTestimonials.map((t, i) => ({ id: i, ...t }))

function HomePage() {
  return (
    <PageTransition>
      <Seo
        title="Unlock Your Digital Potential | Modern Tech Agency"
        description="We build and grow modern digital products with web development, design, marketing, SEO, and WordPress solutions."
        ogTitle="Modern Tech Agency"
        ogDescription="Unlock your digital potential. We build it. We grow it."
      />

      <Hero />
      <LogoCloud />

      {/* Redesigned Services Section */}
      <section className="py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-14">
              <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 mb-5">
                <span className="text-sm font-medium text-blue-900">✨ What We Do Best</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-display font-bold text-gray-900 mb-3">
                Services engineered for outcomes
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Strategy, design, and engineering working together to ship business impact fast.
              </p>
            </div>

            {/* Single-grid card layout with consistent heights and clear CTAs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {serviceCategories.map((cat, i) => (
                <Reveal key={cat.id} delay={i * 0.06}>
                  <div className="group relative h-full rounded-2xl border border-gray-200 bg-white p-7 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col">
                    {/* Decorative accent */}
                    <div className={`pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full transition ${
                      ({
                        'web-app-dev': 'bg-blue-500/5 group-hover:bg-blue-500/10',
                        'design-branding': 'bg-pink-500/5 group-hover:bg-pink-500/10',
                        'digital-marketing': 'bg-amber-500/5 group-hover:bg-amber-500/10',
                        'tech-support': 'bg-emerald-500/5 group-hover:bg-emerald-500/10',
                        'emerging-tech': 'bg-violet-500/5 group-hover:bg-violet-500/10',
                        'business-solutions': 'bg-cyan-500/5 group-hover:bg-cyan-500/10',
                      }[cat.id] || 'bg-blue-500/5 group-hover:bg-blue-500/10')
                    }`} />

                    {/* Header */}
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow text-white ${
                        ({
                          'web-app-dev': 'bg-gradient-to-r from-blue-500 to-indigo-600',
                          'design-branding': 'bg-gradient-to-r from-pink-500 to-rose-600',
                          'digital-marketing': 'bg-gradient-to-r from-amber-500 to-orange-600',
                          'tech-support': 'bg-gradient-to-r from-emerald-500 to-teal-600',
                          'emerging-tech': 'bg-gradient-to-r from-violet-500 to-fuchsia-600',
                          'business-solutions': 'bg-gradient-to-r from-cyan-500 to-sky-600',
                        }[cat.id] || 'bg-gradient-to-r from-blue-500 to-indigo-600')
                      }`}>
                        <img src={serviceIcons[cat.id] || serviceIcons['web-app-dev']} alt="" className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">{cat.title}</h3>
                        <p className="text-sm text-gray-600 mt-1">
                          {cat.summary || 'We provide end-to-end strategy, design, and engineering to ship business results fast.'}
                        </p>
                      </div>
                    </div>

                    {/* Sub-services links */}
                    <div className="mt-4 grid grid-cols-1 gap-2">
                      {cat.subServices.slice(0, 3).map((s) => (
                        <Link key={s.title} to={`/services/${cat.id}`} className="flex items-center justify-between rounded-lg border border-gray-100 bg-gray-50 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100">
                          <span className="truncate">{s.title}</span>
                          <FiArrowRight className="ml-3 shrink-0 text-gray-500" />
                        </Link>
                      ))}
                    </div>

                    {/* CTA buttons */}
                    <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                      <Link to={`/services/${cat.id}`} className={`inline-flex items-center rounded-lg px-4 py-2 text-sm font-semibold text-white hover:opacity-95 ${
                        ({
                          'web-app-dev': 'bg-blue-600 hover:bg-blue-700',
                          'design-branding': 'bg-rose-600 hover:bg-rose-700',
                          'digital-marketing': 'bg-orange-600 hover:bg-orange-700',
                          'tech-support': 'bg-emerald-600 hover:bg-emerald-700',
                          'emerging-tech': 'bg-fuchsia-600 hover:bg-fuchsia-700',
                          'business-solutions': 'bg-sky-600 hover:bg-sky-700',
                        }[cat.id] || 'bg-blue-600 hover:bg-blue-700')
                      }`}>
                        View {cat.title}
                        <FiArrowRight className="ml-2" />
                      </Link>
                      <Link to="/contact" className={`inline-flex items-center rounded-lg border px-4 py-2 text-sm font-semibold hover:bg-white ${
                        ({
                          'web-app-dev': 'border-blue-200 text-blue-700 hover:border-blue-300',
                          'design-branding': 'border-rose-200 text-rose-700 hover:border-rose-300',
                          'digital-marketing': 'border-orange-200 text-orange-700 hover:border-orange-300',
                          'tech-support': 'border-emerald-200 text-emerald-700 hover:border-emerald-300',
                          'emerging-tech': 'border-fuchsia-200 text-fuchsia-700 hover:border-fuchsia-300',
                          'business-solutions': 'border-sky-200 text-sky-700 hover:border-sky-300',
                        }[cat.id] || 'border-blue-200 text-blue-700 hover:border-blue-300')
                      }`}>
                        Get a Quote
                      </Link>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-16">
              <div className="inline-flex items-center rounded-full bg-gradient-to-r from-emerald-100 to-teal-100 px-4 py-2 mb-6">
                <span className="text-sm font-medium text-emerald-900">🎯 Why Choose Us</span>
              </div>
              <h2 className="text-4xl font-display font-bold bg-gradient-to-r from-gray-900 to-emerald-800 bg-clip-text text-transparent mb-6">
                Built for Success
              </h2>
            </div>
            
            <div className="grid gap-12 md:grid-cols-3">
              <Reveal delay={0.1}>
                <div className="text-center group">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transform group-hover:-translate-y-1 transition-all duration-200">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-display font-semibold text-gray-900 mb-4">Results-Driven</h3>
                  <p className="text-lg text-gray-600 leading-relaxed">We focus on measurable outcomes that move your business forward with data-backed strategies.</p>
                </div>
              </Reveal>
              
              <Reveal delay={0.2}>
                <div className="text-center group">
                  <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transform group-hover:-translate-y-1 transition-all duration-200">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-display font-semibold text-gray-900 mb-4">Cutting-Edge Innovation</h3>
                  <p className="text-lg text-gray-600 leading-relaxed">We adopt modern stacks and best practices for long-term success and scalability.</p>
                </div>
              </Reveal>
              
              <Reveal delay={0.3}>
                <div className="text-center group">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transform group-hover:-translate-y-1 transition-all duration-200">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-display font-semibold text-gray-900 mb-4">Client-Centric Partnership</h3>
                  <p className="text-lg text-gray-600 leading-relaxed">We collaborate closely and communicate clearly from start to finish of every project.</p>
                </div>
              </Reveal>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-16">
              <div className="inline-flex items-center rounded-full bg-gradient-to-r from-yellow-100 to-orange-100 px-4 py-2 mb-6">
                <span className="text-sm font-medium text-orange-900">⭐ Client Stories</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-display font-bold bg-gradient-to-r from-gray-900 to-orange-800 bg-clip-text text-transparent mb-6">
                What Our Clients Say
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Don't just take our word for it. Here's what our satisfied clients have to say about working with us.
              </p>
            </div>
            
            <Testimonials items={testimonials} />
          </Reveal>
        </div>
      </section>

      <section className="relative py-24 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0iIzMzMzMzMzIwIi8+Cjwvc3ZnPg==')] opacity-20"></div>
        
        {/* Floating elements */}
        <div className="absolute top-20 left-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl"></div>
        
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <div className="mb-8">
              <div className="inline-flex items-center rounded-full bg-white/10 backdrop-blur px-4 py-2 mb-6">
                <span className="text-sm font-medium text-blue-200">🚀 Ready to Start?</span>
              </div>
              
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white mb-6 leading-tight">
                Ready to Unlock Your 
                <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent"> Digital Potential?</span>
              </h2>
              
              <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
                Let's transform your vision into a digital reality. Get started with a free consultation and discover how we can accelerate your growth.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
              <Link 
                to="/contact" 
                className="group inline-flex items-center rounded-2xl bg-gradient-to-r from-white to-blue-50 px-8 py-4 text-lg font-semibold text-gray-900 shadow-xl hover:shadow-2xl hover:scale-105 transform transition-all duration-200"
              >
                <span className="text-gray-900 font-semibold">Get a Free Consultation</span>
                <FiArrowRight className="ml-3 text-gray-900 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link 
                to="/portfolio" 
                className="group inline-flex items-center rounded-2xl border-2 border-white/30 bg-white/10 backdrop-blur px-8 py-4 text-lg font-semibold text-white hover:bg-white/20 hover:border-white/50 transition-all duration-200"
              >
                View Our Work
                <svg className="ml-3 w-5 h-5 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                  <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                </svg>
              </Link>
            </div>
            
            {/* Additional Help Link */}
            <div className="text-center">
              <Link to="/support" className="text-gray-600 hover:text-blue-600 text-sm font-medium">
                Need help? Visit our Support Center →
              </Link>
            </div>
            
            <div className="mt-12 flex items-center justify-center gap-8 text-blue-200">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-medium">Free Consultation</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-medium">No Long-term Contracts</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-medium">Expert Team</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  )
}

export default HomePage

