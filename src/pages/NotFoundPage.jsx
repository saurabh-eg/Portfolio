import { Link } from 'react-router-dom'
import PageTransition from '../components/common/PageTransition.jsx'

function NotFoundPage() {
  return (
    <PageTransition>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h1 className="text-6xl font-display font-bold text-gray-900">404</h1>
        <p className="mt-4 text-gray-600">The page you’re looking for doesn’t exist.</p>
        <Link to="/" className="mt-6 inline-flex items-center rounded-md bg-primary-600 px-6 py-3 text-white hover:bg-primary-700">Go Home</Link>
      </section>
    </PageTransition>
  )
}

export default NotFoundPage

