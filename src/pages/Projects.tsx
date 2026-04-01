import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaArrowRight, FaArrowLeft } from 'react-icons/fa'

const projects = [
  {
    name: 'Smart Hire ATS',
    description: 'AI-powered Applicant Tracking System that revolutionizes recruitment',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop&q=80',
    features: [
      'Automated resume screening using advanced NLP algorithms',
      'Intelligent candidate ranking based on job requirements',
      'Interview scheduling with calendar integration',
      'Real-time analytics dashboard for hiring metrics'
    ],
    tech: ['Python', 'NLP', 'Machine Learning', 'Flask', 'React'],
    category: 'Full stack',
  },
  {
    name: 'LegalRisk AI Platform',
    description: 'Intelligent legal risk assessment and compliance management system',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=600&fit=crop&q=80',
    features: [
      'AI-powered contract analysis and risk identification',
      'Automated compliance checking against regulations',
      'Legal document summarization and key clause extraction',
      'Risk scoring and mitigation recommendations'
    ],
    tech: ['Python', 'AI', 'NLP', 'TensorFlow', 'React'],
    category: 'AI & ML',
  },
  {
    name: 'AI Quiz Platform',
    description: 'Interactive learning platform with AI-generated personalized quizzes',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=600&fit=crop&q=80',
    features: [
      'Dynamic question generation based on topics and difficulty',
      'Adaptive learning that adjusts to user performance',
      'Instant feedback with detailed explanations',
      'Progress tracking and performance analytics'
    ],
    tech: ['React', 'TypeScript', 'AI', 'Node.js', 'MongoDB'],
    category: 'Web Development',
  },
  {
    name: 'AI Resume Builder',
    description: 'Smart resume creation tool with AI-powered optimization',
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&h=600&fit=crop&q=80',
    features: [
      'AI suggestions for content improvement and formatting',
      'ATS optimization to pass applicant tracking systems',
      'Multiple professional templates with customization',
      'Export to PDF with perfect formatting'
    ],
    tech: ['React', 'AI', 'Python', 'NLP', 'PDF Generation'],
    category: 'AI & ML',
  },
  {
    name: 'ShopKart E-Commerce',
    description: 'Full-featured online shopping platform with modern features',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop&q=80',
    features: [
      'Product catalog with advanced search and filtering',
      'Secure payment integration with Stripe',
      'Real-time inventory management and order tracking',
      'Admin dashboard for sales analytics and management'
    ],
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Redux'],
    category: 'Full Stack',
  },
  {
    name: 'Healthcare Management System',
    description: 'Blockchain and AI-powered healthcare data management platform',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop&q=80',
    features: [
      'Secure patient data storage using blockchain technology',
      'AI-powered diagnosis assistance and health predictions',
      'Appointment scheduling and telemedicine integration',
      'Electronic health records with access control'
    ],
    tech: ['Blockchain', 'AI', 'React', 'Node.js', 'Smart Contracts'],
    category: 'Blockchain & AI',
  },
]

const Projects = () => {
  const navigate = useNavigate()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="pt-24 sm:pt-28 pb-12 sm:pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-4 sm:mb-6 inline-flex items-center gap-2 text-slate-600 hover:text-blue-600 transition-colors text-sm sm:text-base"
        >
          <FaArrowLeft size={16} />
          <span className="font-medium">Back</span>
        </button>

        {/* Header */}
        <div className="mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-2 sm:mb-3">
            Our Projects
          </h1>
          <p className="text-base sm:text-lg text-slate-600">
            Recent work showcasing our expertise across different technologies
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} index={index} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 sm:mt-16 text-center bg-blue-600 rounded-lg p-8 sm:p-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 sm:mb-3">Have a Project in Mind?</h2>
          <p className="text-sm sm:text-base text-blue-100 mb-5 sm:mb-6">Let's discuss how we can help bring your ideas to life</p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-blue-600 px-6 sm:px-7 py-2.5 sm:py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors text-sm sm:text-base"
          >
            Get in Touch
            <FaArrowRight size={14} />
          </a>
        </div>
      </div>
    </div>
  )
}

interface ProjectCardProps {
  name: string
  description: string
  image: string
  features: string[]
  tech: string[]
  category: string
  index: number
}

const ProjectCard = ({ name, description, image, features, tech, category }: ProjectCardProps) => {
  return (
    <div className="bg-white rounded-lg border border-slate-200 hover:border-blue-600 hover:shadow-md transition-all overflow-hidden">
      {/* Project Image */}
      <div className="relative h-48 bg-gradient-to-br from-blue-50 to-slate-100 overflow-hidden">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.style.display = 'none'
          }}
        />
      </div>

      {/* Content */}
      <div className="p-5">
        <span className="text-xs bg-blue-100 text-blue-700 px-2.5 py-1 rounded font-medium">
          {category}
        </span>

        <h3 className="text-lg font-semibold text-slate-900 mb-2 mt-3">{name}</h3>
        <p className="text-sm text-slate-600 mb-4">{description}</p>

        {/* Features */}
        <div className="mb-4">
          <h4 className="text-sm font-medium text-slate-900 mb-2">Key Features:</h4>
          <ul className="space-y-1.5">
            {features.map((feature, idx) => (
              <li key={idx} className="text-xs text-slate-600 flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack */}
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

export default Projects
