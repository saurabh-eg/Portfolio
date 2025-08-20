import Seo from '../components/common/Seo.jsx'
import PageTransition from '../components/common/PageTransition.jsx'
import Reveal from '../components/common/Reveal.jsx'
import { Link } from 'react-router-dom'
import { FiHelpCircle, FiMessageCircle, FiBook, FiMail, FiPhone, FiClock, FiSearch, FiSettings, FiCreditCard, FiFolder, FiArrowRight, FiX } from 'react-icons/fi'
import { useState } from 'react'

const supportOptions = [
	{
		title: 'Live Chat',
		description: 'Get instant help from our support team',
		icon: FiMessageCircle,
		availability: '24/7',
		response: 'Immediate',
		action: 'Start Chat',
		color: 'blue',
	},
	{
		title: 'Email Support',
		description: 'Send us detailed questions and get comprehensive answers',
		icon: FiMail,
		availability: 'Always open',
		response: '< 4 hours',
		action: 'Send Email',
		color: 'green',
	},
	{
		title: 'Phone Support',
		description: 'Speak directly with our technical experts',
		icon: FiPhone,
		availability: 'Mon-Fri 9AM-6PM',
		response: 'Immediate',
		action: 'Call Now',
		color: 'purple',
	},
]

const supportCategories = [
	{
		title: 'Technical Support',
		description: 'Get help with technical issues, bugs, and system problems',
		icon: FiSettings,
		topics: ['Website Issues', 'Performance Problems', 'Integration Help', 'Bug Reports'],
		color: 'blue'
	},
	{
		title: 'Account & Billing',
		description: 'Manage your account, billing, and subscription questions',
		icon: FiCreditCard,
		topics: ['Payment Issues', 'Invoice Questions', 'Plan Changes', 'Account Access'],
		color: 'green'
	},
	{
		title: 'Project Support',
		description: 'Questions about ongoing or completed projects',
		icon: FiFolder,
		topics: ['Project Status', 'Requirements', 'Deliverables', 'Timeline'],
		color: 'purple'
	}
]

const faqs = [
	{
		question: 'How long does a typical project take?',
		answer:
			'Project timelines vary based on scope and complexity. Most web development projects take 6-12 weeks, while design projects typically take 4-8 weeks. We provide detailed timelines during our initial consultation.',
	},
	{
		question: 'Do you provide ongoing support after project completion?',
		answer:
			'Yes! We offer comprehensive support packages including maintenance, updates, hosting management, and technical support. Our support plans start at $200/month and include regular backups, security updates, and priority support.',
	},
	{
		question: 'Can you work with our existing team?',
		answer:
			'Absolutely! We regularly collaborate with in-house teams, other agencies, and freelancers. We can integrate seamlessly into your existing workflow and provide training to your team as needed.',
	},
	{
		question: 'What if we need changes after the project is complete?',
		answer:
			'We include revision rounds in all our projects, and we\'re always available for additional changes or enhancements. We offer both one-time updates and ongoing maintenance contracts to keep your project current.',
	},
	{
		question: 'Do you offer emergency support?',
		answer:
			'Yes, we provide 24/7 emergency support for critical issues. Our emergency support includes downtime resolution, security incident response, and urgent bug fixes with guaranteed response times.',
	},
	{
		question: 'How do you handle project communication?',
		answer:
			'We use a combination of project management tools (Slack, Asana), regular video calls, and email updates. You\'ll have a dedicated project manager and direct access to your development team.',
	},
]

