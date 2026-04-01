import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaCode, FaBrain, FaRocket, FaEye, FaHeart, FaArrowLeft } from 'react-icons/fa'

const skills = [
  { name: 'Java', level: 90 },
  { name: 'Python', level: 95 },
  { name: 'React', level: 90 },
  { name: 'AI & ML', level: 85 },
  { name: 'Node.js', level: 88 },
  { name: 'TypeScript', level: 85 },
]

const About = () => {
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
            About Us
          </h1>
          <p className="text-base sm:text-lg text-slate-600">
            A student-led startup building scalable technology solutions
          </p>
        </div>

        {/* Story Section */}
        <div className="bg-slate-50 rounded-lg p-6 sm:p-8 md:p-10 mb-8 sm:mb-12 border border-slate-200">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 sm:mb-4">Our Story</h2>
          <div className="space-y-3 sm:space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            <p>
              We're a team of student developers who started building projects in college and turned it into a startup. What began as learning exercises became real solutions for real clients.
            </p>
            <p>
              Our goal is simple: make quality tech solutions accessible and affordable. We work with startups and businesses to build web apps, mobile applications, and AI-powered systems using modern technology.
            </p>
            <p>
              We bring fresh perspectives and up-to-date knowledge of the latest frameworks and tools to every project.
            </p>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div className="bg-white rounded-lg p-5 sm:p-6 md:p-7 border border-slate-200">
            <div className="w-11 h-11 sm:w-12 sm:h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-3 sm:mb-4">
              <FaRocket className="text-blue-600" size={20} />
            </div>
            <h2 className="text-lg sm:text-xl font-semibold text-slate-900 mb-2 sm:mb-3">Our Mission</h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Deliver affordable and innovative tech solutions that help businesses grow. We make modern technology accessible without compromising on quality.
            </p>
          </div>

          <div className="bg-white rounded-lg p-5 sm:p-6 md:p-7 border border-slate-200">
            <div className="w-11 h-11 sm:w-12 sm:h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-3 sm:mb-4">
              <FaEye className="text-blue-600" size={20} />
            </div>
            <h2 className="text-lg sm:text-xl font-semibold text-slate-900 mb-2 sm:mb-3">Our Vision</h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Become a recognized tech startup known for quality work and customer satisfaction. We want to create opportunities through technology.
            </p>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mb-8 sm:mb-12">
          <div className="mb-6 sm:mb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">Our Skills</h2>
            <p className="text-sm sm:text-base text-slate-600">Technologies we work with</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 max-w-4xl">
            {skills.map((skill) => (
              <SkillBar key={skill.name} {...skill} />
            ))}
          </div>
        </div>

        {/* Values */}
        <div>
          <div className="mb-6 sm:mb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">Our Values</h2>
            <p className="text-sm sm:text-base text-slate-600">What drives us</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            <ValueCard
              icon={FaCode}
              title="Quality Code"
              description="Clean, maintainable code following best practices"
            />
            <ValueCard
              icon={FaBrain}
              title="Innovation"
              description="Staying current with latest technologies and tools"
            />
            <ValueCard
              icon={FaHeart}
              title="Client Focus"
              description="Your success is our priority"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

interface SkillBarProps {
  name: string
  level: number
}

const SkillBar = ({ name, level }: SkillBarProps) => (
  <div>
    <div className="flex justify-between mb-2">
      <span className="font-medium text-slate-900">{name}</span>
      <span className="font-medium text-blue-600">{level}%</span>
    </div>
    <div className="h-2.5 bg-slate-200 rounded-full overflow-hidden">
      <div
        className="h-full bg-blue-600 rounded-full"
        style={{ width: `${level}%` }}
      />
    </div>
  </div>
)

interface ValueCardProps {
  icon: React.ComponentType<{ size?: number }>
  title: string
  description: string
}

const ValueCard = ({ icon: Icon, title, description }: ValueCardProps) => (
  <div className="bg-white rounded-lg p-6 border border-slate-200 text-center">
    <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
      <div className="text-blue-600">
        <Icon size={24} />
      </div>
    </div>
    <h3 className="text-lg font-semibold text-slate-900 mb-2">{title}</h3>
    <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
  </div>
)

export default About
