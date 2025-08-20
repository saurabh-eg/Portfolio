import Seo from '../components/common/Seo.jsx'
import { Link, useSearchParams } from 'react-router-dom'
import PageTransition from '../components/common/PageTransition.jsx'
import Reveal from '../components/common/Reveal.jsx'
import { portfolioImages } from '../assets/images.js'
import { projects as projectData } from '../data/content.js'
import ImageWithFallback from '../components/common/ImageWithFallback.jsx'

const projects = projectData

const categories = [
  { id: 'all', label: 'All' },
  { id: 'web-app-dev', label: 'Web & App Dev' },
  { id: 'design-branding', label: 'Design & Branding' },
  { id: 'digital-marketing', label: 'Digital Marketing' },
]

function PortfolioPage() {
  const [params, setParams] = useSearchParams()
  const filter = params.get('cat') ?? 'all'
  const filtered = filter === 'all' ? projects : projects.filter((p) => p.category === filter)

  return (
    <PageTransition>
      <Seo title="Our Work | Modern Tech Agency" description="Explore our selected projects across development, design, and marketing." />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <Reveal>
          <h1 className="font-display text-3xl font-semibold text-gray-900">Showcasing Our Digital Masterpieces</h1>
          <p className="mt-4 max-w-3xl text-gray-600">A selection of projects that highlight our capabilities and outcomes.</p>
        </Reveal>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setParams(c.id === 'all' ? {} : { cat: c.id })}
              className={`rounded-full px-4 py-2 text-sm border ${filter === c.id ? 'bg-primary-600 text-white border-primary-600' : 'border-gray-200 hover:bg-gray-100'}`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.03}>
              <Link to={`/portfolio/${p.slug}`} className="group block rounded-xl overflow-hidden border border-gray-200 hover:shadow-lg">
                <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
                  <ImageWithFallback src={p.image || portfolioImages(i)} alt="Project" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" fallbackSeed={p.slug} />
                </div>
                <div className="p-4">
                  <h3 className="font-medium text-gray-900">{p.title}</h3>
                  <p className="text-xs text-gray-500 mt-1">{p.category}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </PageTransition>
  )
}

export default PortfolioPage

