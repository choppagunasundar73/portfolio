import React from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center">
      {/* Hero Content */}
      <div className="relative z-10 text-center px-6 py-32">
        <motion.h1
          className="text-4xl md:text-7xl lg:text-9xl font-bold mb-4 md:mb-6 tracking-tight px-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <span className="block mb-1 md:mb-2">Guna Sundar</span>
          <span className="block glow-text text-3xl md:text-6xl lg:text-8xl">AI & ML Engineer</span>
        </motion.h1>
        
        <motion.p
          className="text-base md:text-xl text-gray-300 max-w-2xl mx-auto mb-6 md:mb-8 px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          Building intelligent systems through
          <span className="text-luxury-blue font-medium"> Agentic RAG</span>,
          <span className="text-luxury-blue font-medium"> LLM Fine-tuning</span>, and
          <span className="text-luxury-blue font-medium"> AI Automation</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
        >
          <a
            href="#about"
            className="inline-flex items-center px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-luxury-blue/50 rounded-full text-sm font-medium transition-all duration-300 backdrop-blur-xl group"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            Explore My Work
            <ChevronDown className="ml-2 w-4 h-4 group-hover:translate-y-1 transition-transform" />
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-xs text-gray-400 mb-2 uppercase tracking-wider">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-gray-500 rounded-full flex items-start justify-center p-2"
        >
          <div className="w-1 h-2 bg-gray-500 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
