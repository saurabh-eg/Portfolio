import Seo from '../components/common/Seo.jsx'
import PageTransition from '../components/common/PageTransition.jsx'
import Reveal from '../components/common/Reveal.jsx'
import { Link } from 'react-router-dom'
import { FiFileText, FiUsers, FiShield, FiAlertTriangle, FiCheckCircle, FiXCircle } from 'react-icons/fi'

const terms = [
	{
		id: 'acceptance',
		title: 'Acceptance of Terms',
		icon: FiCheckCircle,
		content: 'By accessing and using our services, you accept and agree to be bound by the terms and provision of this agreement.',
	},
	{
		id: 'services',
		title: 'Description of Services',
		icon: FiUsers,
		content:
			'We provide digital technology services including web development, design, marketing, and consulting services as detailed on our website.',
	},
	{
		id: 'user-responsibilities',
		title: 'User Responsibilities',
		icon: FiShield,
		content:
			'You are responsible for maintaining the confidentiality of your account, providing accurate information, and complying with all applicable laws.',
	},
	{
		id: 'prohibited-uses',
		title: 'Prohibited Uses',
		icon: FiXCircle,
		content:
			'You may not use our services for any unlawful purpose, to harm our systems, or to violate any rights of third parties.',
	},
	{
		id: 'intellectual-property',
		title: 'Intellectual Property',
		icon: FiFileText,
		content:
			'All content, features, and functionality are owned by us and are protected by copyright, trademark, and other intellectual property laws.',
	},
	{
		id: 'limitation-of-liability',
		title: 'Limitation of Liability',
		icon: FiAlertTriangle,
		content:
			'We shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of your use of our services.',
	},
]

function TermsOfServicePage() {
	return (
		<PageTransition>
			<Seo
				title='Terms of Service | Modern Tech Agency'
				description='Read our terms of service to understand the rules and regulations governing the use of our website and services.'
			/>

			{/* Hero Section */}
			<section className='relative py-20 bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50 overflow-hidden'>
				<div className='absolute inset-0 -z-10 overflow-hidden'>
					<svg
						className='absolute left-[calc(50%-11rem)] -translate-x-1/2 top-1/2 -translate-y-1/2 rotate-[30deg] scale-[1.2] fill-[#e0f2fe]'
						viewBox='0 0 577 576'
					>
						<path d='M145.1,-205.2C185.4,-174.4,215.8,-119.2,215.8,-64.4C215.8,10.4,185.4,74.4,145.1,105.2C104.8,136,55.4,131.6,10.4,104.8C-34.6,78.1,-69.2,27.1,-69.2,-32.8C-69.2,-92.7,-34.6,-174.4,10.4,-205.2C55.4,-236,104.8,-236,145.1,-205.2Z'>
						</path>
					</svg>

					<svg
						className='absolute right-[calc(50%-11rem)] -translate-x-1/2 top-1/2 -translate-y-1/2 rotate-[30deg] scale-[1.2] fill-[#e0f2fe]'
						viewBox='0 0 577 576'
					>
						<path d='M145.1,-205.2C185.4,-174.4,215.8,-119.2,215.8,-64.4C215.8,10.4,185.4,74.4,145.1,105.2C104.8,136,55.4,131.6,10.4,104.8C-34.6,78.1,-69.2,27.1,-69.2,-32.8C-69.2,-92.7,-34.6,-174.4,10.4,-205.2C55.4,-236,104.8,-236,145.1,-205.2Z'>
						</path>
					</svg>
				</div>

				<div className='relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center'>
					<Reveal>
						<div className='inline-flex items-center rounded-full bg-blue-100 px-6 py-2 mb-8'>
							<FiFileText className='w-4 h-4 text-blue-600 mr-2' />
							<span className='text-sm font-medium text-blue-900'>Legal Agreement</span>
						</div>

						<h1 className='font-display text-4xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6'>
							Terms of Service
						</h1>

						<p className='text-xl text-gray-600 leading-relaxed mb-8'>
							These terms govern your use of our website and services. Please read them carefully before using our
							platform.
						</p>

						<div className='text-sm text-gray-500'>Last updated: January 15, 2025</div>
					</Reveal>
				</div>
			</section>

			{/* Content */}
			<section className='py-20'>
				<div className='mx-auto max-w-4xl px-4 sm:px-6 lg:px-8'>
					<div className='space-y-12'>
						{terms.map((term, index) => {
							const Icon = term.icon
							return (
								<Reveal key={term.id} delay={index * 0.1}>
									<div className='rounded-3xl border border-gray-200 bg-white p-8 shadow-lg'>
										<div className='flex items-center gap-3 mb-4'>
											<Icon className='w-6 h-6 text-blue-500' />
											<h2 className='text-2xl font-display font-bold text-gray-900'>{term.title}</h2>
										</div>
										<p className='text-gray-700 leading-relaxed'>{term.content}</p>
									</div>
								</Reveal>
							)
						})}

						{/* Payment Terms */}
						<Reveal>
							<div className='rounded-3xl border border-gray-200 bg-white p-8 shadow-lg'>
								<h2 className='text-2xl font-display font-bold text-gray-900 mb-6'>Payment Terms</h2>
								<div className='grid gap-6 md:grid-cols-2'>
									<div className='p-6 rounded-2xl bg-green-50 border border-green-200'>
										<h3 className='font-semibold text-green-900 mb-3'>Payment Methods</h3>
										<ul className='text-sm text-green-800 space-y-2'>
											<li>• Credit/Debit Cards</li>
											<li>• Bank Transfers</li>
											<li>• PayPal</li>
											<li>• Cryptocurrency</li>
										</ul>
									</div>
									<div className='p-6 rounded-2xl bg-blue-50 border border-blue-200'>
										<h3 className='font-semibold text-blue-900 mb-3'>Payment Schedule</h3>
										<ul className='text-sm text-blue-800 space-y-2'>
											<li>• 50% deposit required</li>
											<li>• Net 30 payment terms</li>
											<li>• Late fees may apply</li>
											<li>• Refund policy applies</li>
										</ul>
									</div>
								</div>
							</div>
						</Reveal>

						{/* Contact for Legal Questions */}
						<Reveal>
							<div className='rounded-3xl border border-gray-200 bg-gradient-to-br from-blue-50 to-indigo-50 p-8 shadow-lg text-center'>
								<h2 className='text-2xl font-display font-bold text-gray-900 mb-4'>
									Questions About These Terms?
								</h2>
								<p className='text-gray-700 mb-6'>
									If you have any questions about these Terms of Service, please contact our legal team.
								</p>
								<Link
									to='/contact'
									className='inline-flex items-center rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white shadow-lg hover:bg-blue-700 transition-colors'
								>
									Contact Legal Team
								</Link>
							</div>
						</Reveal>
					</div>
				</div>
			</section>
		</PageTransition>
	)
}

export default TermsOfServicePage