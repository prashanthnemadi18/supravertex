import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaCheckCircle, FaArrowRight, FaCode, FaBrain, FaMobileAlt, FaRocket, FaDollarSign, FaBolt } from 'react-icons/fa'
import ModernBackdrop from '../components/ModernBackdrop'

const Home = () => {
  return (
    <div className="relative">
      <ModernBackdrop />
      
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="pt-32 md:pt-40 pb-20">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="flex flex-col items-center text-center">
              <motion.div
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary/30 bg-gradient-to-r from-primary/10 to-secondary/10 mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <FaCheckCircle className="text-primary" size={16} />
                <span className="text-xs font-bold tracking-[2px] text-primary">ENGINEERING THE FUTURE</span>
              </motion.div>

              <motion.h1
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
              >
                Scalable Tech
                <br />
                Solutions
              </motion.h1>

              <motion.p
                className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mb-12 leading-relaxed"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
              >
                We architect responsive web platforms, high-performance full-stack systems, and AI-integrated products designed to scale with your ambition.
              </motion.p>

              <motion.div
                className="flex flex-col sm:flex-row gap-5 items-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                <Link to="/contact" className="bg-primary text-white px-9 py-5 rounded-full font-bold text-base flex items-center gap-3 hover:bg-primary-dark transition-all hover:scale-105 shadow-lg">
                  🚀 Get Started
                  <FaArrowRight size={18} />
                </Link>
                <Link to="/contact" className="border-2 border-primary text-primary px-9 py-5 rounded-full font-bold text-base hover:bg-primary hover:text-white transition-all hover:scale-105">
                  📞 Contact Us
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Preview */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="text-center mb-14">
              <p className="text-sm font-extrabold tracking-[4px] text-primary mb-4">OUR SERVICES</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-3">What We Offer</h2>
              <p className="text-lg text-gray-600">Comprehensive tech solutions for your business</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <ServicePreviewCard
                icon={FaCode}
                title="Web Development"
                description="Responsive, SEO-friendly websites"
                gradient={['#6366F1', '#4F46E5']}
              />
              <ServicePreviewCard
                icon={FaBrain}
                title="AI & ML"
                description="Intelligent automation solutions"
                gradient={['#8B5CF6', '#A78BFA']}
              />
              <ServicePreviewCard
                icon={FaMobileAlt}
                title="Mobile Apps"
                description="Cross-platform native apps"
                gradient={['#06B6D4', '#0891B2']}
              />
            </div>

            <div className="text-center mt-10">
              <Link to="/services" className="inline-flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all">
                View All Services <FaArrowRight />
              </Link>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="text-center mb-14">
              <p className="text-sm font-extrabold tracking-[4px] text-primary mb-4">WHY CHOOSE US</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-3">Built for Excellence</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <WhyChooseCard
                icon={FaBolt}
                title="Clean Code"
                description="Industry-standard practices and maintainable architecture"
                color="#6366F1"
              />
              <WhyChooseCard
                icon={FaDollarSign}
                title="Affordable Pricing"
                description="Quality solutions that fit your budget"
                color="#06B6D4"
              />
              <WhyChooseCard
                icon={FaRocket}
                title="Fast Delivery"
                description="Agile development with quick turnaround times"
                color="#8B5CF6"
              />
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="text-center mb-14">
              <p className="text-sm font-extrabold tracking-[4px] text-primary mb-4">FEATURED WORK</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-3">Our Projects</h2>
              <p className="text-lg text-gray-600">See what we've built</p>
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

            <div className="text-center mt-10">
              <Link to="/projects" className="inline-flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all">
                View All Projects <FaArrowRight />
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-6 md:px-8">
            <motion.div
              className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-[40px] border border-primary/20 p-8 md:p-16 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-4">
                Let's Build Your Idea
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Ready to transform your vision into reality?
              </p>
              <Link
                to="/contact"
                className="inline-block bg-primary text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-primary-dark transition-all hover:scale-105 shadow-lg"
              >
                Start Your Project
              </Link>
            </motion.div>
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
  gradient: string[]
}

const ServicePreviewCard = ({ icon: Icon, title, description, gradient }: ServicePreviewCardProps) => (
  <motion.div
    className="bg-white p-8 rounded-3xl border border-gray-200 shadow-md hover:shadow-xl transition-all hover:-translate-y-2"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
  >
    <div
      className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
      style={{ background: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})` }}
    >
      <Icon className="text-white" size={28} />
    </div>
    <h3 className="text-xl font-black text-gray-900 mb-3">{title}</h3>
    <p className="text-sm text-gray-600">{description}</p>
  </motion.div>
)

interface WhyChooseCardProps {
  icon: React.ComponentType<{ size?: number }>
  title: string
  description: string
  color: string
}

const WhyChooseCard = ({ icon: Icon, title, description, color }: WhyChooseCardProps) => (
  <motion.div
    className="text-center p-6"
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
  >
    <div
      className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5"
      style={{ backgroundColor: `${color}1A`, color }}
    >
      <Icon size={40} />
    </div>
    <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
    <p className="text-sm text-gray-600">{description}</p>
  </motion.div>
)

interface FeaturedProjectCardProps {
  title: string
  description: string
  tech: string[]
}

const FeaturedProjectCard = ({ title, description, tech }: FeaturedProjectCardProps) => (
  <motion.div
    className="bg-white p-6 rounded-2xl border border-gray-200 shadow-md hover:shadow-xl transition-all"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
  >
    <div className="bg-gradient-to-br from-primary/10 to-secondary/10 h-40 rounded-xl mb-4 flex items-center justify-center">
      <span className="text-4xl">🚀</span>
    </div>
    <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
    <p className="text-sm text-gray-600 mb-4">{description}</p>
    <div className="flex flex-wrap gap-2">
      {tech.map((t) => (
        <span key={t} className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-semibold">
          {t}
        </span>
      ))}
    </div>
  </motion.div>
)

export default Home
