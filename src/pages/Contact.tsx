import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaLinkedin, FaFacebook, FaInstagram, FaWhatsapp, FaArrowLeft } from 'react-icons/fa'

const Contact = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          access_key: '2075eb87-9347-46e7-80de-f47ed305f304',
          name: formData.name,
          email: formData.email,
          phone: formData.phone || 'Not provided',
          message: formData.message,
          subject: `Contact Form: Message from ${formData.name}`,
        }),
      })

      const data = await response.json()

      if (data.success) {
        alert('Thank you for your message! We will get back to you soon.')
        setFormData({ name: '', email: '', phone: '', message: '' })
      } else {
        alert('Something went wrong. Please try again or contact us directly.')
      }
    } catch (error) {
      alert('Failed to send message. Please try again or contact us directly at supravertex18@gmail.com')
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="pt-24 sm:pt-28 pb-12 sm:pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-600 hover:text-blue-600 mb-6 transition-colors font-medium"
        >
          <FaArrowLeft size={16} />
          Back
        </button>

        {/* Header */}
        <div className="mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-2 sm:mb-3">
            Contact Us
          </h1>
          <p className="text-base sm:text-lg text-slate-600">
            Have a project in mind? Let's discuss how we can help
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
          {/* Contact Form */}
          <div className="bg-white rounded-lg p-5 sm:p-6 md:p-7 lg:p-8 border border-slate-200">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-5 sm:mb-6">Send a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-900 mb-2">
                  Your Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-none transition-all"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-900 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-none transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-slate-900 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-none transition-all"
                  placeholder="+91 12345 67890"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-900 mb-2">
                  Your Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-none transition-all resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-5 sm:space-y-6">
            {/* Contact Cards */}
            <div className="bg-slate-50 rounded-lg p-5 sm:p-6 md:p-7 border border-slate-200">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-4 sm:mb-5">Contact Information</h2>
              
              <div className="space-y-5">
                <ContactInfoItem
                  icon={FaPhone}
                  title="Phone"
                  details={['+91 81470 70249', '+91 91108 55363']}
                />
                <ContactInfoItem
                  icon={FaEnvelope}
                  title="Email"
                  details={['supravertex18@gmail.com']}
                />
                <ContactInfoItem
                  icon={FaMapMarkerAlt}
                  title="Location"
                  details={['Bangalore, Karnataka', 'India']}
                />
              </div>
            </div>

            {/* Quick Contact */}
            <div className="bg-white rounded-lg p-5 sm:p-6 md:p-7 border border-slate-200">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-3 sm:mb-4">Quick Contact</h3>
              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                <QuickContactButton
                  icon={FaWhatsapp}
                  label="WhatsApp"
                  onClick={() => {
                    const msg = 'Hello! I would like to inquire about your services.'
                    window.open(`https://wa.me/918147070249?text=${encodeURIComponent(msg)}`, '_blank')
                  }}
                />
                <QuickContactButton
                  icon={FaPhone}
                  label="Call Now"
                  onClick={() => window.open('tel:+918147070249')}
                />
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-white rounded-lg p-5 sm:p-6 md:p-7 border border-slate-200">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-3 sm:mb-4">Follow Us</h3>
              <div className="flex gap-2 sm:gap-3">
                <SocialButton
                  icon={FaLinkedin}
                  onClick={() => window.open('https://linkedin.com', '_blank')}
                />
                <SocialButton
                  icon={FaFacebook}
                  onClick={() => window.open('https://www.facebook.com/share/1B8wFibkc4/', '_blank')}
                />
                <SocialButton
                  icon={FaInstagram}
                  onClick={() => window.open('https://www.instagram.com/supravertex/', '_blank')}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

interface ContactInfoItemProps {
  icon: React.ComponentType<{ size?: number }>
  title: string
  details: string[]
}

const ContactInfoItem = ({ icon: Icon, title, details }: ContactInfoItemProps) => (
  <div className="flex gap-3">
    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
      <div className="text-blue-600">
        <Icon size={18} />
      </div>
    </div>
    <div>
      <h4 className="font-medium text-slate-900 mb-1">{title}</h4>
      {details.map((detail, index) => (
        <p key={index} className="text-sm text-slate-600">
          {detail}
        </p>
      ))}
    </div>
  </div>
)

interface QuickContactButtonProps {
  icon: React.ComponentType<{ size?: number }>
  label: string
  onClick: () => void
}

const QuickContactButton = ({ icon: Icon, label, onClick }: QuickContactButtonProps) => (
  <button
    onClick={onClick}
    className="flex flex-col items-center gap-2 p-4 rounded-lg border border-slate-200 hover:border-blue-600 hover:bg-blue-50 transition-all"
  >
    <div className="text-blue-600">
      <Icon size={22} />
    </div>
    <span className="text-sm font-medium text-slate-900">
      {label}
    </span>
  </button>
)

interface SocialButtonProps {
  icon: React.ComponentType<{ size?: number }>
  onClick: () => void
}

const SocialButton = ({ icon: Icon, onClick }: SocialButtonProps) => (
  <button
    onClick={onClick}
    className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center hover:bg-blue-100 transition-colors"
  >
    <div className="text-slate-700 hover:text-blue-600">
      <Icon size={20} />
    </div>
  </button>
)

export default Contact
