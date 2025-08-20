import { useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import Seo from '../components/common/Seo.jsx'
import PageTransition from '../components/common/PageTransition.jsx'
import Reveal from '../components/common/Reveal.jsx'
import { serviceCategories } from '../data/content.js'
import { serviceIcons } from '../assets/images.js'
import { FiArrowRight, FiCheck, FiClock, FiDollarSign, FiTrendingUp, FiShield, FiZap, FiTarget } from 'react-icons/fi'

const unslug = (slug) => slug.replace(/-/g, ' ').replace(/\b\w/g, (m) => m.toUpperCase())

const slugify = (str) => str.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

const accentFor = (id) => ({
  'web-app-dev': {
    gradient: 'bg-gradient-to-r from-blue-500 to-indigo-600',
    lightGradient: 'bg-gradient-to-br from-blue-50 to-indigo-100',
    text: 'text-blue-700',
    pill: 'bg-blue-50 text-blue-700 border-blue-200',
    button: 'bg-blue-600 hover:bg-blue-700',
    icon: 'text-blue-500',
  },
  'design-branding': {
    gradient: 'bg-gradient-to-r from-pink-500 to-rose-600',
    lightGradient: 'bg-gradient-to-br from-pink-50 to-rose-100',
    text: 'text-rose-700',
    pill: 'bg-rose-50 text-rose-700 border-rose-200',
    button: 'bg-rose-600 hover:bg-rose-700',
    icon: 'text-rose-500',
  },
  'digital-marketing': {
    gradient: 'bg-gradient-to-r from-amber-500 to-orange-600',
    lightGradient: 'bg-gradient-to-br from-amber-50 to-orange-100',
    text: 'text-orange-700',
    pill: 'bg-orange-50 text-orange-700 border-orange-200',
    button: 'bg-orange-600 hover:bg-orange-700',
    icon: 'text-orange-500',
  },
  'tech-support': {
    gradient: 'bg-gradient-to-r from-emerald-500 to-teal-600',
    lightGradient: 'bg-gradient-to-br from-emerald-50 to-teal-100',
    text: 'text-emerald-700',
    pill: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    button: 'bg-emerald-600 hover:bg-emerald-700',
    icon: 'text-emerald-500',
  },
  'emerging-tech': {
    gradient: 'bg-gradient-to-r from-violet-500 to-fuchsia-600',
    lightGradient: 'bg-gradient-to-br from-violet-50 to-fuchsia-100',
    text: 'text-fuchsia-700',
    pill: 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200',
    button: 'bg-fuchsia-600 hover:bg-fuchsia-700',
    icon: 'text-fuchsia-500',
  },
  'business-solutions': {
    gradient: 'bg-gradient-to-r from-cyan-500 to-sky-600',
    lightGradient: 'bg-gradient-to-br from-cyan-50 to-sky-100',
    text: 'text-sky-700',
    pill: 'bg-sky-50 text-sky-700 border-sky-200',
    button: 'bg-sky-600 hover:bg-sky-700',
    icon: 'text-sky-500',
  },
}[id] || {
  gradient: 'bg-gradient-to-r from-blue-500 to-indigo-600',
  lightGradient: 'bg-gradient-to-br from-blue-50 to-indigo-100',
  text: 'text-blue-700',
  pill: 'bg-blue-50 text-blue-700 border-blue-200',
  button: 'bg-blue-600 hover:bg-blue-700',
  icon: 'text-blue-500',
})

function SubServicePage() {
  const { category, subservice } = useParams()
  const cat = useMemo(() => serviceCategories.find((c) => c.id === category), [category])
  const sub = useMemo(
    () => (cat?.subServices || []).find((s) => slugify(s.title) === subservice),
    [cat, subservice]
  )

  const subTitle = sub?.title || unslug(subservice || '')
  const catTitle = cat?.title || unslug(category || '')
  const accent = accentFor(cat?.id)

  // Enhanced process based on category
  const getProcessSteps = () => {
    const baseProcess = [
      'Discovery workshop and success metrics definition',
      'Solution design with clear milestones and deliverables',
      'Implementation with iterative development and testing',
      'Quality assurance, performance, and accessibility validation',
      'Launch plan execution, handover, and team training',
    ]
    
    if (cat?.id === 'design-branding') {
      return [
        'Brand audit and competitive analysis',
        'User research and persona development',
        'Design exploration and concept validation',
        'Design system creation and documentation',
        'Implementation support and brand guidelines delivery',
      ]
    }
    
    if (cat?.id === 'digital-marketing') {
      return [
        'Marketing audit and competitive analysis',
        'Strategy development and channel selection',
        'Campaign creation and asset production',
        'Launch execution and performance monitoring',
        'Optimization cycles and performance reporting',
      ]
    }
    
    return baseProcess
  }

  const process = getProcessSteps()
  const deliverables = sub?.benefits || ['Comprehensive documentation', 'Implementation roadmap', 'Ongoing support plan']
  const technologies = sub?.technologies || []

  const related = (cat?.subServices || [])
    .filter((s) => slugify(s.title) !== subservice)
    .slice(0, 3)

  return (
    <PageTransition>
      <Seo title={`${subTitle} | ${catTitle}`} description={sub?.description || `Learn about ${subTitle} under ${catTitle}.`} />

      {/* Hero Section */}
      <section className={`relative py-20 overflow-hidden ${accent.lightGradient}`}>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0iIzMzMzMzMzEwIi8+Cjwvc3ZnPg==')] opacity-40"></div>
        
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <nav className="text-sm text-gray-600 mb-8">
              <Link to="/services" className="hover:underline">Services</Link>
              <span className="mx-2">/</span>
              <Link to={`/services/${category}`} className="hover:underline">{catTitle}</Link>
              <span className="mx-2">/</span>
              <span className="text-gray-900 font-medium">{subTitle}</span>
            </nav>

            <div className="flex items-start gap-6">
              <div className={`w-16 h-16 rounded-2xl ${accent.gradient} flex items-center justify-center shadow-xl`}>
                <img src={serviceIcons[cat?.id || 'web-app-dev']} alt="" className="w-8 h-8" />
              </div>
              <div className="flex-1">
                <div className={`inline-flex items-center rounded-full px-4 py-2 text-sm font-medium border mb-4 ${accent.pill}`}>
                  {catTitle}
                </div>
                <h1 className="font-display text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">{subTitle}</h1>
                <p className="text-xl text-gray-700 max-w-3xl leading-relaxed">{sub?.description || `Explore our comprehensive ${subTitle} offering under ${catTitle}.`}</p>
                
                {/* Quick Stats */}
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {sub?.pricing && (
                    <div className="flex items-center gap-3 bg-white/70 backdrop-blur rounded-xl p-4 border border-white/50">
                      <FiDollarSign className={`w-5 h-5 ${accent.icon}`} />
                      <div>
                        <div className="text-sm text-gray-600">Starting from</div>
                        <div className="font-semibold text-gray-900">{sub.pricing}</div>
                      </div>
                    </div>
                  )}
                  {sub?.timeline && (
                    <div className="flex items-center gap-3 bg-white/70 backdrop-blur rounded-xl p-4 border border-white/50">
                      <FiClock className={`w-5 h-5 ${accent.icon}`} />
                      <div>
                        <div className="text-sm text-gray-600">Timeline</div>
                        <div className="font-semibold text-gray-900">{sub.timeline}</div>
                      </div>
                    </div>
                  )}
                  <div className="flex items-center gap-3 bg-white/70 backdrop-blur rounded-xl p-4 border border-white/50">
                    <FiTrendingUp className={`w-5 h-5 ${accent.icon}`} />
                    <div>
                      <div className="text-sm text-gray-600">Success Rate</div>
                      <div className="font-semibold text-gray-900">98%+</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        {/* Content grid */}
        <div className="grid gap-12 lg:grid-cols-3">
          {/* Left: Details */}
          <div className="lg:col-span-2 space-y-10">
            {/* What you get */}
            <Reveal>
              <div className="group rounded-3xl border border-gray-200 bg-gradient-to-br from-white to-gray-50/50 p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center gap-3 mb-6">
                  <FiTarget className={`w-6 h-6 ${accent.icon}`} />
                  <h2 className="text-2xl font-display font-bold text-gray-900">What You Get</h2>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {deliverables.map((benefit, i) => (
                    <Reveal key={benefit} delay={i * 0.1}>
                      <div className="flex items-start gap-3 p-4 rounded-xl bg-white border border-gray-100 hover:border-gray-200 transition-colors">
                        <FiCheck className={`mt-1 ${accent.text} flex-shrink-0`} />
                        <span className="text-gray-700 font-medium">{benefit}</span>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Technologies */}
            {technologies.length > 0 && (
              <Reveal>
                <div className="group rounded-3xl border border-gray-200 bg-gradient-to-br from-white to-gray-50/50 p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
                  <div className="flex items-center gap-3 mb-6">
                    <FiZap className={`w-6 h-6 ${accent.icon}`} />
                    <h2 className="text-2xl font-display font-bold text-gray-900">Technologies We Use</h2>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {technologies.map((tech, i) => (
                      <Reveal key={tech} delay={i * 0.05}>
                        <span className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 hover:scale-105 ${accent.pill}`}>
                          {tech}
                        </span>
                      </Reveal>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}

            {/* Process */}
            <Reveal>
              <div className="group rounded-3xl border border-gray-200 bg-gradient-to-br from-white to-gray-50/50 p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center gap-3 mb-6">
                  <FiShield className={`w-6 h-6 ${accent.icon}`} />
                  <h2 className="text-2xl font-display font-bold text-gray-900">Our Delivery Process</h2>
                </div>
                <div className="space-y-4">
                  {process.map((step, i) => (
                    <Reveal key={i} delay={i * 0.1}>
                      <div className="flex items-start gap-4 p-4 rounded-xl bg-white border border-gray-100 hover:border-gray-200 transition-all duration-200 group/step">
                        <span className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold text-white ${accent.button} group-hover/step:scale-110 transition-transform`}>
                          {i + 1}
                        </span>
                        <div className="flex-1">
                          <span className="text-gray-700 font-medium leading-relaxed">{step}</span>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Enhanced FAQs */}
            <Reveal>
              <div className="group rounded-3xl border border-gray-200 bg-gradient-to-br from-white to-gray-50/50 p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
                <h2 className="text-2xl font-display font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
                <div className="space-y-6">
                  <div className="p-6 rounded-xl bg-white border border-gray-100">
                    <div className="font-semibold text-gray-900 mb-2">How long does a typical engagement take?</div>
                    <p className="text-gray-700">Timelines vary by scope and complexity. Most projects run {sub?.timeline || '4–12 weeks'} with clear milestones and regular check-ins to ensure we stay on track.</p>
                  </div>
                  <div className="p-6 rounded-xl bg-white border border-gray-100">
                    <div className="font-semibold text-gray-900 mb-2">Do you provide documentation and training?</div>
                    <p className="text-gray-700">Absolutely. We deliver comprehensive documentation, conduct team training sessions, and provide ongoing support to ensure smooth handover and long-term success.</p>
                  </div>
                  <div className="p-6 rounded-xl bg-white border border-gray-100">
                    <div className="font-semibold text-gray-900 mb-2">What's included in ongoing support?</div>
                    <p className="text-gray-700">Our support includes performance monitoring, security updates, technical assistance, and strategic guidance to help you maximize the value of your investment.</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: Enhanced Sidebar */}
          <aside className="lg:col-span-1 space-y-8">
            {/* Summary Card */}
            <Reveal>
              <div className="sticky top-32 rounded-3xl border border-gray-200 bg-gradient-to-br from-white to-gray-50/50 p-8 shadow-lg">
                <div className="text-sm text-gray-600 mb-2">Service Category</div>
                <div className={`inline-flex items-center rounded-full px-4 py-2 text-sm font-medium border mb-6 ${accent.pill}`}>
                  {catTitle}
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Why Choose This Service?</h3>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Outcome-focused delivery with measurable success metrics, transparent communication, 
                  and a proven track record of delivering exceptional results for our clients.
                </p>

                {/* Key Benefits */}
                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3 text-sm">
                    <FiCheck className={`w-4 h-4 ${accent.text}`} />
                    <span className="text-gray-700">Dedicated project manager</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <FiCheck className={`w-4 h-4 ${accent.text}`} />
                    <span className="text-gray-700">Weekly progress updates</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <FiCheck className={`w-4 h-4 ${accent.text}`} />
                    <span className="text-gray-700">Quality guarantee</span>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="space-y-3">
                  <Link 
                    to="/contact" 
                    className={`w-full inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 ${accent.button}`}
                  >
                    Request Proposal
                    <FiArrowRight className="ml-2" />
                  </Link>
                  <Link 
                    to="/portfolio" 
                    className="w-full inline-flex items-center justify-center rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-colors"
                  >
                    View Case Studies
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* Related Services */}
            {related.length > 0 && (
              <Reveal delay={0.2}>
                <div className="rounded-3xl border border-gray-200 bg-gradient-to-br from-white to-gray-50/50 p-8 shadow-lg">
                  <h3 className="text-lg font-semibold text-gray-900 mb-6">Related Services</h3>
                  <div className="space-y-3">
                    {related.map((r) => (
                      <Link 
                        key={r.title} 
                        to={`/services/${category}/${slugify(r.title)}`} 
                        className="group flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200"
                      >
                        <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                          {r.title}
                        </span>
                        <FiArrowRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-1 transition-all" />
                      </Link>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}

            {/* CTA */}
            <Reveal delay={0.3}>
              <div className="rounded-3xl border border-gray-200 bg-gradient-to-br from-blue-50 to-indigo-50 p-6 shadow-lg">
                <h3 className="font-display text-lg font-semibold text-gray-900 mb-3">Ready for Similar Results?</h3>
                <p className="text-sm text-gray-700 mb-6">Let's discuss how we can help transform your business with a custom solution.</p>
                
                <div className="space-y-3">
                  <Link 
                    to="/contact" 
                    className="w-full inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-blue-700 hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
                  >
                    Start Your Project
                    <FiArrowRight className="ml-2" />
                  </Link>
                  
                  <Link 
                    to="/support" 
                    className="w-full inline-flex items-center justify-center rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-colors"
                  >
                    Get Support
                  </Link>
                </div>
                
                {/* Legal Links */}
                <div className="mt-4 pt-4 border-t border-blue-200 text-center">
                  <div className="flex flex-wrap justify-center gap-3 text-xs text-blue-600">
                    <Link to="/terms" className="hover:text-blue-800">Terms</Link>
                    <Link to="/privacy" className="hover:text-blue-800">Privacy</Link>
                    <Link to="/refund" className="hover:text-blue-800">Refunds</Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </PageTransition>
  )
}

export default SubServicePage