import { Link } from 'react-router-dom'
import { heroImages } from '../../assets/images.js'
import { company } from '../../data/content.js'
import ImageWithFallback from '../common/ImageWithFallback.jsx'

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-gray-900">{company.tagline}</h1>
            <p className="mt-6 text-lg text-gray-600">{company.description}</p>
            <div className="mt-8 flex items-center gap-4">
              <Link to="/contact" className="inline-flex items-center rounded-md bg-primary-600 px-6 py-3 text-white hover:bg-primary-700">Get a Free Consultation</Link>
              <Link to="/portfolio" className="inline-flex items-center rounded-md border border-gray-300 px-6 py-3 text-gray-800 hover:bg-gray-100">View Our Portfolio</Link>
            </div>
          </div>
          <div className="relative h-72 sm:h-96 rounded-xl overflow-hidden shadow-lg">
            <ImageWithFallback
              src={heroImages.showcase}
              alt="Showcase"
              className="h-full w-full object-cover scale-105 hover:scale-100 transition-transform duration-700"
              fallbackSeed="hero"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary-600/40 to-teal-500/30" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

