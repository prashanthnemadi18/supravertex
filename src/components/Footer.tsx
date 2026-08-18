import { Link } from 'react-router-dom'
import { FaLinkedin, FaFacebook, FaInstagram, FaPhone, FaEnvelope, FaWhatsapp } from 'react-icons/fa'

const Footer = () => {
  const openUrl = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-10 md:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
              <img src="/logo.jpeg" alt="Logo" className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg object-cover" />
              <div>
                <div className="text-base sm:text-lg font-black tracking-wider text-gray-900">SUPRAVERTEX</div>
                <div className="text-[9px] sm:text-[10px] font-semibold tracking-[2px] sm:tracking-[3px] text-primary">PROJECTS</div>
              </div>
            </div>
            <p className="text-sm text-gray-600">
              Engineering the future with scalable tech solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-sm text-gray-600 hover:text-primary">Home</Link></li>
              <li><Link to="/services" className="text-sm text-gray-600 hover:text-primary">Services</Link></li>
              <li><Link to="/projects" className="text-sm text-gray-600 hover:text-primary">Projects</Link></li>
              <li><Link to="/about" className="text-sm text-gray-600 hover:text-primary">About</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Services</h3>
            <ul className="space-y-2">
              <li className="text-sm text-gray-600">Web Development</li>
              <li className="text-sm text-gray-600">Full Stack</li>
              <li className="text-sm text-gray-600">AI & ML</li>
              <li className="text-sm text-gray-600">Mobile Apps</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-gray-600">
                <FaPhone className="text-primary" />
                +91 81470 70249
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-600">
                <FaPhone className="text-primary" />
                +91 91108 55363
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-600">
                <FaEnvelope className="text-primary" />
                supravertex18@gmail.com
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 pt-6 sm:pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs sm:text-sm text-gray-500 text-center md:text-left">
            © 2026 Supravertex Projects. All Rights Reserved.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => openUrl('https://linkedin.com')}
              className="text-gray-600 hover:text-primary transition-colors"
              title="LinkedIn"
            >
              <FaLinkedin size={20} />
            </button>
            <button
              onClick={() => openUrl('https://www.facebook.com/share/1B8wFibkc4/')}
              className="text-gray-600 hover:text-primary transition-colors"
              title="Facebook"
            >
              <FaFacebook size={20} />
            </button>
            <button
              onClick={() => openUrl('https://www.instagram.com/supravertex/')}
              className="text-gray-600 hover:text-primary transition-colors"
              title="Instagram"
            >
              <FaInstagram size={20} />
            </button>
            <button
              onClick={() => {
                const msg = 'Hello! I would like to inquire about your services.'
                openUrl(`https://wa.me/918147070249?text=${encodeURIComponent(msg)}`)
              }}
              className="text-gray-600 hover:text-primary transition-colors"
              title="WhatsApp"
            >
              <FaWhatsapp size={20} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
