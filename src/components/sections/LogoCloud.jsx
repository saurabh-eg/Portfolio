import { clientLogos } from '../../assets/images.js'

function LogoCloud() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 items-center opacity-80">
          {clientLogos.map((src, i) => (
            <div key={i} className="flex items-center justify-center">
              <img src={src} alt="Client logo" className="h-8 object-contain grayscale hover:grayscale-0 transition" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LogoCloud

