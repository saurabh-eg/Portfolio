import Seo from '../components/common/Seo.jsx'
import PageTransition from '../components/common/PageTransition.jsx'
import Reveal from '../components/common/Reveal.jsx'
import { Link } from 'react-router-dom'
import { serviceCategories } from '../data/content.js'
import { serviceIcons } from '../assets/images.js'
import { FiArrowRight } from 'react-icons/fi'

function ExploreServicesPage() {
  return (
    <PageTransition>
      <Seo title="Explore Services | Modern Tech Agency" description="Browse all service categories and sub-services in one place." />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <Reveal>
          <div className="text-center mb-12">
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-gray-900">Explore Services</h1>
            <p className="mt-3 text-lg text-gray-600">Dive into our categories and sub-services to find the best fit for your project.</p>
          </div>
        </Reveal>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {serviceCategories.map((cat) => (
            <Reveal key={cat.id}>
              <div className="h-full bg-white rounded-2xl border border-gray-100 shadow-lg hover:shadow-2xl transition-all p-6 flex flex-col">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center shadow">
                    <img src={serviceIcons[cat.id]} alt="" className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900">{cat.title}</h2>
                    <p className="text-sm text-gray-600">{cat.summary}</p>
                  </div>
                </div>

                <ul className="mt-2 space-y-2 text-sm text-gray-700">
                  {cat.subServices.map((s) => (
                    <li key={s.title} className="flex items-center justify-between">
                      <span>{s.title}</span>
                      <Link to={`/services/${cat.id}`} className="text-blue-600 hover:text-blue-700">View</Link>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-4 border-t border-gray-100">
                  <Link to={`/services/${cat.id}`} className="inline-flex items-center text-blue-600 font-medium">
                    Explore {cat.title}
                    <FiArrowRight className="ml-2" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </PageTransition>
  )
}

export default ExploreServicesPage