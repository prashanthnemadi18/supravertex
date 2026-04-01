import { Link } from 'react-router-dom'
import { FaCheckCircle, FaArrowRight, FaCode, FaBrain, FaMobileAlt, FaRocket, FaDollarSign, FaClock } from 'react-icons/fa'

const Home = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 mb-6">
              <FaCheckCircle size={14} />
              <span className="text-sm font-medium">Professional Tech Solutions</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Build Your Next
              <span className="text-blue-600"> Digital Product</span>
            </h1>

            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              We help startups and businesses build scalable web applications, mobile apps, and AI-powered solutions with clean code and modern technology.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link 
                to="/contact" 
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Get Started
                <FaArrowRight size={14} />
              </Link>
              <Link 
                to="/projects" 
                className="inline-flex items-center gap-2 border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:border-blue-600 hover:text-blue-600 transition-colors"
              >
                View Projects
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              End-to-end technology solutions for modern businesses
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <ServiceCard
              icon={FaCode}
              title="Web Development"
              description="Responsive, fast, and SEO-optimized websites built with modern frameworks like React and Next.js."
            />
            <ServiceCard
              icon={FaBrain}
              title="AI & Machine Learning"
              description="Intelligent automation, predictive analytics, and custom ML models tailored to your business needs."
            />
            <ServiceCard
              icon={FaMobileAlt}
              title="Mobile Applications"
              description="Native and cross-platform mobile apps for iOS and Android with seamless user experiences."
            />
          </div>

          <div className="text-center mt-10">
            <Link to="/services" className="inline-flex items-center gap-2 text-blue-600 font-medium hover:underline">
              View All Services
              <FaArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Us</h2>
            <p className="text-lg text-gray-600">
              We deliver quality solutions that drive results
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={FaRocket}
              title="Fast Delivery"
              description="Agile development process with quick turnaround times and regular updates."
            />
            <FeatureCard
              icon={FaDollarSign}
              title="Affordable Pricing"
              description="Transparent pricing with flexible packages that fit your budget and requirements."
            />
            <FeatureCard
              icon={FaClock}
              title="24/7 Support"
              description="Dedicated support team available to help you whenever you need assistance."
            />
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
            <p className="text-lg text-gray-600">
              Recent work we're proud of
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <ProjectCard
              title="AgroGuard AI"
              description="AI-powered crop disease detection system using computer vision and deep learning."
              tech={['Python', 'TensorFlow', 'React']}
              icon={FaBrain}
            />
            <ProjectCard
              title="Resume Analyzer"
              description="Automated resume screening platform with NLP-based candidate matching."
              tech={['Python', 'NLP', 'Flask']}
              icon={FaCode}
            />
            <ProjectCard
              title="E-Commerce Platform"
              description="Full-stack online marketplace with payment integration and real-time inventory."
              tech={['React', 'Node.js', 'MongoDB']}
              icon={FaMobileAlt}
            />
          </div>

          <div className="text-center mt-10">
            <Link to="/projects" className="inline-flex items-center gap-2 text-blue-600 font-medium hover:underline">
              View All Projects
              <FaArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-4xl mx-auto px-6 md:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Let's discuss how we can help bring your ideas to life
          </p>
          <Link
            to="/contact"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  )
}

interface ServiceCardProps {
  icon: React.ComponentType<{ size?: number }>
  title: string
  description: string
}

const ServiceCard = ({ icon: Icon, title, description }: ServiceCardProps) => (
  <div className="bg-white p-8 rounded-xl border border-gray-200 hover:border-blue-600 hover:shadow-lg transition-all">
    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
      <div className="text-blue-600">
        <Icon size={24} />
      </div>
    </div>
    <h3 className="text-xl font-semibold text-gray-900 mb-3">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{description}</p>
  </div>
)

interface FeatureCardProps {
  icon: React.ComponentType<{ size?: number }>
  title: string
  description: string
}

const FeatureCard = ({ icon: Icon, title, description }: FeatureCardProps) => (
  <div className="text-center">
    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
      <div className="text-blue-600">
        <Icon size={28} />
      </div>
    </div>
    <h3 className="text-xl font-semibold text-gray-900 mb-3">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
)

interface ProjectCardProps {
  title: string
  description: string
  tech: string[]
  icon: React.ComponentType<{ size?: number }>
}

const ProjectCard = ({ title, description, tech, icon: Icon }: ProjectCardProps) => (
  <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all">
    <div className="bg-gradient-to-br from-blue-50 to-blue-100 h-48 flex items-center justify-center">
      <div className="text-blue-600">
        <Icon size={64} />
      </div>
    </div>
    <div className="p-6">
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 mb-4 text-sm">{description}</p>
      <div className="flex flex-wrap gap-2">
        {tech.map((t) => (
          <span key={t} className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full font-medium">
            {t}
          </span>
        ))}
      </div>
    </div>
  </div>
)

export default Home
