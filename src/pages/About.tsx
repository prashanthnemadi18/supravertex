import { motion } from 'framer-motion'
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
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-sm font-extrabold tracking-[4px] text-primary mb-4">ABOUT US</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-gray-900 mb-6">
            Who We Are
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A student-led startup focused on building scalable tech solutions
          </p>
        </motion.div>

        {/* Story Section */}
        <motion.div
          className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-3xl p-8 md:p-12 mb-16 border border-primary/20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-black text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                We are a passionate team of student developers and tech enthusiasts who believe in the power of technology to transform businesses and lives. What started as a college project has evolved into a full-fledged startup dedicated to delivering innovative solutions.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Our journey began with a simple idea: make cutting-edge technology accessible and affordable for everyone. Today, we work with clients across various industries, helping them leverage the latest in web development, AI, and mobile technologies.
              </p>
              <p className="text-gray-700 leading-relaxed">
                We combine academic knowledge with real-world experience to create solutions that are not just functional, but exceptional.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <StatCard number="50+" label="Projects Completed" />
              <StatCard number="30+" label="Happy Clients" />
              <StatCard number="5+" label="Team Members" />
              <StatCard number="2+" label="Years Experience" />
            </div>
          </div>
        </motion.div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <motion.div
            className="bg-white rounded-2xl p-8 border border-gray-200 shadow-md"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
              <FaRocket className="text-primary" size={32} />
            </div>
            <h2 className="text-2xl font-black text-gray-900 mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              To deliver affordable and innovative technology solutions that empower businesses to achieve their goals. We strive to make advanced tech accessible to startups and enterprises alike, without compromising on quality.
            </p>
          </motion.div>

          <motion.div
            className="bg-white rounded-2xl p-8 border border-gray-200 shadow-md"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mb-6">
              <FaEye className="text-secondary" size={32} />
            </div>
            <h2 className="text-2xl font-black text-gray-900 mb-4">Our Vision</h2>
            <p className="text-gray-600 leading-relaxed">
              To become a leading tech startup recognized for innovation, quality, and customer satisfaction. We envision a future where technology bridges gaps and creates opportunities for everyone, everywhere.
            </p>
          </motion.div>
        </div>

        {/* Skills Section */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-gray-900 mb-4">Our Skills</h2>
            <p className="text-gray-600">Technologies we excel at</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {skills.map((skill, index) => (
              <SkillBar key={index} {...skill} index={index} />
            ))}
          </div>
        </motion.div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-gray-900 mb-4">Our Values</h2>
            <p className="text-gray-600">What drives us every day</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <ValueCard
              icon={FaCode}
              title="Quality Code"
              description="We write clean, maintainable code following industry best practices"
              color="#6366F1"
            />
            <ValueCard
              icon={FaBrain}
              title="Innovation"
              description="We stay ahead with the latest technologies and creative solutions"
              color="#06B6D4"
            />
            <ValueCard
              icon={FaHeart}
              title="Client Focus"
              description="Your success is our success. We're committed to exceeding expectations"
              color="#8B5CF6"
            />
          </div>
        </motion.div>
      </div>
    </div>
  )
}

const StatCard = ({ number, label }: { number: string; label: string }) => (
  <div className="bg-white rounded-xl p-6 text-center border border-gray-200">
    <div className="text-3xl font-black text-primary mb-2">{number}</div>
    <div className="text-sm text-gray-600 font-semibold">{label}</div>
  </div>
)

interface SkillBarProps {
  name: string
  level: number
  index: number
}

const SkillBar = ({ name, level, index }: SkillBarProps) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
  >
    <div className="flex justify-between mb-2">
      <span className="font-bold text-gray-900">{name}</span>
      <span className="font-bold text-primary">{level}%</span>
    </div>
    <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
      <motion.div
        className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 + 0.2, duration: 1 }}
      />
    </div>
  </motion.div>
)

interface ValueCardProps {
  icon: React.ComponentType<{ size?: number }>
  title: string
  description: string
  color: string
}

const ValueCard = ({ icon: Icon, title, description, color }: ValueCardProps) => (
  <motion.div
    className="bg-white rounded-2xl p-8 border border-gray-200 shadow-md text-center"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
  >
    <div
      className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
      style={{ backgroundColor: `${color}15`, color }}
    >
      <Icon size={32} />
    </div>
    <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
    <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
  </motion.div>
)

export default About
