import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from './hooks/useInView'
import { ExternalLink, Github, Bot, Mic } from 'lucide-react'

const Projects = () => {
  const [ref, isInView] = useInView({ threshold: 0.2 })
  const [selectedProject, setSelectedProject] = useState(null)

  const projects = [
    {
      title: 'Digital Twin AI Agent',
      subtitle: 'Human Cognitive Modeling Framework',
      description: 'Ethical digital twin framework for cognitive modeling drawing on Noam Chomsky\'s innate language theories, with fine-tuned LLaMA deployment.',
      longDescription: 'Built an ethical digital twin framework that models human cognitive patterns using Noam Chomsky\'s theories of innate language. Fine-tuned LLaMA 3.2 1B and deployed to AWS, serving Q&A through Groq Cloud API. Processed 8,299 audio/video/transcript items with resilient scraping, date normalization, and content cleaning. Validated with BLEU/ROUGE metrics, embedding similarity, and LLM-as-judge evaluation.',
      technologies: ['Python', 'LLaMA 3.2', 'AWS', 'Groq API', 'Unsloth', 'LangChain', 'BLEU/ROUGE', 'Streamlit'],
      highlights: [
        'Fine-tuned LLaMA 3.2 1B for domain-specific cognitive modeling',
        'Processed 8,299 audio/video/transcript items with resilient scraping',
        'Deployed on AWS with Groq Cloud API integration',
        'Multi-metric validation (BLEU, ROUGE, embedding similarity, LLM-as-judge)'
      ],
      icon: Bot,
      gradient: 'from-blue-500 to-cyan-500',
      github: 'https://github.com/choppagunasundar',
      demo: '#'
    },
    {
      title: 'Vaani',
      subtitle: 'AI Video & Meeting Intelligence Assistant',
      description: 'End-to-end AI assistant for transcription, summarization, and RAG-powered Q&A over video/audio content with support for 23+ Indian languages.',
      longDescription: 'Comprehensive AI assistant that transcribes, summarizes, and enables RAG-powered Q&A over video and audio content, including direct YouTube URL support. Integrated Sarvam AI (saaras:v3) for speech-to-text across 23+ Indian languages with auto-chunking for long-form audio. Used Mistral AI for intelligent summarization and action item extraction. Implemented RAG pipeline with LangChain and ChromaDB for context-aware chat over meeting transcripts. Delivered both Streamlit web UI and CLI interface with configurable transcription modes (transcribe, translate, codemix).',
      technologies: ['Python', 'Sarvam AI', 'Mistral AI', 'LangChain', 'ChromaDB', 'Streamlit', 'FastAPI', 'RAG'],
      highlights: [
        'Speech-to-text for 23+ Indian languages using Sarvam AI',
        'RAG pipeline with LangChain and ChromaDB',
        'YouTube URL support with auto-transcription',
        'Action item extraction and intelligent summarization',
        'Both web UI (Streamlit) and CLI interface'
      ],
      icon: Mic,
      gradient: 'from-purple-500 to-pink-500',
      github: 'https://github.com/choppagunasundar',
      demo: '#'
    }
  ]

  return (
    <section id="projects" className="relative py-20 md:py-32 px-4 md:px-6 lg:px-12">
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
            Projects
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold mt-4">
            Featured Work
          </h2>
        </motion.div>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.2 }}
              className="glass-card p-6 md:p-8 rounded-3xl group cursor-pointer relative overflow-hidden"
              onClick={() => setSelectedProject(project)}
              whileHover={{ scale: 1.02 }}
            >
              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

              {/* Icon */}
              <div className="relative mb-6">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${project.gradient} p-0.5`}>
                  <div className="w-full h-full bg-luxury-black rounded-2xl flex items-center justify-center">
                    <project.icon className="w-8 h-8 text-white" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="relative">
                <h3 className="text-xl md:text-2xl font-bold mb-2 group-hover:text-luxury-blue transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-luxury-blue text-sm font-medium mb-4">
                  {project.subtitle}
                </p>
                <p className="text-gray-400 leading-relaxed mb-6 text-sm md:text-base">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-white/5 text-gray-400 text-xs rounded-full border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="px-3 py-1 text-gray-500 text-xs">
                      +{project.technologies.length - 4} more
                    </span>
                  )}
                </div>

                {/* Links */}
                <div className="flex gap-4">
                  <a
                    href={project.github}
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center space-x-2 text-sm text-gray-400 hover:text-white transition-colors duration-300"
                  >
                    <Github className="w-4 h-4" />
                    <span>Code</span>
                  </a>
                  <a
                    href={project.demo}
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center space-x-2 text-sm text-gray-400 hover:text-white transition-colors duration-300"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Demo</span>
                  </a>
                </div>
              </div>

              {/* Hover Indicator */}
              <div className="absolute bottom-4 right-4 text-gray-600 group-hover:text-luxury-blue transition-colors duration-300">
                <ExternalLink className="w-5 h-5" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/90 backdrop-blur-2xl"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="glass-card p-10 rounded-3xl max-w-3xl max-h-[90vh] overflow-y-auto relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors duration-300"
              >
                <span className="text-2xl">&times;</span>
              </button>

              {/* Icon */}
              <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${selectedProject.gradient} p-0.5 mb-6`}>
                <div className="w-full h-full bg-luxury-black rounded-2xl flex items-center justify-center">
                  <selectedProject.icon className="w-10 h-10 text-white" />
                </div>
              </div>

              <h3 className="text-3xl font-bold mb-2">{selectedProject.title}</h3>
              <p className="text-luxury-blue font-medium mb-6">{selectedProject.subtitle}</p>
              <p className="text-gray-400 leading-relaxed mb-8">
                {selectedProject.longDescription}
              </p>

              {/* Highlights */}
              <h4 className="text-xl font-semibold mb-4">Key Highlights</h4>
              <ul className="space-y-3 mb-8">
                {selectedProject.highlights.map((highlight, i) => (
                  <li key={i} className="flex items-start space-x-3 text-gray-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-luxury-blue mt-2 flex-shrink-0" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              {/* Technologies */}
              <h4 className="text-xl font-semibold mb-4">Technologies</h4>
              <div className="flex flex-wrap gap-2 mb-8">
                {selectedProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 bg-white/5 text-gray-300 text-sm rounded-full border border-white/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-4">
                <a
                  href={selectedProject.github}
                  className="flex items-center space-x-2 px-6 py-3 bg-white/5 hover:bg-white/10 rounded-full transition-colors duration-300"
                >
                  <Github className="w-5 h-5" />
                  <span>View Code</span>
                </a>
                <a
                  href={selectedProject.demo}
                  className="flex items-center space-x-2 px-6 py-3 bg-luxury-blue/20 hover:bg-luxury-blue/30 rounded-full transition-colors duration-300"
                >
                  <ExternalLink className="w-5 h-5" />
                  <span>Live Demo</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background Decoration */}
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-3xl pointer-events-none opacity-30" />
    </section>
  )
}

export default Projects
