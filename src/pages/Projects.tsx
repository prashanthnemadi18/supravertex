import { FaGithub, FaExternalLinkAlt, FaBrain, FaFileAlt, FaBriefcase, FaShoppingCart, FaTasks, FaChartBar } from 'react-icons/fa'

const projects = [
  {
    name: 'AgroGuard AI',
    description: 'AI-powered agricultural monitoring system that helps farmers detect crop diseases early and optimize yields using computer vision and machine learning.',
    icon: FaBrain,
    tech: ['Python', 'TensorFlow', 'React', 'Flask', 'OpenCV'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    category: 'AI & ML',
  },
  {
    name: 'Resume Screening System',
    description: 'Automated resume analysis platform using NLP to match candidates with job requirements, saving HR teams hours of manual screening.',
    icon: FaFileAlt,
    tech: ['Python', 'NLP', 'Flask', 'Scikit-learn', 'React'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    category: 'AI & ML',
  },
  {
    name: 'Portfolio Website',
    description: 'Modern, responsive portfolio platform with dynamic content management, smooth animations, and optimized performance.',
    icon: FaBriefcase,
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    category: 'Web Development',
  },
  {
    name: 'E-Commerce Platform',
    description: 'Full-stack e-commerce solution with payment integration, inventory management, and real-time order tracking.',
    icon: FaShoppingCart,
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Redux'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    category: 'Full Stack',
  },
  {
    name: 'Task Management App',
    description: 'Collaborative task management application with real-time updates, team collaboration features, and productivity analytics.',
    icon: FaTasks,
    tech: ['React Native', 'Firebase', 'TypeScript', 'Redux'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    category: 'Mobile App',
  },
  {
    name: 'Data Analytics Dashboard',
    description: 'Interactive dashboard for visualizing business metrics with real-time data processing and customizable reports.',
    icon: FaChartBar,
    tech: ['React', 'D3.js', 'Python', 'FastAPI', 'PostgreSQL'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    category: 'Data Science',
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
