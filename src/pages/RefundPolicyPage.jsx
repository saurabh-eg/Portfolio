import Seo from '../components/common/Seo.jsx'
import PageTransition from '../components/common/PageTransition.jsx'
import Reveal from '../components/common/Reveal.jsx'
import { Link } from 'react-router-dom'
import { FiRefreshCw, FiClock, FiCheckCircle, FiAlertCircle, FiDollarSign, FiShield } from 'react-icons/fi'

function RefundPolicyPage() {
  return (
    <PageTransition>
      <Seo 
        title="Refund Policy | Modern Tech Agency" 
        description="Learn about our refund policy, including eligibility criteria and the refund process for our services."
      />

      {/* Enhanced Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <div className="inline-flex items-center rounded-full bg-green-100 px-6 py-3 mb-8 shadow-sm">
              <FiRefreshCw className="w-5 h-5 text-green-600 mr-2" />
              <span className="text-sm font-semibold text-green-900">100% Satisfaction Guarantee</span>
            </div>
            
            <h1 className="font-display text-5xl lg:text-7xl font-bold bg-gradient-to-r from-gray-900 via-green-800 to-emerald-800 bg-clip-text text-transparent leading-tight mb-6">
              Refund Policy
            </h1>
            
            <p className="text-xl text-gray-600 leading-relaxed mb-10 max-w-3xl mx-auto">
              We stand behind our work with a comprehensive refund policy designed to ensure your complete satisfaction with our services.
            </p>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-8 mb-10">
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
                <FiShield className="w-4 h-4 text-green-500" />
                <span className="text-sm font-medium text-gray-700">Secure Process</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
                <FiClock className="w-4 h-4 text-blue-500" />
                <span className="text-sm font-medium text-gray-700">Fast Processing</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
                <FiCheckCircle className="w-4 h-4 text-purple-500" />
                <span className="text-sm font-medium text-gray-700">Fair & Transparent</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Content */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {/* Refund Eligibility */}
            <Reveal>
              <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-lg">
                <div className="flex items-center gap-3 mb-6">
                  <FiCheckCircle className="w-6 h-6 text-green-500" />
                  <h2 className="text-2xl font-display font-bold text-gray-900">Refund Eligibility</h2>
                </div>
                
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="p-6 rounded-2xl bg-green-50 border border-green-200">
                    <h3 className="font-semibold text-green-900 mb-3">Eligible for Refund</h3>
                    <ul className="text-sm text-green-800 space-y-2">
                      <li>• Services not delivered as agreed</li>
                      <li>• Cancellation within 14 days of contract</li>
                      <li>• Technical issues on our end</li>
                      <li>• Unsatisfactory quality (within 30 days)</li>
                    </ul>
                  </div>
                  
                  <div className="p-6 rounded-2xl bg-red-50 border border-red-200">
                    <h3 className="font-semibold text-red-900 mb-3">Not Eligible</h3>
                    <ul className="text-sm text-red-800 space-y-2">
                      <li>• Work completed and delivered</li>
                      <li>• Changes in client requirements</li>
                      <li>• Services used for 30+ days</li>
                      <li>• Custom development work</li>
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Refund Timeline */}
            <Reveal>
              <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-lg">
                <div className="flex items-center gap-3 mb-6">
                  <FiClock className="w-6 h-6 text-blue-500" />
                  <h2 className="text-2xl font-display font-bold text-gray-900">Refund Process & Timeline</h2>
                </div>
                
                <div className="space-y-6">
                  {[
                    { day: 'Day 1', title: 'Request Submitted', description: 'Submit your refund request with supporting documentation' },
                    { day: 'Day 2-3', title: 'Review Process', description: 'Our team reviews your request and supporting materials' },
                    { day: 'Day 4-5', title: 'Decision Made', description: 'We notify you of our decision and next steps' },
                    { day: 'Day 6-10', title: 'Refund Processed', description: 'If approved, refund is processed to original payment method' }
                  ].map((step, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center border-2 border-blue-200">
                          <span className="text-sm font-semibold text-blue-600">{index + 1}</span>
                        </div>
                        {index < 3 && <div className="w-px h-12 bg-blue-200 mt-2"></div>}
                      </div>
                      <div className="flex-1 pb-8">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-gray-900">{step.title}</h3>
                          <span className="text-sm text-blue-600 bg-blue-50 px-2 py-1 rounded-full">{step.day}</span>
                        </div>
                        <p className="text-gray-600">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Service-Specific Policies */}
            <Reveal>
              <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-lg">
                <div className="flex items-center gap-3 mb-6">
                  <FiDollarSign className="w-6 h-6 text-purple-500" />
                  <h2 className="text-2xl font-display font-bold text-gray-900">Service-Specific Refund Terms</h2>
                </div>
                
                <div className="grid gap-6 lg:grid-cols-3">
                  <div className="p-6 rounded-2xl bg-blue-50 border border-blue-200">
                    <h3 className="font-semibold text-blue-900 mb-3">Web Development</h3>
                    <ul className="text-sm text-blue-800 space-y-2">
                      <li>• 100% refund if no work started</li>
                      <li>• Partial refund based on completion</li>
                      <li>• 30-day satisfaction guarantee</li>
                    </ul>
                  </div>
                  
                  <div className="p-6 rounded-2xl bg-green-50 border border-green-200">
                    <h3 className="font-semibold text-green-900 mb-3">Design Services</h3>
                    <ul className="text-sm text-green-800 space-y-2">
                      <li>• Revisions included in price</li>
                      <li>• Full refund within 7 days</li>
                      <li>• Satisfaction guarantee</li>
                    </ul>
                  </div>
                  
                  <div className="p-6 rounded-2xl bg-purple-50 border border-purple-200">
                    <h3 className="font-semibold text-purple-900 mb-3">Consulting</h3>
                    <ul className="text-sm text-purple-800 space-y-2">
                      <li>• First session satisfaction guarantee</li>
                      <li>• Unused hours refundable</li>
                      <li>• No refund for completed sessions</li>
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Contact for Refunds */}
            <Reveal>
              <div className="rounded-3xl border border-gray-200 bg-gradient-to-br from-blue-50 to-indigo-50 p-8 shadow-lg text-center">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <FiAlertCircle className="w-6 h-6 text-blue-500" />
                  <h2 className="text-2xl font-display font-bold text-gray-900">Need to Request a Refund?</h2>
                </div>
                <p className="text-gray-700 mb-6">
                  Contact our support team to start the refund process. We're here to help resolve any issues.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link 
                    to="/contact" 
                    className="inline-flex items-center rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white shadow-lg hover:bg-blue-700 transition-colors"
                  >
                    Request Refund
                  </Link>
                  <Link 
                    to="/support" 
                    className="inline-flex items-center rounded-xl border border-gray-300 bg-white px-8 py-3 font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Contact Support
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}

export default RefundPolicyPage