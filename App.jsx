import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { 
  User, 
  Palette, 
  Code, 
  Briefcase, 
  Github, 
  ExternalLink, 
  Mail,
  Menu,
  X,
  ChevronDown
} from 'lucide-react'
import './App.css'

// Mock project data
const projects = [
  {
    id: 'neural-ai',
    title: 'Neural AI Dashboard',
    description: 'Advanced AI-powered analytics dashboard with real-time data visualization and machine learning insights.',
    technologies: ['React', 'Python', 'TensorFlow', 'D3.js'],
    category: 'AI/ML',
    image: '/src/assets/neural-ai-dashboard.png',
    position: { x: 0, y: 0, z: 0 },
    connections: ['blockchain-wallet', 'smart-home']
  },
  {
    id: 'blockchain-wallet',
    title: 'Blockchain Wallet',
    description: 'Secure cryptocurrency wallet with multi-chain support and DeFi integration.',
    technologies: ['React Native', 'Solidity', 'Web3.js', 'Node.js'],
    category: 'Blockchain',
    image: '/src/assets/blockchain-wallet.png',
    position: { x: 200, y: -100, z: 50 },
    connections: ['neural-ai', 'ecommerce-platform']
  },
  {
    id: 'smart-home',
    title: 'Smart Home IoT',
    description: 'Comprehensive IoT platform for smart home automation and energy management.',
    technologies: ['Vue.js', 'Arduino', 'MQTT', 'Firebase'],
    category: 'IoT',
    image: '/src/assets/smart-home-iot.png',
    position: { x: -150, y: 120, z: -30 },
    connections: ['neural-ai']
  },
  {
    id: 'ecommerce-platform',
    title: 'E-commerce Platform',
    description: 'Scalable e-commerce solution with AI-powered recommendations and real-time inventory.',
    technologies: ['Next.js', 'PostgreSQL', 'Redis', 'Stripe'],
    category: 'Web',
    image: '/src/assets/project_detail_mockup.png',
    position: { x: 100, y: 200, z: 80 },
    connections: ['blockchain-wallet']
  }
]

const userTypes = [
  { id: 'recruiter', label: 'Recruiter', icon: User, description: 'Looking for talent' },
  { id: 'designer', label: 'Designer', icon: Palette, description: 'Seeking collaboration' },
  { id: 'developer', label: 'Developer', icon: Code, description: 'Technical exploration' },
  { id: 'client', label: 'Client', icon: Briefcase, description: 'Project inquiry' }
]

function App() {
  const [selectedUserType, setSelectedUserType] = useState(null)
  const [showANE, setShowANE] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    // Show ANE after a brief delay
    const timer = setTimeout(() => setShowANE(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  const getPersonalizedContent = (userType) => {
    const content = {
      recruiter: {
        headline: "Full-Stack Developer & Innovation Architect",
        description: "5+ years building scalable applications with modern technologies. Proven track record of delivering high-impact solutions that drive business growth.",
        cta: "View Resume"
      },
      designer: {
        headline: "Creative Technologist & UI/UX Enthusiast", 
        description: "Bridging the gap between design and development. Passionate about creating beautiful, intuitive interfaces that users love.",
        cta: "See Design Work"
      },
      developer: {
        headline: "Senior Full-Stack Engineer & Open Source Contributor",
        description: "Deep expertise in React, Node.js, Python, and cloud architecture. Always exploring cutting-edge technologies and best practices.",
        cta: "Explore Code"
      },
      client: {
        headline: "Digital Solutions Partner & Project Leader",
        description: "Transforming business ideas into powerful digital experiences. From concept to deployment, I deliver results that exceed expectations.",
        cta: "Start Project"
      }
    }
    return content[userType] || content.recruiter
  }

  const currentContent = getPersonalizedContent(selectedUserType)

  return (
    <div className="min-h-screen cosmic-background text-white">
      {/* Neural Network Background */}
      <div className="neural-network"></div>
      
      {/* Navigation */}
      <nav className="relative z-50 p-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold text-gradient"
          >
            RAJ SHAH
          </motion.div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {['Home', 'About', 'Projects', 'Contact'].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="hover:text-primary transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item}
              </motion.a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mt-4 glassmorphism p-4"
            >
              {['Home', 'About', 'Projects', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block py-2 hover:text-primary transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-8xl font-bold mb-6"
          >
            RAJ SHAH
          </motion.h1>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-2xl md:text-4xl text-gradient mb-8"
          >
            {currentContent.headline}
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-300 mb-12 max-w-2xl mx-auto"
          >
            {currentContent.description}
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button size="lg" className="glow-effect hover-scale">
              {currentContent.cta}
            </Button>
            <Button variant="outline" size="lg" className="hover-scale">
              View Projects
            </Button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <ChevronDown className="w-8 h-8 animate-bounce text-primary" />
        </motion.div>
      </section>

      {/* Adaptive Narrative Engine Modal */}
      <AnimatePresence>
        {showANE && !selectedUserType && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="glassmorphism p-8 max-w-2xl w-full"
            >
              <h3 className="text-3xl font-bold text-center mb-2 text-gradient">
                Adaptive Narrative Engine
              </h3>
              <p className="text-center text-gray-300 mb-8">
                Let me personalize your experience. What brings you here today?
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {userTypes.map((type) => {
                  const Icon = type.icon
                  return (
                    <motion.button
                      key={type.id}
                      onClick={() => {
                        setSelectedUserType(type.id)
                        setShowANE(false)
                      }}
                      className="glassmorphism p-6 text-left hover:bg-white/10 transition-all glow-effect"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Icon className="w-8 h-8 text-primary mb-3" />
                      <h4 className="text-xl font-semibold mb-2">{type.label}</h4>
                      <p className="text-gray-400">{type.description}</p>
                    </motion.button>
                  )
                })}
              </div>
              
              <div className="text-center mt-6">
                <Button
                  variant="ghost"
                  onClick={() => {
                    setSelectedUserType('general')
                    setShowANE(false)
                  }}
                >
                  Skip personalization
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Projects Section */}
      <section id="projects" className="relative z-10 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold text-center mb-16 text-gradient"
          >
            Featured Projects
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="glassmorphism hover-scale glow-effect cursor-pointer h-full">
                  <CardContent className="p-6">
                    <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg mb-4 overflow-hidden">
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <p className="text-gray-300 mb-4 text-sm">{project.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1">
                        <Github className="w-4 h-4 mr-2" />
                        Code
                      </Button>
                      <Button size="sm" className="flex-1">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Live Demo
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative z-10 py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold mb-8 text-gradient"
          >
            Let's Build Something Amazing
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-300 mb-12"
          >
            Ready to turn your ideas into reality? Let's connect and create something extraordinary together.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Button size="lg" className="glow-effect hover-scale">
              <Mail className="w-5 h-5 mr-2" />
              Get In Touch
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-8 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p>&copy; 2024 RAJ SHAH. Crafted with innovation and passion.</p>
        </div>
      </footer>
    </div>
  )
}

export default App

