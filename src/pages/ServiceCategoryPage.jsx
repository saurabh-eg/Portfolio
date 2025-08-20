import { useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import Seo from '../components/common/Seo.jsx'
import PageTransition from '../components/common/PageTransition.jsx'
import Reveal from '../components/common/Reveal.jsx'
import { serviceCategories, projects } from '../data/content.js'
import { serviceIcons } from '../assets/images.js'
import { FiCheck, FiArrowRight } from 'react-icons/fi'

function ServiceCategoryPage() {
  const { category } = useParams()
  const data = useMemo(() => serviceCategories.find(c => c.id === category), [category])
  const title = data?.title || (category || '').replace(/-/g, ' ')

  const relatedProjects = useMemo(() => projects.filter(p => p.category === category).slice(0, 3), [category])

  return (
    <PageTransition>
      <Seo title={`${title} | Services`} description={`Explore ${title} services, benefits, and related work.`} />

      {/* Hero */}
      <section className="relative py-16 sm:py-20 bg-gradient-to-br from-slate-50 via-blue-50/50 to-indigo-50 overflow-hidden">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12 items-start">
              {/* Sidebar summary */}
              <aside className="lg:col-span-4">
                <div className="sticky top-28 rounded-2xl border border-gray-100 bg-white p-8 shadow-lg">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center mb-6 shadow-lg">
                    <img src={serviceIcons[data?.id || 'web-app-dev']} alt="" className="w-8 h-8" />
                  </div>
                  <h1 className="font-display text-3xl font-bold text-gray-900 leading-tight">{title}</h1>
                  <p className="mt-3 text-gray-600">{data?.summary || `Explore our ${title} services in detail.`}</p>

                  <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-xl bg-gray-50 p-3">
                      <div className="text-gray-900 font-semibold">Tailored</div>
                      <div className="text-gray-600">Custom to your goals</div>
                    </div>
                    <div className="rounded-xl bg-gray-50 p-3">
                      <div className="text-gray-900 font-semibold">Scalable</div>
                      <div className="text-gray-600">Built to grow</div>
                    </div>
                  </div>

                  <Link to="/contact" className="mt-6 inline-flex items-center rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white shadow hover:bg-blue-700">
                    Start a project <FiArrowRight className="ml-2" />
                  </Link>
                </div>
              </aside>

              {/* Main content */}
              <div className="lg:col-span-8">
                {/* Sub-services */}
                <div className="grid gap-6 sm:gap-8">
                  {(data?.subServices || []).map((s) => (
                    <div key={s.title} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-lg">
                      <h2 className="font-display text-2xl font-semibold text-gray-900">{s.title}</h2>
                      <p className="mt-2 text-gray-600">{s.description}</p>
                      <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {s.benefits.map((b) => (
                          <li key={b} className="flex items-center gap-2 text-gray-700">
                            <FiCheck className="text-green-500" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4">
                        <Link to={`/services/${data?.id}/${s.title.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`} className="inline-flex items-center text-blue-600 font-medium">
                          Learn more <FiArrowRight className="ml-2" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Related work */}
                {relatedProjects.length > 0 && (
                  <div className="mt-12">
                    <h3 className="text-2xl font-display font-semibold text-gray-900 mb-4">Related Work</h3>
                    <div className="grid gap-6 sm:grid-cols-2">
                      {relatedProjects.map((p) => (
                        <Link key={p.slug} to={`/portfolio/${p.slug}`} className="group rounded-2xl border border-gray-100 bg-white overflow-hidden shadow hover:shadow-lg">
                          <div className="aspect-video overflow-hidden">
                            <img src={p.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                          </div>
                          <div className="p-5">
                            <div className="text-sm text-gray-500">{p.client}</div>
                            <div className="text-lg font-semibold text-gray-900">{p.title}</div>
                            <div className="mt-1 text-gray-600 line-clamp-2">{p.challenge}</div>
                          </div>
                        </Link>
                      ))}
                    </div>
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