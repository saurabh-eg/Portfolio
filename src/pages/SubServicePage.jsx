import { useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import Seo from '../components/common/Seo.jsx'
import PageTransition from '../components/common/PageTransition.jsx'
import Reveal from '../components/common/Reveal.jsx'
import { serviceCategories } from '../data/content.js'
import { serviceIcons } from '../assets/images.js'
import { FiArrowRight, FiCheck } from 'react-icons/fi'

const unslug = (slug) => slug.replace(/-/g, ' ').replace(/\b\w/g, (m) => m.toUpperCase())

const slugify = (str) => str.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

const accentFor = (id) => ({
  'web-app-dev': {
    gradient: 'bg-gradient-to-r from-blue-500 to-indigo-600',
    text: 'text-blue-700',
    pill: 'bg-blue-50 text-blue-700',
    button: 'bg-blue-600 hover:bg-blue-700',
  },
  'design-branding': {
    gradient: 'bg-gradient-to-r from-pink-500 to-rose-600',
    text: 'text-rose-700',
    pill: 'bg-rose-50 text-rose-700',
    button: 'bg-rose-600 hover:bg-rose-700',
  },
  'digital-marketing': {
    gradient: 'bg-gradient-to-r from-amber-500 to-orange-600',
    text: 'text-orange-700',
    pill: 'bg-orange-50 text-orange-700',
    button: 'bg-orange-600 hover:bg-orange-700',
  },
  'tech-support': {
    gradient: 'bg-gradient-to-r from-emerald-500 to-teal-600',
    text: 'text-emerald-700',
    pill: 'bg-emerald-50 text-emerald-700',
    button: 'bg-emerald-600 hover:bg-emerald-700',
  },
  'emerging-tech': {
    gradient: 'bg-gradient-to-r from-violet-500 to-fuchsia-600',
    text: 'text-fuchsia-700',
    pill: 'bg-fuchsia-50 text-fuchsia-700',
    button: 'bg-fuchsia-600 hover:bg-fuchsia-700',
  },
  'business-solutions': {
    gradient: 'bg-gradient-to-r from-cyan-500 to-sky-600',
    text: 'text-sky-700',
    pill: 'bg-sky-50 text-sky-700',
    button: 'bg-sky-600 hover:bg-sky-700',
  },
}[id] || {
  gradient: 'bg-gradient-to-r from-blue-500 to-indigo-600',
  text: 'text-blue-700',
  pill: 'bg-blue-50 text-blue-700',
  button: 'bg-blue-600 hover:bg-blue-700',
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

  // Example expanded content
  const process = [
    'Discovery workshop and success metrics',
    'Solution design with milestones',
    'Implementation: iterative and test-driven',
    'QA, performance, and accessibility checks',
    'Launch plan, handover, and training',
  ]

  const deliverables = sub?.benefits || ['Documentation', 'Roadmap', 'Support plan']

  const related = (cat?.subServices || [])
    .filter((s) => slugify(s.title) !== subservice)
    .slice(0, 3)

  return (
    <PageTransition>
      <Seo title={`${subTitle} | ${catTitle}`} description={sub?.description || `Learn about ${subTitle} under ${catTitle}.`} />

      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16">
        {/* Breadcrumbs */}
        <Reveal>
          <nav className="text-sm text-gray-600">
            <Link to="/services" className="hover:underline">Services</Link>
            <span className="mx-1">/</span>
            <Link to={`/services/${category}`} className="hover:underline">{catTitle}</Link>
            <span className="mx-1">/</span>
            <span className="text-gray-900">{subTitle}</span>
          </nav>
        </Reveal>

        {/* Header */}
        <Reveal>
          <div className="mt-4 flex items-start gap-4">
            <div className={`w-12 h-12 rounded-xl ${accent.gradient} flex items-center justify-center shadow text-white`}>
              <img src={serviceIcons[cat?.id || 'web-app-dev']} alt="" className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-display text-4xl font-bold text-gray-900 leading-tight">{subTitle}</h1>
              <p className="mt-2 text-gray-700 max-w-3xl">{sub?.description || `Explore our ${subTitle} offering under ${catTitle}.`}</p>
            </div>
          </div>
        </Reveal>

        {/* Content grid */}
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          {/* Left: Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* What you get */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-gray-900">What you get</h2>
              <ul className="mt-4 grid sm:grid-cols-2 gap-3">
                {deliverables.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-gray-700">
                    <FiCheck className={`mt-0.5 ${accent.text}`} />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Process */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-gray-900">How we deliver</h2>
              <ol className="mt-4 space-y-3">
                {process.map((step, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold text-white ${accent.button}`}>{i + 1}</span>
                    <span className="text-gray-700">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* FAQs (sample) */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-gray-900">FAQs</h2>
              <div className="mt-4 space-y-4 text-gray-700 text-sm">
                <div>
                  <div className="font-semibold">How long does a typical engagement take?</div>
                  <p>Timelines vary by scope; most projects run 4–12 weeks with clear milestones.</p>
                </div>
                <div>
                  <div className="font-semibold">Do you provide documentation and training?</div>
                  <p>Yes. We deliver docs and train your team to ensure smooth handover.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Sidebar */}
          <aside className="lg:col-span-1 space-y-6">
            {/* Summary */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className="text-sm text-gray-600">Category</div>
              <div className={`mt-1 inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${accent.pill}`}>{catTitle}</div>
              <p className="mt-4 text-sm text-gray-700">Outcomes-focused delivery with clear success metrics and strong communication cadence.</p>
            </div>

            {/* Related sub-services */}
            {related.length ? (
              <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h3 className="text-sm font-semibold text-gray-900">Related services</h3>
                <div className="mt-3 grid gap-2">
                  {related.map((r) => (
                    <Link key={r.title} to={`/services/${category}/${slugify(r.title)}`} className="flex items-center justify-between rounded-lg border border-gray-100 bg-gray-50 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      <span className="truncate">{r.title}</span>
                      <FiArrowRight className="ml-2 text-gray-500" />
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}

            {/* CTA */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <h3 className="text-sm font-semibold text-gray-900">Need a tailored plan?</h3>
              <p className="mt-2 text-sm text-gray-700">We’ll propose the right scope, milestones, and team for your needs.</p>
              <div className="mt-4 flex items-center gap-2">
                <Link to="/contact" className={`inline-flex items-center rounded-lg px-4 py-2 text-sm font-semibold text-white ${accent.button}`}>Request a proposal</Link>
                <Link to="/portfolio" className="inline-flex items-center rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:border-gray-400">View case studies</Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </PageTransition>
  )
}

export default SubServicePage