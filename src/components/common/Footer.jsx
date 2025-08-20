import { Link } from 'react-router-dom'
import { FiMail, FiMapPin, FiPhone, FiLinkedin, FiTwitter, FiGithub } from 'react-icons/fi'

function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded bg-primary-600" />
              <span className="font-display text-lg font-semibold">Modern Tech Agency</span>
            </div>
            <p className="mt-4 text-sm text-gray-600">We build modern digital experiences that grow your business.</p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900">Navigation</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link to="/services" className="hover:text-primary-700">Services</Link></li>
              <li><Link to="/portfolio" className="hover:text-primary-700">Our Work</Link></li>
              <li><Link to="/about-us" className="hover:text-primary-700">About</Link></li>
              <li><Link to="/blog" className="hover:text-primary-700">Blog</Link></li>
              <li><Link to="/contact" className="hover:text-primary-700">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900">Contact</h4>
            <ul className="mt-4 space-y-2 text-sm text-gray-700">
              <li className="flex items-center gap-2"><FiMail /> hello@moderntech.agency</li>
              <li className="flex items-center gap-2"><FiPhone /> +1 (555) 123-4567</li>
              <li className="flex items-center gap-2"><FiMapPin /> 123 Innovation Way, Tech City</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900">Follow</h4>
            <div className="mt-4 flex items-center gap-3 text-gray-600">
              <a href="#" aria-label="LinkedIn" className="hover:text-primary-700"><FiLinkedin /></a>
              <a href="#" aria-label="Twitter" className="hover:text-primary-700"><FiTwitter /></a>
              <a href="#" aria-label="GitHub" className="hover:text-primary-700"><FiGithub /></a>
            </div>
            <Link to="/contact" className="mt-6 inline-flex items-center rounded-md bg-primary-600 px-4 py-2 text-white hover:bg-primary-700">
              Get a Free Consultation
            </Link>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-200 pt-6 text-xs text-gray-500 flex items-center justify-between">
          <p>© {new Date().getFullYear()} Modern Tech Agency. All rights reserved.</p>
          <div className="space-x-4">
            <a className="hover:text-primary-700" href="#">Privacy</a>
            <a className="hover:text-primary-700" href="#">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

