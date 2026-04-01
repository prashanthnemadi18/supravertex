import { FaGithub, FaExternalLinkAlt, FaBrain, FaFileAlt, FaShoppingCart, FaBalanceScale, FaQuestionCircle, FaHospital } from 'react-icons/fa'

const projects = [
  {
    name: 'Smart Hire ATS',
    description: 'AI-powered Applicant Tracking System that automates resume screening, candidate ranking, and interview scheduling using advanced NLP and machine learning algorithms.',
    icon: FaBrain,
    tech: ['Python', 'NLP', 'Machine Learning', 'Flask', 'React'],
    github: 'https://github.com/prashanthnemadi18/Smart-Hire-ATS',
    demo: 'https://smart-hire-ats.vercel.app',
    category: 'AI & ML',
  },
  {
    name: 'LegalRisk AI Platform',
    description: 'Intelligent legal risk assessment platform that analyzes contracts and documents using AI to identify potential legal issues and compliance risks.',
    icon: FaBalanceScale,
    tech: ['Python', 'AI', 'NLP', 'TensorFlow', 'React'],
    github: 'https://github.com/prashanthnemadi18/LegalRisk-AI-Platform',
    demo: 'https://legalrisk-ai.vercel.app',
    category: 'AI & ML',
  },
  {
    name: 'AI Quiz Platform',
    description: 'Interactive quiz platform powered by AI that generates personalized questions, provides instant feedback, and adapts difficulty based on user performance.',
    icon: FaQuestionCircle,
    tech: ['React', 'TypeScript', 'AI', 'Node.js', 'MongoDB'],
    github: 'https://github.com/prashanthnemadi18/ai-quiz-platform',
    demo: 'https://ai-quiz-platform.vercel.app',
    category: 'Web Development',
  },
  {
    name: 'AI Resume Builder',
    description: 'Smart resume builder that uses AI to suggest improvements, optimize content for ATS systems, and generate professional resume templates.',
    icon: FaFileAlt,
    tech: ['React', 'AI', 'Python', 'NLP', 'PDF Generation'],
    github: 'https://github.com/prashanthnemadi18/Ai-resume-',
    demo: 'https://ai-resume-builder.vercel.app',
    category: 'AI & ML',
  },
  {
    name: 'ShopKart E-Commerce',
    description: 'Full-featured e-commerce platform with product management, shopping cart, payment integration, order tracking, and admin dashboard.',
    icon: FaShoppingCart,
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Redux'],
    github: 'https://github.com/sunilmanjunath28/ShopKart',
    demo: 'https://shopkart-ecommerce.vercel.app',
    category: 'Full Stack',
  },
  {
    name: 'Healthcare Management System',
    description: 'Blockchain and AI-powered healthcare platform for secure patient data management, appointment scheduling, and medical record tracking.',
    icon: FaHospital,
    tech: ['Blockchain', 'AI', 'React', 'Node.js', 'Smart Contracts'],
    github: 'https://github.com/sunilmanjunath28/Blockchain-and-AI-powered-Healthcare-Management-System',
    demo: 'https://healthcare-blockchain.vercel.app',
    category: 'Blockchain & AI',
  },
]

const Projects = () => {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Demo Projects
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our portfolio of successful projects that showcase our expertise and innovation
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} index={index} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center bg-blue-50 rounded-2xl p-12 border border-blue-100">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Have a Project in Mind?</h2>
          <p className="text-gray-600 mb-6">Let's discuss how we can bring your ideas to life</p>
          <a
            href="/contact"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Start Your Project
          </a>
        </div>
      </div>
    </div>
  )
}

interface ProjectCardProps {
  name: string
  description: string
  icon: React.ComponentType<{ size?: number }>
  tech: string[]
  github: string
  demo: string
  category: string
  index: number
}

const ProjectCard = ({ name, description, icon: Icon, tech, github, demo, category }: ProjectCardProps) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 hover:border-blue-600 hover:shadow-lg transition-all overflow-hidden">
      {/* Icon */}
      <div className="bg-gradient-to-br from-blue-50 to-blue-100 h-48 flex items-center justify-center">
        <div className="text-blue-600">
          <Icon size={64} />
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-semibold">
            {category}
          </span>
        </div>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">{name}</h3>
        <p className="text-sm text-gray-600 mb-4 line-clamp-3">{description}</p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-4">
          {tech.slice(0, 3).map((t) => (
            <span key={t} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded font-medium">
              {t}
            </span>
          ))}
          {tech.length > 3 && (
            <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded font-medium">
              +{tech.length - 3}
            </span>
          )}
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 bg-gray-900 text-white px-4 py-2.5 rounded-lg font-medium text-sm hover:bg-gray-800 transition-colors"
          >
            <FaGithub size={16} />
            GitHub
          </a>
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-lg font-medium text-sm hover:bg-blue-700 transition-colors"
          >
            <FaExternalLinkAlt size={14} />
            Demo
          </a>
        </div>
      </div>
    </div>
  )
}

export default Projects
