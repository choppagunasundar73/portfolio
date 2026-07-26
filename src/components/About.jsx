import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from './hooks/useInView'
import { Brain, Zap, Network } from 'lucide-react'

const About = () => {
  const [ref, isInView] = useInView({ threshold: 0.2 })

  const features = [
    {
      icon: Brain,
      title: 'AI Innovation',
      description: 'Pioneering advanced AI solutions with cutting-edge machine learning techniques'
    },
    {
      icon: Zap,
      title: 'Agentic Systems',
      description: 'Building autonomous AI agents that reason, learn, and adapt in real-time'
    },
    {
      icon: Network,
      title: 'RAG Architecture',
      description: 'Designing sophisticated retrieval-augmented generation pipelines for intelligent applications'
    }
  ]

  return (
    <section id="about" className="relative py-20 md:py-32 px-4 md:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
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
            About
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold mt-4 mb-4 md:mb-6">
            Engineering Intelligence
          </h2>
          <p className="text-gray-400 text-base md:text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed px-2">
            I'm an AI & ML Engineer specializing in building production-ready intelligent systems. 
            Currently focused on <span className="text-white font-medium">AI Automation</span>, 
            <span className="text-white font-medium"> Agentic Workflows</span>, and 
            <span className="text-white font-medium"> Enterprise AI Solutions</span>. 
            From fine-tuning LLMs to deploying scalable RAG pipelines on AWS, I craft solutions 
            that transform how organizations leverage artificial intelligence.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8 mb-16 md:mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
              className="glass-card p-6 md:p-8 rounded-2xl group"
            >
              <div className="w-14 h-14 rounded-xl bg-luxury-blue/10 flex items-center justify-center mb-6 group-hover:bg-luxury-blue/20 transition-all duration-300">
                <feature.icon className="w-7 h-7 text-luxury-blue" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm md:text-base">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Expertise Areas */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="glass-card p-6 md:p-10 lg:p-12 rounded-3xl"
        >
          <h3 className="text-xl md:text-2xl lg:text-3xl font-bold mb-6 md:mb-8 text-center">Core Expertise</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              'AI & Machine Learning Engineering',
              'Agentic RAG & LLM Applications',
              'Microsoft Power Automate & Copilot Studio',
              'AWS Cloud Deployment (EC2, DynamoDB, Amplify)',
              'LLM Fine-tuning with Unsloth',
              'Vector Databases (pgvector, ChromaDB)',
              'FastAPI, React, Streamlit Development',
              'Enterprise AI Automation'
            ].map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                className="flex items-center space-x-3 group"
              >
                <div className="w-2 h-2 rounded-full bg-luxury-blue group-hover:scale-150 transition-transform duration-300" />
                <span className="text-gray-300 group-hover:text-white transition-colors duration-300 text-sm md:text-base">{skill}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-luxury-blue/5 rounded-full blur-3xl pointer-events-none opacity-30" />
    </section>
  )
}

export default About
