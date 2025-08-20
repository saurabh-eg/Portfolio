import Seo from '../components/common/Seo.jsx'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { serviceIcons } from '../assets/images.js'
import PageTransition from '../components/common/PageTransition.jsx'
import Reveal from '../components/common/Reveal.jsx'
import Testimonials from '../components/sections/Testimonials.jsx'
import Hero from '../components/sections/Hero.jsx'
import LogoCloud from '../components/sections/LogoCloud.jsx'
import { FiArrowRight } from 'react-icons/fi'
import ImageWithFallback from '../components/common/ImageWithFallback.jsx'
import { company, testimonials as realTestimonials } from '../data/content.js'

const services = [
  { key: 'web-app-dev', title: 'Web & App Development', description: 'Custom websites, apps, and platforms built for performance and scale.' },
  { key: 'design-branding', title: 'Design & Branding', description: 'Beautiful, consistent, user-centered design systems and identities.' },
  { key: 'digital-marketing', title: 'Digital Marketing', description: 'Growth programs across SEO, content, email, and paid.' },
  { key: 'tech-support', title: 'Technology & Support', description: 'Reliable maintenance, hosting, and DevOps support.' },
  { key: 'business-solutions', title: 'Business Solutions', description: 'Automation, integrations, analytics, and more.' },
]

const testimonials = realTestimonials.map((t, i) => ({ id: i, ...t }))

function HomePage() {
  return (
    <PageTransition>
      <Seo
        title="Unlock Your Digital Potential | Modern Tech Agency"
        description="We build and grow modern digital products with web development, design, marketing, SEO, and WordPress solutions."
        ogTitle="Modern Tech Agency"
        ogDescription="Unlock your digital potential. We build it. We grow it."
      />

      <Hero />
      <LogoCloud />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <Reveal>
          <h2 className="text-2xl font-semibold">Our Services</h2>
          <div className="mt-8 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.key} delay={i * 0.05}>
                <Link to={`/services#${s.key}`} className="group rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
                  <div className="aspect-video w-full overflow-hidden rounded-lg bg-gray-100">
                    <ImageWithFallback src={serviceIcons[s.key]} alt="" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" fallbackSeed={s.key} />
                  </div>
                  <h3 className="mt-4 font-semibold text-gray-900">{s.title}</h3>
                  <p className="mt-2 text-sm text-gray-600">{s.description}</p>
                  <span className="mt-4 inline-flex items-center text-sm text-primary-700">Explore <FiArrowRight className="ml-1" /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid gap-8 md:grid-cols-3">
          <Reveal>
            <h3 className="font-semibold text-gray-900">Results-Driven</h3>
            <p className="mt-2 text-sm text-gray-600">We focus on measurable outcomes that move your business forward.</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h3 className="font-semibold text-gray-900">Cutting-Edge Innovation</h3>
            <p className="mt-2 text-sm text-gray-600">We adopt modern stacks and best practices for long-term success.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="font-semibold text-gray-900">Client-Centric Partnership</h3>
            <p className="mt-2 text-sm text-gray-600">We collaborate closely and communicate clearly from start to finish.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-2xl font-semibold">What Our Clients Say</h2>
          <div className="mt-8">
            <Testimonials items={testimonials} />
          </div>
        </div>
      </section>

      <section className="bg-primary-600">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl font-display font-semibold text-white">Ready to Unlock Your Digital Potential?</h2>
          <Link to="/contact" className="mt-6 inline-flex items-center rounded-md bg-white px-6 py-3 text-primary-700">
            Get a Free Consultation
          </Link>
        </div>
      </section>
    </PageTransition>
  )
}

export default HomePage