function SupportPage() {
	const [selectedCategory, setSelectedCategory] = useState(null)
	const [searchQuery, setSearchQuery] = useState('')

	return (
		<PageTransition>
			<Seo
				title="Support | Modern Tech Agency"
				description="Get help with your projects, technical questions, and account issues. 24/7 support available."
			/>

			{/* Hero Section */}
			<section className="relative py-20 bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50 overflow-hidden">
				<div className="absolute inset-0">
					<svg
						className="w-full h-full"
						viewBox="0 0 1092 404"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path
							d="M600.5 0L792 404H409L600.5 0Z"
							fill="url(#gradient1)"
						/>
						<defs>
							<linearGradient
								id="gradient1"
								x1="0%"
								y1="0%"
								x2="100%"
								y2="100%"
							>
								<stop offset="0%" stopColor="#3B82F6" />
								<stop offset="100%" stopColor="#9333EA" />
							</linearGradient>
						</defs>
					</svg>
				</div>

				<div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
					<Reveal>
						<div className="inline-flex items-center rounded-full bg-blue-100 px-6 py-2 mb-8">
							<FiHelpCircle className="w-4 h-4 text-blue-600 mr-2" />
							<span className="text-sm font-medium text-blue-900">
								We're Here to Help
							</span>
						</div>

						<h1 className="font-display text-4xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
							Support Center
						</h1>

						<p className="text-xl text-gray-600 leading-relaxed mb-8">
							Get the help you need, when you need it. Our expert support team is
							ready to assist with any questions or issues.
						</p>

						{/* Search Bar */}
						<div className="max-w-lg mx-auto">
							<div className="relative">
								<FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
								<input
									type="text"
									value={searchQuery}
									onChange={(e) => setSearchQuery(e.target.value)}
									placeholder="Search for help articles, guides, or FAQs..."
									className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 outline-none text-gray-900 text-lg shadow-lg"
								/>
								{searchQuery && (
									<button
										onClick={() => setSearchQuery('')}
										className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
									>
										<FiX className="w-5 h-5" />
									</button>
								)}
							</div>
						</div>
					</Reveal>
				</div>
			</section>

			{/* Support Categories */}
			<section className="py-20 bg-white">
				<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
					<Reveal>
						<div className="text-center mb-16">
							<h2 className="text-4xl font-display font-bold text-gray-900 mb-4">
								What can we help you with?
							</h2>
							<p className="text-xl text-gray-600">
								Choose a category to get started
							</p>
						</div>
					</Reveal>

					<div className="grid gap-8 lg:grid-cols-3 mb-16">
						{supportCategories.map((category, index) => {
							const Icon = category.icon
							return (
								<Reveal key={category.title} delay={index * 0.1}>
									<div
										className="group cursor-pointer rounded-3xl border-2 border-gray-200 bg-white p-8 shadow-lg hover:shadow-2xl hover:border-blue-300 transition-all duration-300 transform hover:-translate-y-1"
										onClick={() => setSelectedCategory(selectedCategory === category.title ? null : category.title)}
									>
										<div className={`w-16 h-16 rounded-2xl bg-${category.color}-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
											<Icon className={`w-8 h-8 text-${category.color}-600`} />
										</div>

										<h3 className="text-2xl font-display font-bold text-gray-900 mb-3 group-hover:text-blue-700 transition-colors">
											{category.title}
										</h3>
										<p className="text-gray-600 mb-6 leading-relaxed">{category.description}</p>

										<div className="space-y-2">
											{category.topics.map((topic) => (
												<div key={topic} className="flex items-center gap-2 text-sm text-gray-500">
													<FiArrowRight className="w-3 h-3" />
													{topic}
												</div>
											))}
										</div>
									</div>
								</Reveal>
							)
						})}
					</div>

					{/* Support Options */}
					<div className="grid gap-8 lg:grid-cols-3">
						{supportOptions.map((option, index) => {
							const Icon = option.icon
							return (
								<Reveal key={option.title} delay={index * 0.1}>
									<div className="rounded-3xl border border-gray-200 bg-gradient-to-br from-white to-gray-50 p-8 shadow-lg hover:shadow-xl transition-all duration-300">
										<div className={`w-16 h-16 rounded-2xl bg-${option.color}-100 flex items-center justify-center mb-6`}>
											<Icon className={`w-8 h-8 text-${option.color}-600`} />
										</div>

										<h3 className="text-2xl font-display font-bold text-gray-900 mb-3">{option.title}</h3>
										<p className="text-gray-600 mb-6 leading-relaxed">{option.description}</p>

										<div className="space-y-4 mb-8">
											<div className="flex justify-between items-center p-3 rounded-xl bg-white border border-gray-100">
												<span className="text-sm font-medium text-gray-500">Availability:</span>
												<span className="text-sm font-semibold text-gray-900">{option.availability}</span>
											</div>
											<div className="flex justify-between items-center p-3 rounded-xl bg-white border border-gray-100">
												<span className="text-sm font-medium text-gray-500">Response Time:</span>
												<span className="text-sm font-semibold text-gray-900">{option.response}</span>
											</div>
										</div>

										<button className={`w-full rounded-xl bg-${option.color}-600 px-6 py-4 font-semibold text-white hover:bg-${option.color}-700 transform hover:-translate-y-0.5 transition-all duration-200 shadow-lg hover:shadow-xl`}>
											{option.action}
										</button>
									</div>
								</Reveal>
							)
						})}
					</div>
				</div>
			</section>

			{/* FAQ Section */}
			<section className="py-20 bg-gradient-to-br from-slate-50 to-gray-50">
				<div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
					<Reveal>
						<div className="text-center mb-16">
							<h2 className="text-3xl font-display font-bold text-gray-900 mb-4">
								Frequently Asked Questions
							</h2>
							<p className="text-xl text-gray-600">
								Quick answers to common questions
							</p>
						</div>
					</Reveal>

					<div className="space-y-6">
						{faqs.map((faq, index) => (
							<Reveal key={index} delay={index * 0.1}>
								<div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-lg">
									<h3 className="text-xl font-display font-bold text-gray-900 mb-4">
										{faq.question}
									</h3>
									<p className="text-gray-700 leading-relaxed">
										{faq.answer}
									</p>
								</div>
							</Reveal>
						))}
					</div>
				</div>
			</section>

			{/* Contact CTA */}
			<section className="py-20 bg-gradient-to-br from-blue-900 to-indigo-900">
				<div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
					<Reveal>
						<FiClock className="w-12 h-12 text-blue-300 mx-auto mb-6" />
						<h2 className="text-3xl font-display font-bold text-white mb-4">
							Still Need Help?
						</h2>
						<p className="text-xl text-blue-100 mb-8">
							Can't find what you're looking for? Our support team is standing by
							to help.
						</p>
						<Link
							to="/contact"
							className="inline-flex items-center rounded-2xl bg-white px-8 py-4 text-lg font-semibold text-gray-900 shadow-xl hover:shadow-2xl hover:scale-105 transform transition-all duration-200"
						>
							Contact Support Team
						</Link>
					</Reveal>
				</div>
			</section>
		</PageTransition>
	)
}

export default SupportPage