import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaLinkedin, FaGithub, FaInstagram, FaWhatsapp } from 'react-icons/fa'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-sm font-extrabold tracking-[4px] text-primary mb-4">GET IN TOUCH</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-gray-900 mb-6">
            Contact Us
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Have a project in mind? Let's discuss how we can help bring your ideas to life
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            className="bg-white rounded-3xl p-8 md:p-10 border border-gray-200 shadow-lg"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-2xl font-black text-gray-900 mb-6">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-bold text-gray-900 mb-2">
                  Your Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-bold text-gray-900 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-bold text-gray-900 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  placeholder="+91 12345 67890"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-bold text-gray-900 mb-2">
                  Your Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-primary-dark transition-all hover:scale-[1.02] shadow-lg"
              >
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            {/* Contact Cards */}
            <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-3xl p-8 border border-primary/20">
              <h2 className="text-2xl font-black text-gray-900 mb-6">Contact Information</h2>
              
              <div className="space-y-6">
                <ContactInfoItem
                  icon={FaPhone}
                  title="Phone Numbers"
                  details={['+91 81470 70249', '+91 91108 55363']}
                  color="#6366F1"
                />
                <ContactInfoItem
                  icon={FaEnvelope}
                  title="Email"
                  details={['info@supravertex.com', 'support@supravertex.com']}
                  color="#06B6D4"
                />
                <ContactInfoItem
                  icon={FaMapMarkerAlt}
                  title="Location"
                  details={['Bangalore, Karnataka', 'India']}
                  color="#8B5CF6"
                />
              </div>
            </div>

            {/* Quick Contact */}
            <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-lg">
              <h3 className="text-xl font-black text-gray-900 mb-6">Quick Contact</h3>
              <div className="grid grid-cols-2 gap-4">
                <QuickContactButton
                  icon={FaWhatsapp}
                  label="WhatsApp"
                  color="#25D366"
                  onClick={() => {
                    const msg = 'Hello! I would like to inquire about your services.'
                    window.open(`https://wa.me/918147070249?text=${encodeURIComponent(msg)}`, '_blank')
                  }}
                />
                <QuickContactButton
                  icon={FaPhone}
                  label="Call Now"
                  color="#6366F1"
                  onClick={() => window.open('tel:+918147070249')}
                />
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-lg">
              <h3 className="text-xl font-black text-gray-900 mb-6">Follow Us</h3>
              <div className="flex gap-4">
                <SocialButton
                  icon={FaLinkedin}
                  color="#0A66C2"
                  onClick={() => window.open('https://linkedin.com', '_blank')}
                />
                <SocialButton
                  icon={FaGithub}
                  color="#181717"
                  onClick={() => window.open('https://github.com', '_blank')}
                />
                <SocialButton
                  icon={FaInstagram}
                  color="#E4405F"
                  onClick={() => window.open('https://instagram.com', '_blank')}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

interface ContactInfoItemProps {
  icon: React.ComponentType<{ size?: number }>
  title: string
  details: string[]
  color: string
}

const ContactInfoItem = ({ icon: Icon, title, details, color }: ContactInfoItemProps) => (
  <div className="flex gap-4">
    <div
      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
      style={{ backgroundColor: `${color}15`, color }}
    >
      <Icon size={20} />
    </div>
    <div>
      <h4 className="font-bold text-gray-900 mb-1">{title}</h4>
      {details.map((detail, index) => (
        <p key={index} className="text-sm text-gray-600">
          {detail}
        </p>
      ))}
    </div>
  </div>
)

interface QuickContactButtonProps {
  icon: React.ComponentType<{ size?: number }>
  label: string
  color: string
  onClick: () => void
}

const QuickContactButton = ({ icon: Icon, label, color, onClick }: QuickContactButtonProps) => (
  <button
    onClick={onClick}
    className="flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all hover:scale-105"
    style={{ borderColor: `${color}30`, backgroundColor: `${color}08` }}
  >
    <div style={{ color }}>
      <Icon size={24} />
    </div>
    <span className="text-sm font-bold" style={{ color }}>
      {label}
    </span>
  </button>
)

interface SocialButtonProps {
  icon: React.ComponentType<{ size?: number }>
  color: string
  onClick: () => void
}

const SocialButton = ({ icon: Icon, color, onClick }: SocialButtonProps) => (
  <button
    onClick={onClick}
    className="w-14 h-14 rounded-xl flex items-center justify-center transition-all hover:scale-110"
    style={{ backgroundColor: `${color}15` }}
  >
    <div style={{ color }}>
      <Icon size={24} />
    </div>
  </button>
)

export default Contact
