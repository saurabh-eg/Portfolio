import Seo from '../components/common/Seo.jsx'
import Reveal from '../components/common/Reveal.jsx'
import { serviceIcons } from '../assets/images.js'
import { serviceCategories } from '../data/content.js'
import PageTransition from '../components/common/PageTransition.jsx'

const categories = serviceCategories.map((c) => ({ id: c.id, title: c.title, blurb: c.summary, subServices: c.subServices }))

function ServicesPage() {
  return (
    <PageTransition>
      <Seo
        title="Our Services | Modern Tech Agency"
        description="Comprehensive digital solutions: development, design, marketing, support, emerging tech, and business solutions."
      />

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <Reveal>
            <h1 className="font-display text-3xl font-semibold text-gray-900">Our Comprehensive Digital Solutions</h1>
            <p className="mt-4 max-w-3xl text-gray-600">We provide end-to-end services to design, build, launch, and grow modern digital products across web, mobile, and the cloud.</p>
          </Reveal>
        </div>
      </section>

      <section className="sticky top-16 z-30 bg-white/80 backdrop-blur border-y border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 overflow-x-auto">
          <div className="flex items-center gap-3">
            {categories.map((c) => (
              <a key={c.id} href={`#${c.id}`} className="whitespace-nowrap rounded-full border border-gray-200 px-3 py-1 text-sm text-gray-700 hover:bg-gray-100">{c.title}</a>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        {categories.map((c) => (
          <section id={c.id} key={c.id}>
            <Reveal>
              <div className="grid lg:grid-cols-3 gap-6 items-start">
                <div className="lg:col-span-1">
                  <h2 className="text-2xl font-semibold text-gray-900">{c.title}</h2>
                  <p className="mt-2 text-gray-600">{c.blurb}</p>
                </div>
                <div className="lg:col-span-2">
                  <div className="grid gap-6 grid-cols-1 sm:grid-cols-2">
                    {c.subServices.map((s, i) => (
                      <Reveal key={s.title} delay={i * 0.03}>
                        <div className="rounded-xl overflow-hidden border border-gray-200 hover:shadow-lg">
                          <div className="aspect-video bg-gray-100 overflow-hidden">
                            <img src={serviceIcons[c.id] || serviceIcons['web-app-dev']} alt="" className="h-full w-full object-cover" loading="lazy" />
                          </div>
                          <div className="p-5">
                            <h3 className="font-medium text-gray-900">{s.title}</h3>
                            <p className="mt-2 text-sm text-gray-600">{s.description}</p>
                            <ul className="mt-3 list-disc pl-5 text-sm text-gray-600 space-y-1">
                              {s.benefits.map((b) => (<li key={b}>{b}</li>))}
                            </ul>
                          </div>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </section>
        ))}
      </div>

      <section className="bg-primary-600">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl font-display font-semibold text-white">Ready to Unlock Your Digital Potential?</h2>
          <a href="/contact" className="mt-6 inline-flex items-center rounded-md bg-white px-6 py-3 text-primary-700">Get a Free Consultation</a>
        </div>
      </section>
    </PageTransition>
  )
}

export default ServicesPage

