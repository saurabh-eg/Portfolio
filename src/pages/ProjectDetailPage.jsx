import { useParams, Link } from 'react-router-dom'
import Seo from '../components/common/Seo.jsx'
import PageTransition from '../components/common/PageTransition.jsx'
import Reveal from '../components/common/Reveal.jsx'
import { projects } from '../data/content.js'

function ProjectDetailPage() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  return (
    <PageTransition>
      <Seo title={project?.title || `Project: ${slug}`} description={project?.outcome || `Case study and visuals for ${slug}`} />

      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
        <Reveal>
          <Link to="/portfolio" className="text-sm text-primary-700">← Back to Portfolio</Link>
          <h1 className="mt-4 font-display text-4xl font-bold text-gray-900 leading-tight">{project?.title || slug?.replace(/-/g, ' ')}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
            {project?.client && <span className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-gray-700">Client: {project.client}</span>}
            {project?.category && <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-blue-700">Category: {project.category}</span>}
            {project?.services?.map((s) => (
              <span key={s} className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-indigo-700">{s}</span>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid gap-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-gray-700">
            <div><span className="font-medium text-gray-900">Client:</span> {project?.client}</div>
            <div><span className="font-medium text-gray-900">Core Services:</span> {project?.services?.join(', ')}</div>
            <div><span className="font-medium text-gray-900">Outcome:</span> {project?.outcome}</div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white flex items-center justify-center shadow">
                <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
              </div>
              <div>
                <div className="text-sm text-gray-500">Results at a glance</div>
                <div className="font-semibold text-gray-900">{project?.outcome}</div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-semibold text-gray-900">Challenge</h2>
            <p className="mt-2 text-gray-700">{project?.challenge}</p>
          </div>
          <div>
            <h2 className="font-semibold text-gray-900">Solution</h2>
            <p className="mt-2 text-gray-700">{project?.solution}</p>
          </div>
          <div>
            <h2 className="font-semibold text-gray-900">Outcome</h2>
            <p className="mt-2 text-gray-700">{project?.outcome}</p>
          </div>

          <div className="mt-2 aspect-video bg-gray-100 rounded-xl overflow-hidden">
            {project?.image && <img src={project.image} alt="Project" className="h-full w-full object-cover" loading="lazy" />}
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link to="/contact" className="btn-primary">Start a similar project</Link>
            {(() => {
              const idx = projects.findIndex(p => p.slug === slug)
              const prev = idx > 0 ? projects[idx - 1] : null
              const next = idx >= 0 && idx < projects.length - 1 ? projects[idx + 1] : null
              return (
                <div className="flex items-center gap-3 text-sm">
                  {prev && <Link to={`/portfolio/${prev.slug}`} className="text-gray-700 hover:text-primary-700">← {prev.title}</Link>}
                  {next && prev && <span className="text-gray-300">|</span>}
                  {next && <Link to={`/portfolio/${next.slug}`} className="text-gray-700 hover:text-primary-700">{next.title} →</Link>}
                </div>
              )
            })()}
          </div>
        </div>
      </section>
    </PageTransition>
  )
}

export default ProjectDetailPage

