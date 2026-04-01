import { motion } from 'framer-motion'

interface SectionHeaderProps {
  label: string
  title: string
  subtitle: string
}

const SectionHeader = ({ label, title, subtitle }: SectionHeaderProps) => {
  return (
    <motion.div
      className="text-center"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <p className="text-sm font-extrabold tracking-[4px] text-primary mb-4">{label}</p>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-3">{title}</h2>
      <p className="text-lg text-gray-600">{subtitle}</p>
    </motion.div>
  )
}

export default SectionHeader
