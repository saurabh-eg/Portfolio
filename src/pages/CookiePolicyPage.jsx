import Seo from '../components/common/Seo.jsx'
import PageTransition from '../components/common/PageTransition.jsx'
import Reveal from '../components/common/Reveal.jsx'
import { FiSettings, FiBarChart, FiShield, FiInfo } from 'react-icons/fi'

const cookieTypes = [
	{
		type: 'Essential Cookies',
		icon: FiShield,
		description:
			'These cookies are necessary for the website to function and cannot be switched off.',
		examples: [
			'Authentication',
			'Security',
			'Load balancing',
			'Form submissions',
		],
		color: 'green',
	},
	{
		type: 'Performance Cookies',
		icon: FiBarChart,
		description:
			'These cookies help us understand how visitors interact with our website.',
		examples: [
			'Google Analytics',
			'Page views',
			'User behavior',
			'Performance metrics',
		],
		color: 'blue',
	},
	{
		type: 'Functional Cookies',
		icon: FiSettings,
		description:
			'These cookies enable enhanced functionality and personalization.',
		examples: [
			'Language preferences',
			'Region selection',
			'Theme settings',
			'User preferences',
		],
		color: 'purple',
	},
]

function CookiePolicyPage() {
	return (
		<PageTransition>
			<Seo
				title="Cookie Policy | Modern Tech Agency"
				description="Learn about how we use cookies and similar technologies to improve your browsing experience."
			/>

			{/* Hero Section */}
			<section className="relative py-20 bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50 overflow-hidden">
				<div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0iIzMzMzMzMzEwIi8+Cjwvc3ZnPg==')] opacity-40"></div>

				<div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
					<Reveal>
						<div className="inline-flex items-center rounded-full bg-blue-100 px-6 py-2 mb-8">
							<FiInfo className="w-4 h-4 text-blue-600 mr-2" />
							<span className="text-sm font-medium text-blue-900">
								Cookie Information
							</span>
						</div>

						<h1 className="font-display text-4xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
							Cookie Policy
						</h1>

						<p className="text-xl text-gray-600 leading-relaxed">
							Learn how we use cookies and similar technologies to enhance your
							experience on our website.
						</p>
					</Reveal>
				</div>
			</section>

			{/* Content */}
			<section className="py-20">
				<div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
					<div className="space-y-12">
						{/* What are cookies */}
						<Reveal>
							<div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-lg">
								<h2 className="text-2xl font-display font-bold text-gray-900 mb-6">
									What are Cookies?
								</h2>
								<p className="text-gray-700 leading-relaxed mb-4">
									Cookies are small text files that are stored on your device when
									you visit our website. They help us provide you with a better
									experience by remembering your preferences and analyzing how you
									use our site.
								</p>
								<p className="text-gray-700 leading-relaxed">
									We use both first-party cookies (set by our website) and
									third-party cookies (set by external services) to enhance
									functionality and gather analytics.
								</p>
							</div>
						</Reveal>

						{/* Cookie types */}
						<div className="space-y-8">
							{cookieTypes.map((cookie, index) => {
								const Icon = cookie.icon
								const colorClasses = {
									green: 'bg-green-50 border-green-200 text-green-800',
									blue: 'bg-blue-50 border-blue-200 text-blue-800',
									purple: 'bg-purple-50 border-purple-200 text-purple-800',
								}

								return (
									<Reveal key={cookie.type} delay={index * 0.1}>
										<div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-lg">
											<div className="flex items-center gap-3 mb-4">
												<Icon className={`w-6 h-6 text-${cookie.color}-500`} />
												<h3 className="text-xl font-display font-bold text-gray-900">
													{cookie.type}
												</h3>
											</div>
											<p className="text-gray-700 mb-6">
												{cookie.description}
											</p>
											<div className="flex flex-wrap gap-2">
												{cookie.examples.map((example) => (
													<span
														key={example}
														className={`px-3 py-1 rounded-full text-sm font-medium ${colorClasses[cookie.color]}`}
													>
														{example}
													</span>
												))}
											</div>
										</div>
									</Reveal>
								)
							})}
						</div>

						{/* Cookie management */}
						<Reveal>
							<div className="rounded-3xl border border-gray-200 bg-gradient-to-br from-amber-50 to-orange-50 p-8 shadow-lg">
								<h2 className="text-2xl font-display font-bold text-gray-900 mb-6">
									Managing Your Cookie Preferences
								</h2>
								<div className="grid gap-6 md:grid-cols-2">
									<div>
										<h3 className="font-semibold text-gray-900 mb-3">
											Browser Settings
										</h3>
										<p className="text-sm text-gray-700 mb-4">
											You can control cookies through your browser settings. Most
											browsers allow you to block or delete cookies.
										</p>
										<ul className="text-sm text-gray-600 space-y-1">
											<li>• Chrome: Settings &gt; Privacy &gt; Cookies</li>
											<li>• Firefox: Options &gt; Privacy &gt; Cookies</li>
											<li>• Safari: Preferences &gt; Privacy</li>
										</ul>
									</div>
									<div>
										<h3 className="font-semibold text-gray-900 mb-3">
											Our Cookie Banner
										</h3>
										<p className="text-sm text-gray-700 mb-4">
											When you first visit our site, you'll see a cookie banner
											where you can choose your preferences.
										</p>
										<button className="text-sm bg-amber-200 text-amber-800 px-4 py-2 rounded-lg font-medium">
											Manage Cookie Preferences
										</button>
									</div>
								</div>
							</div>
						</Reveal>
					</div>
				</div>
			</section>
		</PageTransition>
	)
}

export default CookiePolicyPage