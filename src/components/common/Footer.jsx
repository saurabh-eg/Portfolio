import { Link } from 'react-router-dom'
import { FiMail, FiMapPin, FiPhone, FiLinkedin, FiTwitter, FiGithub, FiArrowRight } from 'react-icons/fi'

function Footer() {
  return (
    <footer className="bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Main footer content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            
            {/* Brand section */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">M</span>
                </div>
                <span className="font-display text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  Modern Tech Agency
                </span>
              </div>
              
              <p className="text-gray-300 text-lg mb-8 max-w-md leading-relaxed">
                We build modern digital experiences that grow your business and delight your customers.
              </p>
              
              {/* CTA Button */}
              <Link 
                to="/contact" 
                className="group inline-flex items-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-indigo-700 transform hover:-translate-y-1 transition-all duration-200"
                style={{ color: 'white !important' }}
              >
                <span className="text-white font-semibold">Get a Free Consultation</span>
                <FiArrowRight className="ml-2 text-white group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="font-display text-xl font-semibold text-white mb-6">Navigation</h4>
              <ul className="space-y-4">
                {[
                  {
                    label: 'Services',
                    to: '/services'
                  },
                  {
                    label: 'Our Work',
                    to: '/portfolio'
                  },
                  {
                    label: 'About Us',
                    to: '/about'
                  },
                  {
                    label: 'Blog',
                    to: '/blog'
                  },
                  {
                    label: 'Contact',
                    to: '/contact'
                  },
                  {
                    label: 'Support',
                    to: '/support'
                  }
                ].map((item) => (
                  <li key={item.to}>
                    <Link 
                      to={item.to} 
                      className="text-gray-300 hover:text-white hover:translate-x-1 transform transition-all duration-200 flex items-center group"
                    >
                      <span className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Social */}
            <div>
              <h4 className="font-display text-xl font-semibold text-white mb-6">Get in Touch</h4>
              
              {/* Contact info */}
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-gray-300">
                  <div className="w-8 h-8 rounded-lg bg-blue-600/20 flex items-center justify-center">
                    <FiMail className="text-blue-400" />
                  </div>
                  <span>hello@moderntech.agency</span>
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <div className="w-8 h-8 rounded-lg bg-blue-600/20 flex items-center justify-center">
                    <FiPhone className="text-blue-400" />
                  </div>
                  <span>+1 (555) 123-4567</span>
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <div className="w-8 h-8 rounded-lg bg-blue-600/20 flex items-center justify-center">
                    <FiMapPin className="text-blue-400" />
                  </div>
                  <span>123 Innovation Way, Tech City</span>
                </li>
              </ul>
              
              {/* Social links */}
              <div>
                <h5 className="font-semibold text-white mb-4">Follow Us</h5>
                <div className="flex items-center gap-3">
                  {[
                    {
                      Icon: FiLinkedin,
                      href: 'https://linkedin.com/company/moderntechagency',
                      label: 'LinkedIn'
                    },
                    {
                      Icon: FiTwitter,
                      href: 'https://twitter.com/moderntechagency',
                      label: 'Twitter'
                    },
                    {
                      Icon: FiGithub,
                      href: 'https://github.com/moderntechagency',
                      label: 'GitHub'
                    }
                  ].map(({ Icon, href, label }) => (
                    <a 
                      key={label}
                      href={href} 
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="w-10 h-10 rounded-lg bg-white/10 backdrop-blur flex items-center justify-center text-gray-300 hover:text-white hover:bg-blue-600 transform hover:-translate-y-1 transition-all duration-200 focus:outline-none"
                    >
                      <Icon size={18} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Modern Tech Agency. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <Link to="/privacy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="text-gray-400 hover:text-white transition-colors">Terms of Service</Link>
              <Link to="/cookies" className="text-gray-400 hover:text-white transition-colors">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

