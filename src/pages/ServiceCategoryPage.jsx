import { useParams } from 'react-router-dom'
import Seo from '../components/common/Seo.jsx'
import PageTransition from '../components/common/PageTransition.jsx'
import Reveal from '../components/common/Reveal.jsx'

function ServiceCategoryPage() {
  const { category } = useParams()

  return (
    <PageTransition>
      <Seo title={`Services: ${category}`} description={`Details for ${category} services`} />
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <Reveal>
          <h1 className="font-display text-3xl font-semibold text-gray-900 capitalize">{category?.replace(/-/g, ' ')}</h1>
          <p className="mt-4 text-gray-600">Deep dive into our {category?.replace(/-/g, ' ')} offerings.</p>
        </Reveal>
      </section>
    </PageTransition>
  )
}

export default ServiceCategoryPage

