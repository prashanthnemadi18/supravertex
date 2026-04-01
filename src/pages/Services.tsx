import { motion } from 'framer-motion'
import { FaCode, FaLayerGroup, FaBrain, FaMobileAlt, FaShieldAlt, FaChartLine, FaCheck } from 'react-icons/fa'

const services = [
  {
    icon: FaCode,
    title: 'Web Development',
    description: 'Build modern, responsive websites that engage users and drive results.',
    tech: ['React', 'HTML', 'CSS', 'JavaScript', 'TypeScript'],
    features: ['Responsive Design', 'SEO-Friendly', 'Fast Loading', 'Cross-Browser Compatible'],
    gradient: ['#6366F1', '#4F46E5'],
  },
  {
    icon: FaLayerGroup,
    title: 'Full Stack Development',
    description: 'End-to-end solutions with robust backends and seamless frontends.',
    tech: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'REST APIs'],
    features: ['Frontend + Backend', 'API Integration', 'Database Design', 'Authentication'],
    gradient: ['#06B6D4', '#0891B2'],
  },
  {
    icon: FaBrain,
    title: 'AI & Machine Learning',
    description: 'Intelligent systems that learn and adapt to your business needs.',
    tech: ['Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'NLP'],
    features: ['Model Building', 'Prediction Systems', 'Data Analysis', 'Deep Learning'],
    gradient: ['#8B5CF6', '#A78BFA'],
  },
  {
    icon: FaMobileAlt,
    title: 'Mobile Apps',
    description: 'Native and cross-platform mobile applications for iOS and Android.',
    tech: ['React Native', 'Flutter', 'Android', 'iOS', 'Firebase'],
    features: ['Android / iOS Apps', 'Cross-Platform', 'Push Notifications', 'Offline Support'],
    gradient: ['#6366F1', '#8B5CF6'],
  },
  {
    icon: FaChartLine,
    title: 'Data Science',
    description: 'Transform raw data into actionable insights and visualizations.',
    tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Tableau'],
    features: ['Analytics', 'Visualization', 'Statistical Analysis', 'Reporting'],
    gradient: ['#F59E0B', '#D97706'],
  },
  {
    icon: FaShieldAlt,
    title: 'Cybersecurity',
    description: 'Protect your digital assets with comprehensive security solutions.',
    tech: ['Penetration Testing', 'Security Audits', 'Encryption', 'Compliance'],
    features: ['Secure Systems', 'Vulnerability Assessment', 'Security Consulting', 'Risk Management'],
    gradient: ['#06B6D4', '#6366F1'],
  },
]

const Services = () => {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-sm font-extrabold tracking-[4px] text-primary mb-4">OUR SERVICES</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-gray-900 mb-6">
            What We Offer
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive technology solutions tailored to your business needs
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="space-y-12">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} index={index} />
          ))}
        </div>
      </div>
    </div>
  )
}

interface ServiceCardProps {
  icon: React.ComponentType<{ className?: string; size?: number }>
  title: string
  description: string
  tech: string[]
  features: string[]
  gradient: string[]
  index: number
}

const ServiceCard = ({ icon: Icon, title, description, tech, features, gradient, index }: ServiceCardProps) => {
  return (
    <motion.div
      className="bg-white rounded-3xl border border-gray-200 shadow-lg hover:shadow-2xl transition-all overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <div className="grid md:grid-cols-2 gap-8 p-8 md:p-10">
        {/* Left Side */}
        <div>
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6"
            style={{ background: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})` }}
          >
            <Icon className="text-white" size={36} />
          </div>
          
          <h2 className="text-3xl font-black text-gray-900 mb-4">{title}</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">{description}</p>

          {/* Tech Stack */}
          <div className="mb-6">
            <h3 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider">Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {tech.map((t) => (
                <span
                  key={t}
                  className="text-xs px-3 py-1.5 rounded-full font-semibold"
                  style={{
                    backgroundColor: `${gradient[0]}15`,
                    color: gradient[0],
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side - Features */}
        <div className="flex flex-col justify-center">
          <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Features</h3>
          <ul className="space-y-3">
            {features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ backgroundColor: `${gradient[0]}20` }}
                >
                  <FaCheck size={12} style={{ color: gradient[0] }} />
                </div>
                <span className="text-gray-700">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  )
}

export default Services
