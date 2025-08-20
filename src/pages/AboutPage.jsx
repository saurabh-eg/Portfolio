import Seo from '../components/common/Seo.jsx'
import PageTransition from '../components/common/PageTransition.jsx'
import Reveal from '../components/common/Reveal.jsx'
import { FiAward, FiUsers, FiTarget, FiHeart, FiZap, FiShield, FiLinkedin, FiGithub, FiTwitter, FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { team as teamData } from '../data/content.js'

const values = [
  {
    icon: FiZap,
    title: 'Innovation First',
    description: 'We embrace cutting-edge technologies and creative solutions to deliver exceptional results.',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    icon: FiUsers,
    title: 'Collaborative Spirit',
    description: 'We believe in the power of teamwork, both within our team and with our clients.',
    color: 'from-blue-500 to-indigo-500'
  },
  {
    icon: FiTarget,
    title: 'Results Driven',
    description: 'Every project is measured by its impact on your business goals and user experience.',
    color: 'from-green-500 to-emerald-500'
  },
  {
    icon: FiShield,
    title: 'Trust & Integrity',
    description: 'We build lasting relationships through transparency, reliability, and honest communication.',
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: FiHeart,
    title: 'Passion for Quality',
    description: 'We take pride in crafting beautiful, functional solutions that exceed expectations.',
    color: 'from-red-500 to-rose-500'
  },
  {
    icon: FiAward,
    title: 'Continuous Growth',
    description: 'We constantly evolve our skills and processes to stay ahead of industry trends.',
    color: 'from-teal-500 to-cyan-500'
  }
]

const stats = [
  { number: '200+', label: 'Projects Completed', icon: FiTarget },
  { number: '100+', label: 'Happy Clients', icon: FiUsers },
  { number: '5+', label: 'Years Experience', icon: FiAward },
  { number: '98%', label: 'Client Satisfaction', icon: FiHeart }
]

const timeline = [
  {
    year: '2019',
    title: 'The Beginning',
    description: 'Founded with a vision to bridge the gap between innovative technology and business success.'
  },
  {
    year: '2020',
    title: 'First Milestones',
    description: 'Completed our first 50 projects and established partnerships with key technology providers.'
  },
  {
    year: '2021',
    title: 'Team Expansion',
    description: 'Grew our team to include specialists in AI, cloud architecture, and advanced analytics.'
  },
  {
    year: '2022',
    title: 'Global Reach',
    description: 'Expanded our services internationally, serving clients across North America and Europe.'
  },
  {
    year: '2023',
    title: 'Innovation Leader',
    description: 'Recognized as a leading agency in digital transformation and emerging technologies.'
  },
  {
    year: '2024',
    title: 'Future Forward',
    description: 'Continuing to pioneer new solutions in AI, blockchain, and sustainable technology.'
  }
]

function AboutPage() {
  return (
    <PageTransition>
      <Seo title="About Us | Modern Tech Agency" description="Pioneering digital futures with innovation, collaboration, excellence, integrity, and impact." />

      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-slate-50 via-emerald-50/50 to-teal-50 overflow-hidden">
        {/* Decorative SVG background for extra visual interest */}
        <div className="absolute inset-0 pointer-events-none">
          <svg width="100%" height="100%" viewBox="0 0 1440 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute top-0 left-0 w-full h-64 opacity-20">
            <path fill="#34d399" fillOpacity="0.3" d="M0,160L60,170.7C120,181,240,203,360,197.3C480,192,600,160,720,133.3C840,107,960,85,1080,101.3C1200,117,1320,171,1380,197.3L1440,224L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"></path>
          </svg>
        </div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0iIzMzMzMzMzIwIi8+Cjwvc3ZnPg==')] opacity-30"></div>
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center">
              <div className="inline-flex items-center rounded-full bg-emerald-100 px-4 py-2 mb-8">
                <span className="text-sm font-medium text-emerald-900">👋 About Us</span>
              </div>
              
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-gray-900 via-emerald-800 to-teal-800 bg-clip-text text-transparent leading-tight mb-6">
                Pioneering Digital Futures, Together
              </h1>
              
              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-12">
                We are a team of passionate builders, innovative designers, and strategic thinkers dedicated to crafting digital products that help businesses grow, thrive, and make a meaningful impact.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                {stats.map((stat, index) => {
                  const Icon = stat.icon
                  return (
                    <Reveal key={stat.label} delay={index * 0.1}>
                      <div className="bg-white/80 backdrop-blur rounded-2xl p-6 shadow-lg border border-gray-100">
                        <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center mb-3 mx-auto">
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <div className="text-2xl font-bold text-gray-900">{stat.number}</div>
                        <div className="text-sm text-gray-600">{stat.label}</div>
                      </div>
                    </Reveal>
                  )
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <div>
                <h2 className="text-4xl font-display font-bold bg-gradient-to-r from-gray-900 to-emerald-800 bg-clip-text text-transparent mb-6">
                  Our Story
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  Founded in 2019, Modern Tech Agency emerged from a simple but powerful belief: that exceptional digital experiences should be accessible to businesses of all sizes. We started as a small team of passionate technologists who wanted to bridge the gap between cutting-edge innovation and practical business solutions.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  Today, we're proud to be a trusted partner for over 100 businesses worldwide, helping them transform their digital presence and achieve measurable growth through thoughtful design, robust development, and strategic innovation.
                </p>
                <Link 
                  to="/contact" 
                  className="group inline-flex items-center rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl hover:from-emerald-700 hover:to-teal-700 transform hover:-translate-y-0.5 transition-all duration-200"
                >
                  <span className="text-white font-semibold">Start Your Journey</span>
                  <FiArrowRight className="ml-2 text-white group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </Reveal>
            
            <Reveal delay={0.2}>
              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-emerald-100 to-teal-100 rounded-3xl p-8">
                  <div className="w-full h-full bg-white rounded-2xl shadow-xl flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <FiHeart className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Passion Driven</h3>
                      <p className="text-gray-600">Every project is a labor of love</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-display font-bold bg-gradient-to-r from-gray-900 to-emerald-800 bg-clip-text text-transparent mb-6">
                Our Values
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                These core principles guide everything we do and shape how we work with our clients and each other.
              </p>
            </div>
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Reveal key={value.title} delay={index * 0.1}>
                  <div className="group bg-white rounded-2xl p-8 border border-gray-100 shadow-lg hover:shadow-2xl hover:border-emerald-200 transform hover:-translate-y-2 transition-all duration-300 h-full flex flex-col">
                    <div className={`w-16 h-16 bg-gradient-to-r ${value.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-200 flex-shrink-0`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-display font-semibold text-gray-900 mb-4 flex-shrink-0">
                      {value.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed flex-grow">
                      {value.description}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-display font-bold bg-gradient-to-r from-gray-900 to-emerald-800 bg-clip-text text-transparent mb-6">
                Our Journey
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                From humble beginnings to industry recognition, here's how we've grown and evolved.
              </p>
            </div>
          </Reveal>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-emerald-500 to-teal-500"></div>
            
            <div className="space-y-12 animate-fade-in">
              {timeline.map((item, index) => (
                <Reveal key={item.year} delay={index * 0.1}>
                  <div className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                    <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
                        <div className="text-2xl font-bold text-emerald-600 mb-2">{item.year}</div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                        <p className="text-gray-600">{item.description}</p>
                      </div>
                    </div>
                    
                    {/* Timeline dot */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full border-4 border-white shadow-lg"></div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-display font-bold bg-gradient-to-r from-gray-900 to-emerald-800 bg-clip-text text-transparent mb-6">
                Meet Our Team
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                The talented individuals who make the magic happen every day.
              </p>
            </div>
          </Reveal>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamData.map((member, index) => (
              <Reveal key={member.name} delay={index * 0.1}>
                <div className="group bg-white rounded-2xl p-8 border border-gray-100 shadow-lg hover:shadow-2xl hover:border-emerald-200 transform hover:-translate-y-2 hover:scale-105 transition-all duration-300 text-center">
                  <div className="relative mx-auto mb-6">
                    <div className="w-24 h-24 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full flex items-center justify-center mx-auto shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-200">
                      <span className="text-2xl font-bold text-white">{member.name.charAt(0)}</span>
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-white rounded-full border-2 border-gray-100 flex items-center justify-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-display font-semibold text-gray-900 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-emerald-600 font-medium mb-4">{member.role}</p>
                  
                  {/* Social Links */}
                  <div className="flex items-center justify-center gap-3">
                    <a 
                      href="#" 
                      className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-emerald-500 hover:text-white transition-all duration-200"
                    >
                      <FiLinkedin className="w-4 h-4" />
                    </a>
                    <a 
                      href="#" 
                      className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-emerald-500 hover:text-white transition-all duration-200"
                    >
                      <FiGithub className="w-4 h-4" />
                    </a>
                    <a 
                      href="#" 
                      className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-emerald-500 hover:text-white transition-all duration-200"
                    >
                      <FiTwitter className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 bg-gradient-to-br from-emerald-900 via-teal-900 to-green-900 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0iIzMzMzMzMzIwIi8+Cjwvc3ZnPg==')] opacity-20"></div>
        
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="text-4xl sm:text-5xl font-display font-bold text-white mb-6 leading-tight">
              Ready to Work 
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent"> Together?</span>
            </h2>
            
            <p className="text-xl text-emerald-100 mb-10 max-w-2xl mx-auto leading-relaxed">
              Let's create something amazing together. Our team is ready to help you achieve your digital goals.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link 
                to="/contact" 
                className="group inline-flex items-center rounded-2xl bg-gradient-to-r from-white to-emerald-50 px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl hover:scale-105 transform transition-all duration-200"
              >
                <span className="text-gray-900 font-semibold">Get a Free Consultation</span>
                <FiArrowRight className="ml-3 text-gray-900 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  )
}

export default AboutPage