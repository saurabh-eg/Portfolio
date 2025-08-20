import Seo from '../components/common/Seo.jsx'
import PageTransition from '../components/common/PageTransition.jsx'
import Reveal from '../components/common/Reveal.jsx'

function ContactPage() {
  return (
    <PageTransition>
      <Seo title="Contact Us | Modern Tech Agency" description="Let's build something amazing together. Get a free consultation today." />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <Reveal>
          <h1 className="font-display text-3xl font-semibold text-gray-900">Let's Build Something Amazing Together!</h1>
          <p className="mt-4 max-w-2xl text-gray-600">Tell us about your goals and challenges. We'll reply within one business day.</p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <form action="https://formspree.io/f/xbldgnya" method="POST" className="grid grid-cols-1 gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input className="rounded border border-gray-300 px-3 py-2" type="text" name="name" placeholder="Name" required />
                <input className="rounded border border-gray-300 px-3 py-2" type="email" name="email" placeholder="Email" required />
              </div>
              <input className="rounded border border-gray-300 px-3 py-2" type="tel" name="phone" placeholder="Phone (optional)" />
              <input className="rounded border border-gray-300 px-3 py-2" type="text" name="subject" placeholder="Subject" required />
              <textarea className="rounded border border-gray-300 px-3 py-2" name="message" placeholder="Message" rows="5" required />
              <label className="flex items-center gap-2 text-sm text-gray-700"><input type="checkbox" required /> I agree to the privacy policy.</label>
              <button type="submit" className="mt-2 inline-flex items-center rounded-md bg-primary-600 px-6 py-3 text-white hover:bg-primary-700">Send Message</button>
            </form>
          </div>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900">Direct Contact</h3>
              <ul className="mt-2 text-sm text-gray-700 space-y-1">
                <li>Email: hello@moderntech.agency</li>
                <li>Phone: +1 (555) 123-4567</li>
                <li>123 Innovation Way, Tech City</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Find Us</h3>
              <div className="aspect-video rounded bg-gray-200 overflow-hidden">
                <iframe
                  title="map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509!2d144.95373631559055!3d-37.81627974201196!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQ5JzAwLjYiUyAxNDTCsDU3JzE5LjQiRQ!5e0!3m2!1sen!2sus!4v1611811031234!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Social</h3>
              <div className="text-sm text-primary-700">LinkedIn • Twitter • GitHub</div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}

export default ContactPage

