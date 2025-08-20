import { useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import Seo from '../components/common/Seo.jsx'
import PageTransition from '../components/common/PageTransition.jsx'
import Reveal from '../components/common/Reveal.jsx'
import { serviceCategories } from '../data/content.js'
import { serviceIcons } from '../assets/images.js'
import { FiCheck, FiArrowRight } from 'react-icons/fi'

function ServiceCategoryPage() {
  const { category } = useParams()
  const data = useMemo(() => serviceCategories.find(c => c.id === category), [category])
  const title = data?.title || (category || '').replace(/-/g, ' ')

  return (
    <PageTransition>
      <Seo title={`${title} | Services`} description={`Deep dive into ${title} offerings`} />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            {/* Sidebar summary */}
            <aside className="lg:col-span-4">
              <div className="sticky top-28 rounded-2xl border border-gray-100 bg-white p-8 shadow-lg dark:bg-slate-900 dark:border-slate-800">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center mb-6 shadow-lg">
                  <img src={serviceIcons[data?.id || 'web-app-dev']} alt="" className="w-8 h-8" />
                </div>
                <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white leading-tight">{title}</h1>
                <p className="mt-3 text-gray-600 dark:text-gray-300">{data?.summary || `Explore our ${title} services in detail.`}</p>

                <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-xl bg-gray-50 p-3 dark:bg-slate-800">
                    <div className="text-gray-900 font-semibold dark:text-white">Tailored</div>
                    <div className="text-gray-600 dark:text-gray-300">Custom to your goals</div>
                  </div>
                  <div className="rounded-xl bg-gray-50 p-3 dark:bg-slate-800">
                    <div className="text-gray-900 font-semibold dark:text-white">Scalable</div>
                    <div className="text-gray-600 dark:text-gray-300">Built to grow</div>
                  </div>
                </div>

                <Link to="/contact" className="mt-6 inline-flex items-center rounded-xl bg-primary-600 px-5 py-3 font-semibold text-white shadow hover:bg-primary-700">
                  Start a project <FiArrowRight className="ml-2" />
                </Link>
              </div>
            </aside>

            {/* Main content */}
            <div className="lg:col-span-8">
              <div className="grid gap-6 sm:gap-8">
                {(data?.subServices || []).map((s) => (
                  <div key={s.title} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-lg dark:bg-slate-900 dark:border-slate-800">
                    <h2 className="font-display text-2xl font-semibold text-gray-900 dark:text-white">{s.title}</h2>
                    <p className="mt-2 text-gray-600 dark:text-gray-300">{s.description}</p>
                    <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {s.benefits.map((b) => (
                        <li key={b} className="flex items-center gap-2 text-gray-700 dark:text-gray-200">
                          <FiCheck className="text-green-500" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </PageTransition>
  )
}

export default ServiceCategoryPage

