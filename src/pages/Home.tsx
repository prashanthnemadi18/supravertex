import { Link } from 'react-router-dom'
import { FaCheckCircle, FaArrowRight, FaCode, FaBrain, FaMobileAlt, FaRocket, FaDollarSign, FaClock, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'

const Home = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="pt-24 sm:pt-28 pb-12 sm:pb-16 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <div className="inline-block bg-blue-50 text-blue-700 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium mb-4 sm:mb-6">
              <FaCheckCircle className="inline mr-2" size={14} />
              Professional Tech Solutions
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-4 sm:mb-6 leading-tight">
              Build Your Next
              <span className="text-blue-600"> Digital Product</span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-slate-600 mb-6 sm:mb-8 leading-relaxed max-w-2xl">
              We help startups and businesses build scalable web applications, mobile apps, and AI-powered solutions with clean code and modern technology.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
              <Link 
                to="/contact" 
                className="bg-blue-600 text-white px-6 sm:px-7 py-3 sm:py-3.5 rounded-lg font-medium hover:bg-blue-700 transition-colors inline-flex items-center justify-center gap-2 text-center"
              >
                Get Started
                <FaArrowRight size={14} />
              </Link>
              <Link 
                to="/projects" 
                className="border-2 border-slate-300 text-slate-700 px-6 sm:px-7 py-3 sm:py-3.5 rounded-lg font-medium hover:border-blue-600 hover:text-blue-600 transition-colors text-center"
              >
                View Projects
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-2 sm:mb-3">Our Services</h2>
            <p className="text-base sm:text-lg text-slate-600">
              End-to-end technology solutions for modern businesses
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            <ServiceCard
              icon={FaCode}
              title="Web Development"
              description="Responsive, fast, and SEO-optimized websites built with modern frameworks."
            />
            <ServiceCard
              icon={FaBrain}
              title="AI & Machine Learning"
              description="Intelligent automation and custom ML models tailored to your needs."
            />
            <ServiceCard
              icon={FaMobileAlt}
              title="Mobile Applications"
              description="Native and cross-platform mobile apps for iOS and Android."
            />
          </div>

          <div className="mt-8 text-center">
            <Link to="/services" className="text-blue-600 font-medium hover:underline inline-flex items-center gap-2">
              View All Services
              <FaArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-2 sm:mb-3">Why Choose Us</h2>
            <p className="text-base sm:text-lg text-slate-600">
              We deliver quality solutions that drive results
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            <FeatureCard
              icon={FaRocket}
              title="Fast Delivery"
              description="Agile development with quick turnaround times and regular updates."
            />
            <FeatureCard
              icon={FaDollarSign}
              title="Affordable Pricing"
              description="Transparent pricing with flexible packages that fit your budget."
            />
            <FeatureCard
              icon={FaClock}
              title="24/7 Support"
              description="Dedicated support team available whenever you need assistance."
            />
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-2 sm:mb-3">Featured Projects</h2>
            <p className="text-base sm:text-lg text-slate-600">
              Recent work we're proud of
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            <ProjectCard
              title="Smart Hire ATS"
              description="AI-powered recruitment system with automated resume screening."
              tech={['Python', 'NLP', 'React']}
            />
            <ProjectCard
              title="LegalRisk AI"
              description="Legal risk assessment platform for contract analysis."
              tech={['Python', 'AI', 'React']}
            />
            <ProjectCard
              title="ShopKart"
              description="E-commerce platform with payment integration."
              tech={['React', 'Node.js', 'MongoDB']}
            />
          </div>

          <div className="mt-8 text-center">
            <Link to="/projects" className="text-blue-600 font-medium hover:underline inline-flex items-center gap-2">
              View All Projects
              <FaArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-6 sm:mb-8">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-3 sm:mb-4">
                About Supravertex
              </h2>
            </div>
            
            <div className="bg-white rounded-lg p-5 sm:p-6 md:p-8 lg:p-10 border border-slate-200">
              <p className="text-sm sm:text-base md:text-lg text-slate-600 mb-3 sm:mb-4 leading-relaxed">
                We're a student-led startup building scalable technology solutions. What started as college projects evolved into real solutions for real clients.
              </p>
              <p className="text-sm sm:text-base md:text-lg text-slate-600 mb-5 sm:mb-6 leading-relaxed">
                Our team brings fresh perspectives and up-to-date knowledge of modern frameworks to deliver quality web apps, mobile applications, and AI-powered systems.
              </p>
              <div className="text-center">
                <Link 
                  to="/about" 
                  className="inline-flex items-center gap-2 text-blue-600 font-medium hover:underline text-sm sm:text-base"
                >
                  Learn More About Us
                  <FaArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Us Section */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-3 sm:mb-4">
              Contact Us
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              Get in touch with us for your project needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
            {/* Phone */}
            <button
              onClick={() => window.open('tel:+918147070249')}
              className="bg-slate-50 rounded-lg p-6 sm:p-8 text-center border border-slate-200 hover:shadow-md hover:border-blue-600 transition-all cursor-pointer"
            >
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaPhone className="text-blue-600" size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Phone</h3>
              <p className="text-slate-700 font-medium mb-1 hover:text-blue-600">+91 81470 70249</p>
              <p className="text-slate-600 hover:text-blue-600">+91 91108 55363</p>
            </button>

            {/* Email */}
            <button
              onClick={() => window.open('mailto:supravertex18@gmail.com')}
              className="bg-slate-50 rounded-lg p-6 sm:p-8 text-center border border-slate-200 hover:shadow-md hover:border-blue-600 transition-all cursor-pointer"
            >
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaEnvelope className="text-blue-600" size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Email</h3>
              <p className="text-slate-700 font-medium hover:text-blue-600">supravertex18@gmail.com</p>
            </button>

            {/* Location */}
            <div className="bg-slate-50 rounded-lg p-6 sm:p-8 text-center border border-slate-200 hover:shadow-md transition-all">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaMapMarkerAlt className="text-blue-600" size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Location</h3>
              <p className="text-slate-700 font-medium">Bangalore, Karnataka</p>
              <p className="text-slate-600">India</p>
            </div>
          </div>

          <div className="text-center mt-8 sm:mt-10">
            <Link 
              to="/contact"
              className="inline-block bg-blue-600 text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Send Us a Message
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

const ServiceCard = ({ icon: Icon, title, description }: { icon: any; title: string; description: string }) => {
  const serviceImages: { [key: string]: string } = {
    'Web Development': 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&h=600&fit=crop&q=80',
    'AI & Machine Learning': 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop&q=80',
    'Mobile Applications': 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop&q=80'
  }

  return (
    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden hover:shadow-md transition-all">
      <div className="relative h-40 overflow-hidden bg-gradient-to-br from-blue-50 to-slate-100">
        <img 
          src={serviceImages[title]} 
          alt={title}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.style.display = 'none'
          }}
        />
        <div className="absolute bottom-3 left-3">
          <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
            <Icon size={24} className="text-white" />
          </div>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-slate-900 mb-2">{title}</h3>
        <p className="text-slate-600 leading-relaxed">{description}</p>
      </div>
    </div>
  )
}

const FeatureCard = ({ icon: Icon, title, description }: { icon: any; title: string; description: string }) => (
  <div className="text-center">
    <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
      <Icon size={24} className="text-blue-600" />
    </div>
    <h3 className="text-xl font-semibold text-slate-900 mb-2">{title}</h3>
    <p className="text-slate-600">{description}</p>
  </div>
)

const ProjectCard = ({ title, description, tech }: { title: string; description: string; tech: string[] }) => {
  const projectImages: { [key: string]: string } = {
    'Smart Hire ATS': 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop&q=80',
    'LegalRisk AI': 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=600&fit=crop&q=80',
    'ShopKart': 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop&q=80'
  }

  return (
    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden hover:shadow-md transition-all">
      <div className="relative h-40 overflow-hidden bg-gradient-to-br from-blue-50 to-slate-100">
        <img 
          src={projectImages[title]} 
          alt={title}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.style.display = 'none'
          }}
        />
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold text-slate-900 mb-2">{title}</h3>
        <p className="text-slate-600 mb-4 text-sm">{description}</p>
        <div className="flex flex-wrap gap-2">
          {tech.map((t) => (
            <span key={t} className="text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded font-medium">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Home
