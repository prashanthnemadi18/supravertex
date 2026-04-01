import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

const projects = [
  {
    name: 'AgroGuard AI',
    description: 'AI-powered agricultural monitoring system that helps farmers detect crop diseases early and optimize yields using computer vision and machine learning.',
    image: '🌾',
    tech: ['Python', 'TensorFlow', 'React', 'Flask', 'OpenCV'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    category: 'AI & ML',
  },
  {
    name: 'Resume Screening System',
    description: 'Automated resume analysis platform using NLP to match candidates with job requirements, saving HR teams hours of manual screening.',
    image: '📄',
    tech: ['Python', 'NLP', 'Flask', 'Scikit-learn', 'React'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    category: 'AI & ML',
  },
  {
    name: 'Portfolio Website',
    description: 'Modern, responsive portfolio platform with dynamic content management, smooth animations, and optimized performance.',
    image: '💼',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    category: 'Web Development',
  },
  {
    name: 'E-Commerce Platform',
    description: 'Full-stack e-commerce solution with payment integration, inventory management, and real-time order tracking.',
    image: '🛒',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Redux'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    category: 'Full Stack',
  },
  {
    name: 'Task Management App',
    description: 'Collaborative task management application with real-time updates, team collaboration features, and productivity analytics.',
    image: '✅',
    tech: ['React Native', 'Firebase', 'TypeScript', 'Redux'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    category: 'Mobile App',
  },
  {
    name: 'Data Analytics Dashboard',
    description: 'Interactive dashboard for visualizing business metrics with real-time data processing and customizable reports.',
    image: '📊',
    tech: ['React', 'D3.js', 'Python', 'FastAPI', 'PostgreSQL'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    category: 'Data Science',
  },
]

const Projects = () => {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-sm font-extrabold tracking-[4px] text-primary mb-4">OUR WORK</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-gray-900 mb-6">
            Featured Projects
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our portfolio of successful projects that showcase our expertise and innovation
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} index={index} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="mt-20 text-center bg-gradient-to-br from-primary/5 to-secondary/5 rounded-3xl p-12 border border-primary/20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-black text-gray-900 mb-4">Have a Project in Mind?</h2>
          <p className="text-gray-600 mb-6">Let's discuss how we can bring your ideas to life</p>
          <a
            href="/contact"
            className="inline-block bg-primary text-white px-8 py-4 rounded-full font-bold hover:bg-primary-dark transition-all hover:scale-105"
          >
            Start Your Project
          </a>
        </motion.div>
      </div>
    </div>
  )
}

interface ProjectCardProps {
  name: string
  description: string
  image: string
  tech: string[]
  github: string
  demo: string
  category: string
  index: number
}

const ProjectCard = ({ name, description, image, tech, github, demo, category, index }: ProjectCardProps) => {
  return (
    <motion.div
      className="bg-white rounded-2xl border border-gray-200 shadow-md hover:shadow-2xl transition-all overflow-hidden group"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      {/* Image/Icon */}
      <div className="bg-gradient-to-br from-primary/10 to-secondary/10 h-48 flex items-center justify-center text-7xl group-hover:scale-110 transition-transform">
        {image}
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-bold">
            {category}
          </span>
        </div>

        <h3 className="text-xl font-black text-gray-900 mb-3">{name}</h3>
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
            className="flex-1 flex items-center justify-center gap-2 bg-gray-900 text-white px-4 py-2.5 rounded-lg font-semibold text-sm hover:bg-gray-800 transition-colors"
          >
            <FaGithub size={16} />
            GitHub
          </a>
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 bg-primary text-white px-4 py-2.5 rounded-lg font-semibold text-sm hover:bg-primary-dark transition-colors"
          >
            <FaExternalLinkAlt size={14} />
            Demo
          </a>
        </div>
      </div>
    </motion.div>
  )
}

export default Projects
