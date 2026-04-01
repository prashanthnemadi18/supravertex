import { motion } from 'framer-motion'
import { FaPhone, FaWhatsapp } from 'react-icons/fa'

interface ContactSectionProps {
  onCall: (url: string) => void
}

const contacts = [
  {
    name: 'Prashanth N',
    phone: '+91 81470 70249',
    whatsapp: '918147070249',
  },
  {
    name: 'Sunil A M',
    phone: '+91 91108 55363',
    whatsapp: '919110855363',
  },
]

const ContactSection = ({ onCall }: ContactSectionProps) => {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-8">
      <motion.div
        className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-[40px] border border-primary/20 p-8 md:p-16"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-4">
            Let's Build Something Great
          </h2>
          <p className="text-lg text-gray-600">
            Ready to transform your vision into a scalable digital product?
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-6 justify-center items-stretch">
          {contacts.map((contact, index) => (
            <ContactCard key={index} {...contact} onCall={onCall} />
          ))}
        </div>
      </motion.div>
    </div>
  )
}

interface ContactCardProps {
  name: string
  phone: string
  whatsapp: string
  onCall: (url: string) => void
}

const ContactCard = ({ name, phone, whatsapp, onCall }: ContactCardProps) => {
  const handleWhatsApp = () => {
    const msg = 'Hello! I would like to inquire about your project services.'
    onCall(`https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`)
  }

  return (
    <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-lg flex-1 max-w-sm">
      <h3 className="text-xl font-bold text-gray-900 text-center mb-6">{name}</h3>
      
      <div className="space-y-3">
        <button
          onClick={() => onCall(`tel:${phone.replace(/\s/g, '')}`)}
          className="w-full bg-primary/10 border border-primary/30 rounded-xl px-4 py-3.5 flex items-center justify-center gap-3 hover:bg-primary/20 transition-colors"
        >
          <FaPhone className="text-primary" size={18} />
          <span className="font-bold text-sm text-primary">{phone}</span>
        </button>

        <button
          onClick={handleWhatsApp}
          className="w-full bg-green-50 border border-green-300 rounded-xl px-4 py-3.5 flex items-center justify-center gap-3 hover:bg-green-100 transition-colors"
        >
          <FaWhatsapp className="text-green-600" size={18} />
          <span className="font-bold text-sm text-green-600">WhatsApp</span>
        </button>
      </div>
    </div>
  )
}

export default ContactSection
