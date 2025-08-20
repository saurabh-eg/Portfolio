import { Link } from 'react-router-dom'
import { heroImages } from '../../assets/images.js'
import { company } from '../../data/content.js'
import ImageWithFallback from '../common/ImageWithFallback.jsx'
import { FiArrowRight, FiPlay } from 'react-icons/fi'

function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background: simple image with blur and soft overlay for readability */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src={heroImages.showcase}
          alt="Hero background"
          className="h-full w-full object-cover scale-[1.01]"
          fallbackSeed="hero-bg"
        />
        <div className="absolute inset-0 bg-black/35" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center rounded-full bg-white/15 px-4 py-2 mb-6">
            <span className="text-sm font-medium text-white">🚀 Digital Innovation Experts</span>
          </div>

          {/* Headline with better desktop rhythm and more breathing space */}
          <h1 className="font-display text-[40px] sm:text-[52px] lg:text-[64px] font-extrabold tracking-tight text-white drop-shadow-lg leading-[1.15]">
            <span className="block">Unlock Your Digital Potential.</span>
            <span className="block">We Build It. We Grow It.</span>
          </h1>

          <p className="mt-6 text-xl text-white/90 max-w-3xl mx-auto drop-shadow-sm">{company.description}</p>

          <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 justify-center">
            <Link
              to="/contact"
              className="group inline-flex items-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4 text-lg font-semibold text-white shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-indigo-700 transform hover:-translate-y-0.5 transition-all duration-200"
              style={{ color: 'white !important' }}
            >
              <span className="text-white font-semibold">Get a Free Consultation</span>
              <FiArrowRight className="ml-2 text-white group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              to="/portfolio"
              className="group inline-flex items-center rounded-xl border-2 border-white/30 bg-white/20 px-8 py-4 text-lg font-semibold text-white hover:bg-white/30 hover:border-white/40 shadow-sm hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-200 backdrop-blur-[2px]"
            >
              <FiPlay className="mr-2 group-hover:scale-110 transition-transform" />
              View Our Work
            </Link>
          </div>

          {/* Trust badges row */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-white">
            <div className="inline-flex items-center gap-2 rounded-xl bg-black/40 px-3 py-2 shadow">
              <svg className="h-4 w-4 text-emerald-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 00-1.414-1.414L7 12.172 4.707 9.879A1 1 0 103.293 11.293l3 3a1 1 0 001.414 0l9-9z" clipRule="evenodd"/></svg>
              <span>98% client satisfaction</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl bg-black/40 px-3 py-2 shadow">
              <svg className="h-4 w-4 text-blue-500" viewBox="0 0 20 20" fill="currentColor"><path d="M2 5a2 2 0 012-2h2.5a1 1 0 01.894.553L8.618 5H16a2 2 0 012 2v1H2V5z"/><path fillRule="evenodd" d="M2 9h16v4a2 2 0 01-2 2H4a2 2 0 01-2-2V9zm5 2a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd"/></svg>
              <span>50+ projects delivered</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl bg-black/40 px-3 py-2 shadow">
              <svg className="h-4 w-4 text-indigo-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 2a1 1 0 01.894.553l1.618 3.236 3.571.519a1 1 0 01.554 1.706l-2.584 2.52.61 3.558a1 1 0 01-1.451 1.054L10 13.347l-3.212 1.689a1 1 0 01-1.451-1.054l.61-3.558-2.584-2.52A1 1 0 014.917 6.31l3.571-.52L10.106 2.553A1 1 0 0110 2z" clipRule="evenodd"/></svg>
              <span>Top-tier performance</span>
            </div>
          </div>

          {/* Social proof row */}
          <div className="mt-8 flex items-center justify-center">
            <div className="flex -space-x-2">
              {[1,2,3,4,5].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-400 to-indigo-400 border-2 border-white/80 flex items-center justify-center shadow-sm">
                  <span className="text-white text-xs font-bold drop-shadow">{String.fromCharCode(64 + i)}</span>
                </div>
              ))}
            </div>
            <div className="ml-4 bg-black/40 px-4 py-2 rounded-full">

              <div className="flex items-center">
                {[1,2,3,4,5].map((i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-300 drop-shadow" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm text-white/90 drop-shadow-sm">Trusted by 100+ businesses</p>
            </div>
          </div>
        </div>

        {/* Visual panel removed in favor of background image */}
      </div>
    </section>
  )
}

export default Hero

