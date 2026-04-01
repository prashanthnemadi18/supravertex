import { FaCode, FaBrain, FaRocket, FaEye, FaHeart } from 'react-icons/fa'

const skills = [
  { name: 'Java', level: 90 },
  { name: 'Python', level: 95 },
  { name: 'React', level: 90 },
  { name: 'AI & ML', level: 85 },
  { name: 'Node.js', level: 88 },
  { name: 'TypeScript', level: 85 },
]

const About = () => {
  return (
    <div className="pt-28 pb-16">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-3">
            About Us
          </h1>
          <p className="text-lg text-slate-600">
            A student-led startup building scalable technology solutions
          </p>
        </div>

        {/* Story Section */}
        <div className="bg-slate-50 rounded-lg p-8 md:p-10 mb-12 border border-slate-200">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Story</h2>
          <div className="space-y-4 text-slate-700 leading-relaxed">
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
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="bg-white rounded-lg p-7 border border-slate-200">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <FaRocket className="text-blue-600" size={24} />
            </div>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">Our Mission</h2>
            <p className="text-slate-600 leading-relaxed">
              Deliver affordable and innovative tech solutions that help businesses grow. We make modern technology accessible without compromising on quality.
            </p>
          </div>

          <div className="bg-white rounded-lg p-7 border border-slate-200">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <FaEye className="text-blue-600" size={24} />
            </div>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">Our Vision</h2>
            <p className="text-slate-600 leading-relaxed">
              Become a recognized tech startup known for quality work and customer satisfaction. We want to create opportunities through technology.
            </p>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mb-12">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Our Skills</h2>
            <p className="text-slate-600">Technologies we work with</p>
          </div>

          <div className="grid md:grid-cols-2 gap-5 max-w-4xl">
            {skills.map((skill) => (
              <SkillBar key={skill.name} {...skill} />
            ))}
          </div>
        </div>

        {/* Values */}
        <div>
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Our Values</h2>
            <p className="text-slate-600">What drives us</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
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
