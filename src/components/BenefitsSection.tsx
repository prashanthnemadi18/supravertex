import { motion } from 'framer-motion'
import { FaBolt, FaShieldAlt, FaChartLine, FaDesktop } from 'react-icons/fa'
import SectionHeader from './SectionHeader'

const benefits = [
  {
    icon: FaBolt,
    title: 'Blazing Speed',
    desc: 'Optimized performance for sub-second load times.',
    color: '#6366F1',
  },
  {
    icon: FaShieldAlt,
    title: 'Secure by Default',
    desc: 'Hardened architecture protecting every data point.',
    color: '#06B6D4',
  },
  {
    icon: FaChartLine,
    title: 'Cloud Ready',
    desc: 'Built to handle sudden traffic spikes seamlessly.',
    color: '#8B5CF6',
  },
  {
    icon: FaDesktop,
    title: 'Responsive Design',
    desc: 'Perfect experiences on every device and screen.',
    color: '#F59E0B',
  },
]

const BenefitsSection = () => {
  return (
    <div className="bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <SectionHeader
          label="WHY SUPRAVERTEX"
          title="Built for Scale"
          subtitle="Industry-leading development standards"
        />

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <BenefitPoint key={index} {...benefit} />
          ))}
        </div>
      </div>
    </div>
  )
}

interface BenefitPointProps {
  icon: React.ComponentType<{ className?: string; size?: number }>
  title: string
  desc: string
  color: string
}

const BenefitPoint = ({ icon: Icon, title, desc, color }: BenefitPointProps) => {
  return (
    <motion.div
      className="flex flex-col items-center text-center p-6"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div
        className="w-20 h-20 rounded-full flex items-center justify-center mb-5"
        style={{ backgroundColor: `${color}1A` }}
      >
        <Icon className="text-[40px]" style={{ color }} size={40} />
      </div>
      <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
    </motion.div>
  )
}

export default BenefitsSection
