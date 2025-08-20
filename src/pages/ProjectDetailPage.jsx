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
      <Seo title={`Project: ${slug}`} description={`Case study and visuals for ${slug}`} />

      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
        <Reveal>
          <Link to="/portfolio" className="text-sm text-primary-700">← Back to Portfolio</Link>
          <h1 className="mt-4 font-display text-3xl font-semibold text-gray-900">{project?.title || slug?.replace(/-/g, ' ')}</h1>
        </Reveal>

        <div className="mt-8 grid gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-gray-700">
            <div><span className="font-medium text-gray-900">Client:</span> {project?.client}</div>
            <div><span className="font-medium text-gray-900">Core Services:</span> {project?.services?.join(', ')}</div>
            <div><span className="font-medium text-gray-900">Outcome:</span> {project?.outcome}</div>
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

          <div className="mt-6 aspect-video bg-gray-100 rounded-xl overflow-hidden">
            {project?.image && <img src={project.image} alt="Project" className="h-full w-full object-cover" loading="lazy" />}
          </div>
        </div>
      </section>
    </PageTransition>
  )
}

export default ProjectDetailPage

