import { useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import Seo from '../components/common/Seo.jsx'
import PageTransition from '../components/common/PageTransition.jsx'
import Reveal from '../components/common/Reveal.jsx'
import { serviceCategories } from '../data/content.js'
import { FiArrowRight } from 'react-icons/fi'

const unslug = (slug) => slug.replace(/-/g, ' ').replace(/\b\w/g, (m) => m.toUpperCase())

function SubServicePage() {
  const { category, subservice } = useParams()
  const cat = useMemo(() => serviceCategories.find(c => c.id === category), [category])
  const sub = useMemo(() => (cat?.subServices || []).find(s => s.title.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') === subservice), [cat, subservice])

  const subTitle = sub?.title || unslug(subservice || '')
  const catTitle = cat?.title || unslug(category || '')

  return (
    <PageTransition>
      <Seo title={`${subTitle} | ${catTitle}`} description={sub?.description || `Learn about ${subTitle} under ${catTitle}.`} />

      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
        <Reveal>
          <Link to={`/services/${category}`} className="text-sm text-blue-700">← Back to {catTitle}</Link>
          <h1 className="mt-4 font-display text-4xl font-bold text-gray-900 leading-tight">{subTitle}</h1>
          <p className="mt-3 text-gray-700">{sub?.description}</p>
        </Reveal>

        {sub?.benefits?.length ? (
          <div className="mt-8 grid gap-3">
            <h2 className="text-lg font-semibold text-gray-900">What you get</h2>
            <ul className="list-disc pl-6 text-gray-700">
              {sub.benefits.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-10 flex items-center justify-between">
          <Link to="/contact" className="btn-primary">Request a proposal</Link>
          <Link to="/portfolio" className="inline-flex items-center text-blue-700 font-medium">View related case studies <FiArrowRight className="ml-2" /></Link>
        </div>
      </section>
    </PageTransition>
  )
}

export default SubServicePage