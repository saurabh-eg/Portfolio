import Seo from '../components/common/Seo.jsx'
import PageTransition from '../components/common/PageTransition.jsx'
import Reveal from '../components/common/Reveal.jsx'

const team = Array.from({ length: 6 }).map((_, i) => ({
  id: i,
  name: `Team Member ${i + 1}`,
  role: ['CEO', 'CTO', 'Lead Designer', 'Lead Developer', 'Marketing Lead', 'SEO Specialist'][i],
}))

function AboutPage() {
  return (
    <PageTransition>
      <Seo title="About Us | Modern Tech Agency" description="Pioneering digital futures with innovation, collaboration, excellence, integrity, and impact." />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <Reveal>
          <h1 className="font-display text-3xl font-semibold text-gray-900">Pioneering Digital Futures, Together</h1>
          <p className="mt-4 max-w-3xl text-gray-600">We are a team of builders, designers, and strategists crafting products that help businesses grow and thrive.</p>
        </Reveal>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-xl font-semibold text-gray-900">Our Team</h2>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((m, i) => (
              <Reveal key={m.id} delay={i * 0.03}>
                <div className="rounded-xl border border-gray-200 p-6 text-center">
                  <div className="mx-auto h-24 w-24 rounded-full bg-gray-200" />
                  <h3 className="mt-4 font-medium text-gray-900">{m.name}</h3>
                  <p className="text-sm text-gray-600">{m.role}</p>
                  <div className="mt-3 text-xs text-primary-700">LinkedIn • Portfolio</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary-600">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl font-display font-semibold text-white">Ready to Unlock Your Digital Potential?</h2>
          <a href="/contact" className="mt-6 inline-flex items-center rounded-md bg-white px-6 py-3 text-primary-700">Get a Free Consultation</a>
        </div>
      </section>
    </PageTransition>
  )
}

export default AboutPage

