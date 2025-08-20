import { useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { FiArrowLeft, FiArrowRight, FiCheck, FiClock, FiTrendingUp, FiUsers, FiZap, FiTarget, FiAward, FiExternalLink, FiCalendar, FiDollarSign } from 'react-icons/fi'
import Seo from '../components/common/Seo.jsx'
import PageTransition from '../components/common/PageTransition.jsx'
import Reveal from '../components/common/Reveal.jsx'
import { projects } from '../data/content.js'

function ProjectDetailPage() {
  const { slug } = useParams()
  const project = useMemo(() => projects.find(p => p.slug === slug), [slug])
  
  const relatedProjects = useMemo(() => {
    if (!project) return []
    return projects.filter(p => p.category === project.category && p.slug !== slug).slice(0, 3)
  }, [project, slug])

  if (!project) {
    return (
      <PageTransition>
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-2xl font-bold text-gray-900">Project not found</h1>
          <Link to="/portfolio" className="mt-4 inline-flex items-center text-blue-600 hover:underline">
            <FiArrowLeft className="mr-2" />
            Back to Portfolio
          </Link>
        </div>
      </PageTransition>
    )
  }

  // Enhanced project data with additional details
  const projectDetails = {
    duration: '12 weeks',
    teamSize: '5 specialists',
    budget: '$45,000',
    technologies: project.services || ['React', 'Node.js', 'AWS'],
    metrics: [
      { label: 'Performance Boost', value: '+65%', icon: FiZap },
      { label: 'User Satisfaction', value: '4.8/5', icon: FiUsers },
      { label: 'Timeline Met', value: '100%', icon: FiClock },
      { label: 'ROI Achieved', value: '+240%', icon: FiTrendingUp },
    ],
    challenges: [
      'Legacy system integration complexity',
      'Tight timeline for market launch',
      'Cross-platform compatibility requirements',
      'Performance optimization under load',
    ],
    solutions: [
      'Implemented microservices architecture',
      'Agile development with weekly sprints',
      'Responsive design system approach',
      'Advanced caching and optimization',
    ],
    results: [
      'Reduced page load times by 65%',
      'Increased user engagement by 89%',
      'Achieved 99.9% uptime reliability',
      'Generated 240% ROI within 6 months',
    ]
  }

  const timelinePhases = [
    { phase: 'Discovery & Planning', duration: '2 weeks', description: 'Requirements gathering, user research, and project planning' },
    { phase: 'Design & Prototyping', duration: '3 weeks', description: 'UI/UX design, wireframes, and interactive prototypes' },
    { phase: 'Development', duration: '6 weeks', description: 'Frontend and backend development with regular testing' },
    { phase: 'Testing & Launch', duration: '1 week', description: 'Quality assurance, performance optimization, and deployment' },
  ]

  return (
    <PageTransition>
      <Seo title={`${project.title} | Portfolio`} description={project.challenge} />

      {/* Enhanced Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0iIzMzMzMzMzEwIi8+Cjwvc3ZnPg==')] opacity-40"></div>
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            {/* Breadcrumbs */}
            <nav className="text-sm text-gray-600 mb-8">
              <Link to="/portfolio" className="hover:underline">Portfolio</Link>
              <span className="mx-2">/</span>
              <span className="text-gray-900 font-medium">{project.title}</span>
            </nav>

            <div className="grid gap-12 lg:grid-cols-12 items-start">
              {/* Project Info */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 mb-6">
                  <span className="text-sm font-medium text-blue-900">📁 {project.client}</span>
                </div>
                
                <h1 className="font-display text-4xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                  {project.title}
                </h1>
                
                <p className="text-xl text-gray-700 leading-relaxed mb-8">
                  {project.challenge}
                </p>

                {/* Project Meta */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                  <div className="bg-white/80 backdrop-blur rounded-xl p-4 border border-white/50 shadow-lg">
                    <FiCalendar className="w-5 h-5 text-blue-500 mb-2" />
                    <div className="text-sm text-gray-600">Duration</div>
                    <div className="font-semibold text-gray-900">{projectDetails.duration}</div>
                  </div>
                  <div className="bg-white/80 backdrop-blur rounded-xl p-4 border border-white/50 shadow-lg">
                    <FiUsers className="w-5 h-5 text-green-500 mb-2" />
                    <div className="text-sm text-gray-600">Team Size</div>
                    <div className="font-semibold text-gray-900">{projectDetails.teamSize}</div>
                  </div>
                  <div className="bg-white/80 backdrop-blur rounded-xl p-4 border border-white/50 shadow-lg">
                    <FiDollarSign className="w-5 h-5 text-purple-500 mb-2" />
                    <div className="text-sm text-gray-600">Investment</div>
                    <div className="font-semibold text-gray-900">{projectDetails.budget}</div>
                  </div>
                  <div className="bg-white/80 backdrop-blur rounded-xl p-4 border border-white/50 shadow-lg">
                    <FiAward className="w-5 h-5 text-orange-500 mb-2" />
                    <div className="text-sm text-gray-600">Category</div>
                    <div className="font-semibold text-gray-900 capitalize">{project.category?.replace('-', ' ')}</div>
                  </div>
                </div>

                {/* Technologies */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Technologies Used</h3>
                  <div className="flex flex-wrap gap-2">
                    {projectDetails.technologies.map((tech) => (
                      <span 
                        key={tech} 
                        className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4">
                  <a 
                    href="#case-study" 
                    className="inline-flex items-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4 text-lg font-semibold text-white shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-indigo-700 transform hover:-translate-y-0.5 transition-all duration-200"
                  >
                    View Full Case Study
                    <FiArrowRight className="ml-2" />
                  </a>
                  <button className="inline-flex items-center rounded-xl border-2 border-gray-300 bg-white/80 backdrop-blur px-8 py-4 text-lg font-semibold text-gray-700 hover:bg-white hover:border-blue-300 hover:text-blue-700 shadow-sm hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-200">
                    <FiExternalLink className="mr-2" />
                    Live Demo
                  </button>
                </div>
              </div>

              {/* Project Image */}
              <div className="lg:col-span-5">
                <Reveal delay={0.2}>
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  </div>
                </Reveal>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Results Metrics */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">Project Impact</h2>
              <p className="text-xl text-gray-600">Measurable results that matter</p>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {projectDetails.metrics.map((metric, index) => {
                const Icon = metric.icon
                return (
                  <Reveal key={metric.label} delay={index * 0.1}>
                    <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 shadow-lg hover:shadow-xl hover:border-blue-200 transform hover:-translate-y-1 transition-all duration-300">
                      <Icon className="w-8 h-8 text-blue-500 mx-auto mb-4" />
                      <div className="text-3xl font-bold text-gray-900 mb-2">{metric.value}</div>
                      <div className="text-sm font-medium text-gray-600">{metric.label}</div>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Main Content */}
      <section id="case-study" className="py-20 bg-gradient-to-br from-slate-50 to-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Challenge Section */}
              <Reveal>
                <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-lg">
                  <div className="flex items-center gap-3 mb-6">
                    <FiTarget className="w-6 h-6 text-red-500" />
                    <h2 className="text-2xl font-display font-bold text-gray-900">The Challenge</h2>
                  </div>
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">{project.challenge}</p>
                  
                  <div className="space-y-3">
                    <h3 className="font-semibold text-gray-900">Key Challenges:</h3>
                    {projectDetails.challenges.map((challenge, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 rounded-xl bg-red-50 border border-red-100">
                        <div className="w-2 h-2 rounded-full bg-red-400 mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{challenge}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Solution Section */}
              <Reveal>
                <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-lg">
                  <div className="flex items-center gap-3 mb-6">
                    <FiZap className="w-6 h-6 text-blue-500" />
                    <h2 className="text-2xl font-display font-bold text-gray-900">Our Solution</h2>
                  </div>
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">{project.solution}</p>
                  
                  <div className="space-y-3">
                    <h3 className="font-semibold text-gray-900">Implementation Approach:</h3>
                    {projectDetails.solutions.map((solution, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 rounded-xl bg-blue-50 border border-blue-100">
                        <FiCheck className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{solution}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Results Section */}
              <Reveal>
                <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-lg">
                  <div className="flex items-center gap-3 mb-6">
                    <FiTrendingUp className="w-6 h-6 text-green-500" />
                    <h2 className="text-2xl font-display font-bold text-gray-900">Results & Impact</h2>
                  </div>
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">{project.outcome}</p>
                  
                  <div className="grid gap-3 sm:grid-cols-2">
                    {projectDetails.results.map((result, index) => (
                      <div key={index} className="flex items-start gap-3 p-4 rounded-xl bg-green-50 border border-green-100">
                        <FiCheck className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700 font-medium">{result}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Process Timeline */}
              <Reveal>
                <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-lg">
                  <div className="flex items-center gap-3 mb-8">
                    <FiClock className="w-6 h-6 text-purple-500" />
                    <h2 className="text-2xl font-display font-bold text-gray-900">Project Timeline</h2>
                  </div>
                  
                  <div className="space-y-6">
                    {timelinePhases.map((phase, index) => (
                      <div key={index} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center border-2 border-purple-200">
                            <span className="text-sm font-semibold text-purple-600">{index + 1}</span>
                          </div>
                          {index < 3 && <div className="w-px h-16 bg-purple-200 mt-2"></div>}
                        </div>
                        <div className="flex-1 pb-8">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-gray-900">{phase.phase}</h3>
                            <span className="text-sm text-purple-600 bg-purple-50 px-2 py-1 rounded-full">{phase.duration}</span>
                          </div>
                          <p className="text-gray-600">{phase.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <div className="sticky top-32 space-y-8">
                {/* Project Summary */}
                <Reveal delay={0.2}>
                  <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-lg">
                    <h3 className="font-display text-lg font-semibold text-gray-900 mb-4">Project Summary</h3>
                    
                    <div className="space-y-4">
                      <div>
                        <div className="text-sm font-medium text-gray-600 mb-1">Client</div>
                        <div className="font-semibold text-gray-900">{project.client}</div>
                      </div>
                      
                      <div>
                        <div className="text-sm font-medium text-gray-600 mb-1">Services</div>
                        <div className="flex flex-wrap gap-1">
                          {project.services.map((service) => (
                            <span key={service} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                              {service}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-sm font-medium text-gray-600 mb-1">Industry</div>
                        <div className="font-semibold text-gray-900 capitalize">{project.category?.replace('-', ' ')}</div>
                      </div>
                    </div>
                  </div>
                </Reveal>

                {/* CTA */}
                <Reveal delay={0.3}>
                  <div className="rounded-3xl border border-gray-200 bg-gradient-to-br from-blue-50 to-indigo-50 p-6 shadow-lg">
                    <h3 className="font-display text-lg font-semibold text-gray-900 mb-3">Ready for Similar Results?</h3>
                    <p className="text-sm text-gray-700 mb-6">Let's discuss how we can help transform your business with a custom solution.</p>
                    
                    <div className="space-y-3">
                      <Link 
                        to="/contact" 
                        className="w-full inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-blue-700 hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
                      >
                        Start Your Project
                        <FiArrowRight className="ml-2" />
                      </Link>
                      
                      <Link 
                        to="/portfolio" 
                        className="w-full inline-flex items-center justify-center rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-colors"
                      >
                        View More Projects
                      </Link>
                    </div>
                  </div>
                </Reveal>

                {/* Related Projects */}
                {relatedProjects.length > 0 && (
                  <Reveal delay={0.4}>
                    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-lg">
                      <h3 className="font-display text-lg font-semibold text-gray-900 mb-4">Related Projects</h3>
                      
                      <div className="space-y-3">
                        {relatedProjects.slice(0, 3).map((related) => (
                          <Link 
                            key={related.slug} 
                            to={`/portfolio/${related.slug}`}
                            className="group block p-3 rounded-xl border border-gray-100 hover:border-gray-200 hover:bg-gray-50 transition-all duration-200"
                          >
                            <div className="text-sm font-medium text-gray-900 group-hover:text-blue-700 mb-1">
                              {related.title}
                            </div>
                            <div className="text-xs text-gray-600">{related.client}</div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1zbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0iIzMzMzMzMzIwIi8+Cjwvc3ZnPg==')] opacity-20"></div>
        
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="text-4xl font-display font-bold text-white mb-6">
              Inspired by This Project?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Let's create something amazing together. Every great project starts with a conversation.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to="/contact" 
                className="inline-flex items-center rounded-2xl bg-white px-8 py-4 text-lg font-semibold text-gray-900 shadow-xl hover:shadow-2xl hover:scale-105 transform transition-all duration-200"
              >
                Get Started Today
                <FiArrowRight className="ml-2" />
              </Link>
              
              <Link 
                to="/portfolio" 
                className="inline-flex items-center rounded-2xl border-2 border-white/30 bg-white/10 backdrop-blur px-8 py-4 text-lg font-semibold text-white hover:bg-white/20 transition-all duration-200"
              >
                View More Work
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  )
}

export default ProjectDetailPage

