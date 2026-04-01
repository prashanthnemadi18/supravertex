import { motion } from 'framer-motion'
import { FaCode, FaLayerGroup, FaBrain, FaMobileAlt, FaShieldAlt, FaCloudUploadAlt } from 'react-icons/fa'
import SectionHeader from './SectionHeader'
import ServiceCard from './ServiceCard'

const services = [
  {
    icon: FaCode,
    title: 'Web Platforms',
    desc: 'Modern, blazing fast, and responsive web experiences built with the latest tech stack.',
    gradient: ['#6366F1', '#4F46E5'],
    delay: 0,
  },
  {
    icon: FaLayerGroup,
    title: 'Full-Stack Systems',
    desc: 'Robust end-to-end architecture with secure backends and seamless frontends.',
    gradient: ['#06B6D4', '#0891B2'],
    delay: 100,
  },
  {
    icon: FaBrain,
    title: 'AI & Data Science',
    desc: 'Intelligent automation and predictive analytics to give your business a competitive edge.',
    gradient: ['#8B5CF6', '#A78BFA'],
    delay: 200,
  },
  {
    icon: FaMobileAlt,
    title: 'Mobile Apps',
    desc: 'Cross-platform native apps that deliver exceptional user performance and design.',
    gradient: ['#6366F1', '#8B5CF6'],
    delay: 300,
  },
  {
    icon: FaShieldAlt,
    title: 'Cybersecurity',
    desc: 'Deep security audits and proactive protection strategies for your digital assets.',
    gradient: ['#06B6D4', '#6366F1'],
    delay: 400,
  },
  {
    icon: FaCloudUploadAlt,
    title: 'Cloud Scaling',
    desc: 'Auto-scaling cloud infrastructure designed for high traffic and reliability.',
    gradient: ['#8B5CF6', '#06B6D4'],
    delay: 500,
  },
]

const ServicesSection = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-8">
      <SectionHeader
        label="OUR SERVICES"
        title="Digital Excellence"
        subtitle="Crafting solutions that push boundaries"
      />

      <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <ServiceCard key={index} {...service} />
        ))}
      </div>
    </div>
  )
}

export default ServicesSection
