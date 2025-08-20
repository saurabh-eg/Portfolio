import { clientLogos } from '../../assets/images.js'

// Duplicate logos to create a seamless infinite scroll
const looped = [...clientLogos, ...clientLogos]

function LogoCloud() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="relative overflow-hidden">
          {/* Edge fade */}
          <div className="pointer-events-none absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-white to-transparent z-10" />

          <div className="whitespace-nowrap flex items-center gap-10 animate-logo-marquee will-change-transform">
            {looped.map((src, i) => (
              <div key={i} className="inline-flex items-center justify-center shrink-0 opacity-80 hover:opacity-100 transition-opacity">
                <img src={src} alt="Client logo" className="h-8 sm:h-9 md:h-10 object-contain grayscale hover:grayscale-0 transition" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default LogoCloud

