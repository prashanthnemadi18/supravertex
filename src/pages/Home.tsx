import { Link } from 'react-router-dom'
import { FaCheckCircle, FaArrowRight, FaCode, FaBrain, FaMobileAlt, FaRocket, FaDollarSign, FaBolt } from 'react-icons/fa'
import ModernBackdrop from '../components/ModernBackdrop'

const Home = () => {
  return (
    <div className="relative">
      <ModernBackdrop />
      
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="pt-24 md:pt-32 pb-16">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="flex flex-col items-center text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-6">
                <FaCheckCircle className="text-primary" size={14} />
                <span className="text-xs font-semibold text-primary">ENGINEERING THE FUTURE</span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6 text-gray-900">
                Scalable Tech Solutions
              </h1>

              <p className="text-base sm:text-lg text-gray-600 max-w-2xl mb-10 leading-relaxed">
                We architect responsive web platforms, high-performance full-stack systems, and AI-integrated products designed to scale with your ambition.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 items-center">
                <Link to="/contact" className="bg-primary text-white px-8 py-3 rounded-lg font-semibold text-base flex items-center gap-2 hover:bg-primary-dark transition-colors">
                  Get Started
                  <FaArrowRight size={16} />
                </Link>
                <Link to="/contact" className="border-2 border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold text-base hover:border-primary hover:text-primary transition-colors">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Services Preview */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="text-center mb-12">
              <p className="text-sm font-bold text-primary mb-2">OUR SERVICES</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">What We Offer</h2>
              <p className="text-gray-600">Comprehensive tech solutions for your business</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <ServicePreviewCard
                icon={FaCode}
                title="Web Development"
                description="Responsive, SEO-friendly websites"
              />
              <ServicePreviewCard
                icon={FaBrain}
                title="AI & ML"
                description="Intelligent automation solutions"
              />
              <ServicePreviewCard
                icon={FaMobileAlt}
                title="Mobile Apps"
                description="Cross-platform native apps"
              />
            </div>

            <div className="text-center mt-8">
              <Link to="/services" className="inline-flex items-center gap-2 text-primary font-semibold hover:underline">
                View All Services <FaArrowRight />
              </Link>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="text-center mb-12">
              <p className="text-sm font-bold text-primary mb-2">WHY CHOOSE US</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Built for Excellence</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <WhyChooseCard
                icon={FaBolt}
                title="Clean Code"
                description="Industry-standard practices and maintainable architecture"
              />
              <WhyChooseCard
                icon={FaDollarSign}
                title="Affordable Pricing"
                description="Quality solutions that fit your budget"
              />
              <WhyChooseCard
                icon={FaRocket}
                title="Fast Delivery"
                description="Agile development with quick turnaround times"
              />
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="text-center mb-12">
              <p className="text-sm font-bold text-primary mb-2">FEATURED WORK</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">Our Projects</h2>
              <p className="text-gray-600">See what we've built</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <FeaturedProjectCard
                title="AgroGuard AI"
                description="AI-powered agricultural monitoring system"
                tech={['Python', 'TensorFlow', 'React']}
              />
              <FeaturedProjectCard
                title="Resume Screening"
                description="Automated resume analysis with ML"
                tech={['Python', 'NLP', 'Flask']}
              />
              <FeaturedProjectCard
                title="Portfolio Website"
                description="Modern responsive portfolio platform"
                tech={['React', 'TypeScript', 'Tailwind']}
              />
            </div>

            <div className="text-center mt-8">
              <Link to="/projects" className="inline-flex items-center gap-2 text-primary font-semibold hover:underline">
                View All Projects <FaArrowRight />
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-6 md:px-8">
            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 md:p-12 text-center">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Let's Build Your Idea
              </h2>
              <p className="text-gray-600 mb-8">
                Ready to transform your vision into reality?
              </p>
              <Link
                to="/contact"
                className="inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-dark transition-colors"
              >
                Start Your Project
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

interface ServicePreviewCardProps {
  icon: React.ComponentType<{ className?: string; size?: number }>
  title: string
  description: string
}

const ServicePreviewCard = ({ icon: Icon, title, description }: ServicePreviewCardProps) => (
  <div className="bg-white p-6 rounded-xl border border-gray-200 hover:border-primary hover:shadow-md transition-all">
    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
      <Icon className="text-primary" size={24} />
    </div>
    <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
    <p className="text-sm text-gray-600">{description}</p>
  </div>
)

interface WhyChooseCardProps {
  icon: React.ComponentType<{ size?: number }>
  title: string
  description: string
}

const WhyChooseCard = ({ icon: Icon, title, description }: WhyChooseCardProps) => (
  <div className="text-center p-6">
    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
      <div className="text-primary">
        <Icon size={32} />
      </div>
    </div>
    <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
    <p className="text-sm text-gray-600">{description}</p>
  </div>
)

interface FeaturedProjectCardProps {
  title: string
  description: string
  tech: string[]
}

const FeaturedProjectCard = ({ title, description, tech }: FeaturedProjectCardProps) => (
  <div className="bg-white p-6 rounded-xl border border-gray-200 hover:border-primary hover:shadow-md transition-all">
    <div className="bg-gray-100 h-32 rounded-lg mb-4 flex items-center justify-center">
      <span className="text-4xl">🚀</span>
    </div>
    <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
    <p className="text-sm text-gray-600 mb-4">{description}</p>
    <div className="flex flex-wrap gap-2">
      {tech.map((t) => (
        <span key={t} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded font-medium">
          {t}
        </span>
      ))}
    </div>
  </div>
)

export default Home
