import Seo from '../components/common/Seo.jsx'
import PageTransition from '../components/common/PageTransition.jsx'
import Reveal from '../components/common/Reveal.jsx'
import { Link } from 'react-router-dom'
import { FiShield, FiEye, FiLock, FiDatabase, FiMail, FiPhone, FiCheck, FiEdit, FiTrash, FiDownload, FiArrowRight } from 'react-icons/fi'
import { useState } from 'react'

const sections = [
  {
    id: 'information-collection',
    title: 'Information We Collect',
    icon: FiDatabase,
    content: [
      'We collect information you provide directly to us, such as when you create an account, request services, subscribe to our newsletter, or contact us for support.',
      'Automatically collected information includes your IP address, browser type, operating system, referring URLs, device information, and usage patterns through cookies and similar technologies.',
      'We may collect information from third-party sources, including social media platforms, business partners, and public databases to enhance our services and verify information.',
    ],
    details: [
      { type: 'Personal Information', items: ['Name, email, phone number', 'Company details', 'Billing information', 'Communications with us'] },
      { type: 'Technical Data', items: ['IP addresses', 'Browser information', 'Device identifiers', 'Usage analytics'] },
      { type: 'Marketing Data', items: ['Preferences', 'Survey responses', 'Communication history', 'Campaign interactions'] }
    ]
  },
  {
    id: 'information-use',
    title: 'How We Use Your Information',
    icon: FiEye,
    content: [
      'To provide, maintain, and improve our services and customer support.',
      'To process transactions and send related information including confirmations and invoices.',
      'To send technical notices, updates, security alerts, and administrative messages.',
      'To respond to comments, questions, and provide customer service.',
      'To monitor and analyze trends, usage, and activities in connection with our services.',
    ]
  },
  {
    id: 'information-sharing',
    title: 'Information Sharing',
    icon: FiShield,
    content: [
      'We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy.',
      'We may share information with service providers who assist us in operating our website and conducting business.',
      'We may disclose information if required by law or to protect our rights, property, or safety.',
    ]
  },
  {
    id: 'data-security',
    title: 'Data Security',
    icon: FiLock,
    content: [
      'We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.',
      'We use SSL encryption for data transmission and store data on secure servers with regular backups.',
      'We regularly review our security practices and update them as necessary to maintain the highest level of protection.',
    ]
  }
]

