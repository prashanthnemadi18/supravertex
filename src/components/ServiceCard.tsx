import { useState } from 'react'
import { motion } from 'framer-motion'
import { IconType } from 'react-icons'

interface ServiceCardProps {
  icon: IconType
  title: string
  desc: string
  gradient: string[]
  delay: number
}

const ServiceCard = ({ icon: Icon, title, desc, gradient, delay }: ServiceCardProps) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      className={`bg-white p-8 rounded-3xl border transition-all duration-300 ${
        isHovered ? 'border-opacity-50 shadow-2xl -translate-y-2' : 'border-gray-200 shadow-md'
      }`}
      style={{
        borderColor: isHovered ? gradient[0] : undefined,
        boxShadow: isHovered ? `0 20px 40px ${gradient[0]}33` : undefined,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: delay / 1000, duration: 0.6 }}
    >
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
        style={{
          background: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})`,
        }}
      >
        <Icon className="text-white" size={28} />
      </div>

      <h3 className="text-xl font-black text-gray-900 mb-3">{title}</h3>
      <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
    </motion.div>
  )
}

export default ServiceCard
