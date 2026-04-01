import { FaLinkedin, FaGithub, FaInstagram } from 'react-icons/fa'

interface FooterProps {
  onSocialTap: (url: string) => void
}

const Footer = ({ onSocialTap }: FooterProps) => {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-8">
      <div className="border-t border-gray-200 pt-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img src="/logo.jpeg" alt="Logo" className="w-8 h-8 rounded-lg object-cover" />
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-5">
            <SocialIcon
              icon={FaLinkedin}
              onClick={() => onSocialTap('https://linkedin.com')}
            />
            <SocialIcon
              icon={FaGithub}
              onClick={() => onSocialTap('https://github.com')}
            />
            <SocialIcon
              icon={FaInstagram}
              onClick={() => onSocialTap('https://instagram.com')}
            />
          </div>
        </div>

        <p className="text-center text-sm text-gray-500">
          © 2026 Supravertex Projects. All Rights Reserved.
        </p>
      </div>
    </div>
  )
}

interface SocialIconProps {
  icon: React.ComponentType<{ className?: string; size?: number }>
  onClick: () => void
}

const SocialIcon = ({ icon: Icon, onClick }: SocialIconProps) => {
  return (
    <button
      onClick={onClick}
      className="text-gray-600 hover:text-primary transition-colors p-2"
    >
      <Icon size={20} />
    </button>
  )
}

export default Footer
