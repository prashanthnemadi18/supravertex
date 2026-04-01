import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaCode, FaLayerGroup, FaBrain, FaMobileAlt, FaShieldAlt, FaChartLine, FaCheck, FaArrowLeft } from 'react-icons/fa'

const services = [
  {
    icon: FaCode,
    title: 'Web Development',
    description: 'Build modern, responsive websites that engage users and drive results.',
    image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&h=600&fit=crop&q=80',
    tech: ['React', 'HTML', 'CSS', 'JavaScript', 'TypeScript'],
    features: ['Responsive Design', 'SEO-Friendly', 'Fast Loading', 'Cross-Browser Compatible'],
    gradient: ['#2563eb', '#1e40af'],
  },
  {
    icon: FaLayerGroup,
    title: 'Full Stack Development',
    description: 'End-to-end solutions with robust backends and seamless frontends.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop&q=80',
    tech: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'REST APIs'],
    features: ['Frontend + Backend', 'API Integration', 'Database Design', 'Authentication'],
    gradient: ['#2563eb', '#1e40af'],
  },
  {
    icon: FaBrain,
    title: 'AI & Machine Learning',
    description: 'Intelligent systems that learn and adapt to your business needs.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop&q=80',
    tech: ['Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'NLP'],
    features: ['Model Building', 'Prediction Systems', 'Data Analysis', 'Deep Learning'],
    gradient: ['#2563eb', '#1e40af'],
  },
  {
    icon: FaMobileAlt,
    title: 'Mobile Apps',
    description: 'Native and cross-platform mobile applications for iOS and Android.',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop&q=80',
    tech: ['React Native', 'Flutter', 'Android', 'iOS', 'Firebase'],
    features: ['Android / iOS Apps', 'Cross-Platform', 'Push Notifications', 'Offline Support'],
    gradient: ['#2563eb', '#1e40af'],
  },
  {
    icon: FaChartLine,
    title: 'Data Science',
    description: 'Transform raw data into actionable insights and visualizations.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&q=80',
    tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Tableau'],
    features: ['Analytics', 'Visualization', 'Statistical Analysis', 'Reporting'],
    gradient: ['#2563eb', '#1e40af'],
  },
  {
    icon: FaShieldAlt,
    title: 'Cybersecurity',
    description: 'Protect your digital assets with comprehensive security solutions.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=600&fit=crop&q=80',
    tech: ['Penetration Testing', 'Security Audits', 'Encryption', 'Compliance'],
    features: ['Secure Systems', 'Vulnerability Assessment', 'Security Consulting', 'Risk Management'],
    gradient: ['#2563eb', '#1e40af'],
  },
]

const Services = () => {
  const navigate = useNavigate()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="pt-24 sm:pt-28 pb-12 sm:pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-4 sm:mb-6 inline-flex items-center gap-2 text-slate-600 hover:text-blue-600 transition-colors text-sm sm:text-base"
        >
          <FaArrowLeft size={16} />
          <span className="font-medium">Back</span>
        </button>

        {/* Header */}
        <div className="mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-2 sm:mb-3">
            Our Services
          </h1>
          <p className="text-base sm:text-lg text-slate-600">
            Technology solutions for modern businesses
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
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
  image: string
  tech: string[]
  features: string[]
  gradient: string[]
  index: number
}

const ServiceCard = ({ icon: Icon, title, description, image, tech, features }: ServiceCardProps) => {
  return (
    <div className="bg-white rounded-lg border border-slate-200 hover:border-blue-600 hover:shadow-md transition-all overflow-hidden">
      {/* Service Image */}
      <div className="relative h-44 overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-3 left-3">
          <div className="w-11 h-11 bg-blue-600 rounded-lg flex items-center justify-center">
            <Icon className="text-white" size={20} />
          </div>
        </div>
      </div>

      <div className="p-5">
        <h2 className="text-xl font-semibold text-slate-900 mb-2">{title}</h2>
        <p className="text-slate-600 mb-4 leading-relaxed">{description}</p>

        {/* Features */}
        <div className="mb-4">
          <h3 className="text-sm font-medium text-slate-900 mb-2">Key Features</h3>
          <ul className="space-y-1.5">
            {features.map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <FaCheck size={12} className="text-blue-600 mt-1 flex-shrink-0" />
                <span className="text-sm text-slate-600">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack */}
        <div>
          <h3 className="text-sm font-medium text-slate-900 mb-2">Technologies</h3>
          <div className="flex flex-wrap gap-2">
            {tech.map((t) => (
              <span
                key={t}
                className="text-xs px-2.5 py-1 rounded font-medium bg-slate-100 text-slate-700"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Services