function PrivacyPolicyPage() {
  const [activeSection, setActiveSection] = useState('information-collection')
  const [showCookieSettings, setShowCookieSettings] = useState(false)

  return (
    <PageTransition>
      <Seo 
        title="Privacy Policy | Modern Tech Agency" 
        description="Learn how we collect, use, and protect your personal information. Our commitment to your privacy and data security."
      />

      {/* Enhanced Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center">
              <div className="inline-flex items-center rounded-full bg-blue-100 px-6 py-3 mb-8 shadow-sm">
                <FiShield className="w-5 h-5 text-blue-600 mr-2" />
                <span className="text-sm font-semibold text-blue-900">Your Privacy is Our Priority</span>
              </div>
              
              <h1 className="font-display text-5xl lg:text-7xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-800 bg-clip-text text-transparent leading-tight mb-6">
                Privacy Policy
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed mb-8 max-w-3xl mx-auto">
                We're committed to protecting your privacy and being transparent about how we collect, use, and safeguard your personal information.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <div className="text-sm text-gray-500 bg-white px-4 py-2 rounded-full shadow-sm">
                  Last updated: January 15, 2025
                </div>
                <div className="text-sm text-gray-500 bg-white px-4 py-2 rounded-full shadow-sm">
                  Effective: January 1, 2025
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex flex-wrap justify-center gap-4">
                <button 
                  onClick={() => setShowCookieSettings(true)}
                  className="inline-flex items-center rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg hover:bg-blue-700 transition-colors"
                >
                  Manage Cookie Preferences
                </button>
                <Link 
                  to="/contact" 
                  className="inline-flex items-center rounded-xl border-2 border-gray-300 bg-white px-6 py-3 font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Contact Privacy Team
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Table of Contents */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Table of Contents</h2>
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {sections.map((section, index) => {
                const Icon = section.icon
                return (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      setActiveSection(section.id)
                      document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className={`group flex items-center gap-3 p-4 rounded-xl border transition-all duration-200 ${
                      activeSection === section.id
                        ? 'bg-blue-50 border-blue-200 text-blue-900'
                        : 'bg-gray-50 border-gray-200 hover:bg-blue-50 hover:border-blue-200'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${activeSection === section.id ? 'text-blue-600' : 'text-gray-500 group-hover:text-blue-600'}`} />
                    <span className="font-medium text-sm">{section.title}</span>
                  </a>
                )
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Enhanced Content Sections */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {sections.map((section, index) => {
              const Icon = section.icon
              return (
                <Reveal key={section.id} delay={index * 0.1}>
                  <div id={section.id} className="scroll-mt-20">
                    <div className="rounded-3xl border border-gray-200 bg-white p-8 lg:p-12 shadow-xl hover:shadow-2xl transition-shadow duration-300">
                      <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center">
                          <Icon className="w-6 h-6 text-blue-600" />
                        </div>
                        <h2 className="text-3xl font-display font-bold text-gray-900">{section.title}</h2>
                      </div>
                      
                      <div className="space-y-6 mb-8">
                        {section.content.map((paragraph, pIndex) => (
                          <p key={pIndex} className="text-gray-700 leading-relaxed text-lg">{paragraph}</p>
                        ))}
                      </div>

                      {section.details && (
                        <div className="grid gap-6 md:grid-cols-3">
                          {section.details.map((detail, dIndex) => (
                            <div key={dIndex} className="p-6 rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-100">
                              <h3 className="font-semibold text-gray-900 mb-4">{detail.type}</h3>
                              <ul className="space-y-2">
                                {detail.items.map((item, iIndex) => (
                                  <li key={iIndex} className="flex items-start gap-2 text-sm text-gray-600">
                                    <FiCheck className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </Reveal>
              )
            })}

            {/* Data Rights Section */}
            <Reveal>
              <div className="rounded-3xl border border-gray-200 bg-gradient-to-br from-blue-50 to-indigo-50 p-8 lg:p-12 shadow-xl">
                <h2 className="text-3xl font-display font-bold text-gray-900 mb-8">Your Data Rights & Controls</h2>
                
                <div className="grid gap-6 lg:grid-cols-2">
                  <div className="space-y-6">
                    {[
                      { title: 'Access Your Data', description: 'Request a copy of all personal information we have about you', icon: FiEye },
                      { title: 'Update Information', description: 'Correct or update your personal information at any time', icon: FiEdit },
                      { title: 'Delete Your Data', description: 'Request deletion of your personal information', icon: FiTrash },
                      { title: 'Data Portability', description: 'Export your data in a machine-readable format', icon: FiDownload }
                    ].map((right, index) => {
                      const Icon = right.icon
                      return (
                        <div key={index} className="flex items-start gap-4 p-4 rounded-xl bg-white border border-blue-100">
                          <Icon className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                          <div>
                            <h3 className="font-semibold text-gray-900 mb-1">{right.title}</h3>
                            <p className="text-sm text-gray-600">{right.description}</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                  
                  <div className="flex flex-col justify-center">
                    <div className="text-center p-8 rounded-2xl bg-white border border-blue-200">
                      <h3 className="text-xl font-semibold text-gray-900 mb-4">Exercise Your Rights</h3>
                      <p className="text-gray-600 mb-6">Contact our privacy team to exercise any of your data rights.</p>
                      <Link 
                        to="/contact" 
                        className="inline-flex items-center rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg hover:bg-blue-700 transition-colors"
                      >
                        Contact Privacy Team
                        <FiArrowRight className="ml-2" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center">
              <h2 className="text-3xl lg:text-4xl font-display font-bold leading-tight mb-6">
                Have Questions? <br className="hidden sm:block" /> Contact Our Privacy Team
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed mb-8 max-w-3xl mx-auto">
                We're here to help! If you have any questions or concerns about this Privacy Policy or our data practices, please don't hesitate to reach out.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <Link 
                  to="/contact" 
                  className="inline-flex items-center rounded-xl bg-white px-6 py-3 font-semibold text-gray-900 shadow-md hover:bg-gray-50 transition-colors"
                >
                  Contact Us
                </Link>
                <button 
                  onClick={() => setShowCookieSettings(true)}
                  className="inline-flex items-center rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg hover:bg-blue-700 transition-colors"
                >
                  Manage Cookie Preferences
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  )
}

export default PrivacyPolicyPage
