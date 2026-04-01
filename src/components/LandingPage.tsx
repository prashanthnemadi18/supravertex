import { useRef } from 'react'
import ModernNavBar from './ModernNavBar'
import ModernBackdrop from './ModernBackdrop'
import HeroSection from './HeroSection'
import ServicesSection from './ServicesSection'
import BenefitsSection from './BenefitsSection'
import ContactSection from './ContactSection'
import Footer from './Footer'

const LandingPage = () => {
  const servicesRef = useRef<HTMLDivElement>(null)
  const benefitsRef = useRef<HTMLDivElement>(null)
  const contactRef = useRef<HTMLDivElement>(null)

  const scrollTo = (ref: React.RefObject<HTMLDivElement>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const openUrl = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="relative min-h-screen bg-white">
      <ModernBackdrop />
      
      <ModernNavBar
        onServicesTap={() => scrollTo(servicesRef)}
        onBenefitsTap={() => scrollTo(benefitsRef)}
        onContactTap={() => scrollTo(contactRef)}
      />

      <main className="relative z-10">
        <div className="pt-32 md:pt-40" />
        <HeroSection />
        <div className="h-24 md:h-32" />
        <div ref={servicesRef}>
          <ServicesSection />
        </div>
        <div className="h-24 md:h-32" />
        <div ref={benefitsRef}>
          <BenefitsSection />
        </div>
        <div className="h-24 md:h-32" />
        <div ref={contactRef}>
          <ContactSection onCall={openUrl} />
        </div>
        <div className="h-24 md:h-32" />
        <Footer onSocialTap={openUrl} />
        <div className="h-16" />
      </main>
    </div>
  )
}

export default LandingPage
