import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from './hooks/useInView'

const Skills = () => {
  const [ref, isInView] = useInView({ threshold: 0.2 })
  const canvasRef = useRef(null)

  const skillCategories = [
    {
      category: 'Languages',
      skills: ['Python', 'Java', 'C++', 'SQL', 'JavaScript']
    },
    {
      category: 'AI & ML',
      skills: ['LangChain', 'Unsloth', 'RAG', 'LLMs', 'Fine-tuning']
    },
    {
      category: 'Cloud & Databases',
      skills: ['AWS', 'DynamoDB', 'PostgreSQL', 'pgvector', 'ChromaDB']
    },
    {
      category: 'Frameworks & Tools',
      skills: ['FastAPI', 'React', 'Streamlit', 'Power Automate', 'Copilot Studio']
    }
  ]

  // Neural network animation
  useEffect(() => {
    if (!isInView || !canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const nodes = []
    const connections = []
    
    // Set canvas size
    const setCanvasSize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    setCanvasSize()
    window.addEventListener('resize', setCanvasSize)

    // Create nodes
    const nodeCount = 30
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1
      })
    }

    // Create connections
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const distance = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y)
        if (distance < 150) {
          connections.push({ from: i, to: j })
        }
      }
    }

    // Animation
    let animationId
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Update and draw nodes
      nodes.forEach(node => {
        node.x += node.vx
        node.y += node.vy

        if (node.x < 0 || node.x > canvas.width) node.vx *= -1
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1

        // Draw node
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(96, 165, 250, 0.6)'
        ctx.fill()
      })

      // Draw connections
      connections.forEach(conn => {
        const from = nodes[conn.from]
        const to = nodes[conn.to]
        const distance = Math.hypot(from.x - to.x, from.y - to.y)
        
        if (distance < 150) {
          ctx.beginPath()
          ctx.moveTo(from.x, from.y)
          ctx.lineTo(to.x, to.y)
          ctx.strokeStyle = `rgba(96, 165, 250, ${0.15 * (1 - distance / 150)})`
          ctx.lineWidth = 1
          ctx.stroke()
        }
      })

      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', setCanvasSize)
    }
  }, [isInView])

  return (
    <section id="skills" className="relative py-20 md:py-32 px-4 md:px-6 lg:px-12 overflow-hidden">
      {/* Neural Network Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-30"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-luxury-blue text-sm font-semibold uppercase tracking-wider"
          >
            Skills
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-bold mt-4">
            Technical Expertise
          </h2>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + categoryIndex * 0.1 }}
              className="glass-card p-6 rounded-2xl"
            >
              <h3 className="text-lg font-semibold mb-4 text-luxury-blue">
                {category.category}
              </h3>
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ 
                      duration: 0.5, 
                      delay: 0.5 + categoryIndex * 0.1 + skillIndex * 0.05 
                    }}
                    className="group"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 rounded-full bg-luxury-blue group-hover:scale-150 transition-transform duration-300" />
                      <span className="text-gray-300 group-hover:text-white transition-colors duration-300">
                        {skill}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Proficiency Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 grid md:grid-cols-3 gap-8"
        >
          {[
            { label: 'AI Projects Deployed', value: '5+' },
            { label: 'Production Systems', value: '3+' },
            { label: 'Languages Supported', value: '23+' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
              className="glass-card p-8 rounded-2xl text-center group hover:border-luxury-blue/30"
            >
              <div className="text-4xl md:text-5xl font-bold text-luxury-blue mb-2 glow-text">
                {stat.value}
              </div>
              <div className="text-gray-400 text-sm uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-luxury-blue/5 rounded-full blur-3xl pointer-events-none opacity-30" />
    </section>
  )
}

export default Skills
