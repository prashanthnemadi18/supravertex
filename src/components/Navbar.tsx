import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaBars, FaTimes } from 'react-icons/fa'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ]

  const isActive = (path: string) => location.pathname === path

  return (
    <motion.nav
      className="fixed top-4 left-4 right-4 md:left-5 md:right-5 z-50"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="bg-white rounded-full px-6 py-3 shadow-lg border border-gray-200 flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo and Brand */}
        <Link to="/" className="flex items-center gap-3">
          <img src="/logo.jpeg" alt="Logo" className="w-10 h-10 rounded-lg object-cover" />
          <div className="hidden sm:flex flex-col">
            <span className="text-sm md:text-lg font-black tracking-wider text-gray-900">SUPRAVERTEX</span>
            <span className="text-[8px] md:text-[11px] font-semibold tracking-[4px] text-primary">PROJECTS</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-5 py-3 rounded-2xl text-sm font-semibold transition-colors ${
                isActive(link.path) ? 'text-primary bg-primary/10' : 'text-gray-600 hover:text-primary'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-primary p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            className="absolute top-full right-0 mt-2 bg-white rounded-2xl shadow-xl border border-gray-200 py-2 min-w-[200px]"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block w-full text-left px-4 py-3 hover:bg-gray-50 font-medium ${
                  isActive(link.path) ? 'text-primary bg-primary/5' : 'text-gray-900'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </div>
    </motion.nav>
  )
}

export default Navbar
