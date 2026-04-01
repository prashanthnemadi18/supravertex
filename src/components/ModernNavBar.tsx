import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaBars } from 'react-icons/fa'

interface ModernNavBarProps {
  onServicesTap: () => void
  onBenefitsTap: () => void
  onContactTap: () => void
}

const ModernNavBar = ({ onServicesTap, onBenefitsTap, onContactTap }: ModernNavBarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <motion.nav
      className="fixed top-4 left-4 right-4 md:left-5 md:right-5 z-50"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="bg-white rounded-full px-6 py-3 shadow-lg border border-gray-200 flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo and Brand */}
        <div className="flex items-center gap-3">
          <img src="/logo.jpeg" alt="Logo" className="w-10 h-10 rounded-lg object-cover" />
          <div className="hidden sm:flex flex-col">
            <span className="text-sm md:text-lg font-black tracking-wider text-gray-900">SUPRAVERTEX</span>
            <span className="text-[8px] md:text-[11px] font-semibold tracking-[4px] text-primary">PROJECTS</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-4">
          <NavButton label="Services" onClick={onServicesTap} />
          <NavButton label="Solutions" onClick={onBenefitsTap} />
          <button
            onClick={onContactTap}
            className="bg-primary text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-primary-dark transition-colors"
          >
            Contact
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-primary p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <FaBars size={24} />
        </button>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            className="absolute top-full right-0 mt-2 bg-white rounded-2xl shadow-xl border border-gray-200 py-2 min-w-[200px]"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <MobileMenuItem label="Services" onClick={() => { onServicesTap(); setIsMenuOpen(false) }} />
            <MobileMenuItem label="Solutions" onClick={() => { onBenefitsTap(); setIsMenuOpen(false) }} />
            <MobileMenuItem label="Contact" onClick={() => { onContactTap(); setIsMenuOpen(false) }} />
          </motion.div>
        )}
      </div>
    </motion.nav>
  )
}

const NavButton = ({ label, onClick }: { label: string; onClick: () => void }) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <button
      className={`px-5 py-3 rounded-2xl text-sm font-semibold transition-colors ${
        isHovered ? 'text-primary' : 'text-gray-600'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      {label}
    </button>
  )
}

const MobileMenuItem = ({ label, onClick }: { label: string; onClick: () => void }) => (
  <button
    className="w-full text-left px-4 py-3 hover:bg-gray-50 text-gray-900 font-medium"
    onClick={onClick}
  >
    {label}
  </button>
)

export default ModernNavBar
