import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from './hooks/useInView'
import { Briefcase, Lightbulb } from 'lucide-react'

const Experience = () => {
  const [ref, isInView] = useInView({ threshold: 0.2 })

  const experiences = [
    {
      role: 'AI Automation Engineer',
      company: 'TCS',
      period: 'Present',
      type: 'Full-time',
      achievements: [
        'Architected and deployed agentic automation workflows using Microsoft Power Automate and Copilot Studio',
        'Built intelligent automation solutions that reduced manual processing time by 60% across enterprise operations',
        'Developed custom AI agents with advanced reasoning capabilities for business process optimization',
        'Integrated LLM-powered automation with enterprise systems for seamless intelligent workflows',
        'Implemented RAG-based knowledge retrieval systems for automated decision support',
        'Led cross-functional initiatives to deploy AI automation at scale across multiple business units'
      ],
      icon: Briefcase,
      color: 'blue'
    },
    {
      role: 'AI & ML Engineer',
      company: 'Intelliod',
      period: 'Jul 2025 - December 2025',
      type: 'Full-time',
      achievements: [
        'Built agentic RAG workflows for private GPT luxury concierge application with reliable tool use and grounded responses',
        'Deployed services on Amazon EC2 behind Elastic Load Balancers with Amplify frontends for high availability',
        'Implemented DynamoDB for scalable chat history storage enabling context-aware conversations across user sessions',
        'Integrated PostgreSQL pgvector for vector retrieval and evaluated relevance using custom queries',
        'Tuned prompts, retrieval parameters, and routing through iterative testing to improve user experience',
        'Collaborated with QA and DevOps teams with constant feedback throughout SDLC'
      ],
      icon: Briefcase,
      color: 'blue'
    },
    {
      role: 'Research Intern – AI & ML',
      company: 'Intelliod',
      period: 'Feb 2025 - Jul 2025',
      type: 'Internship',
      achievements: [
        'Conducted experiments fine-tuning LLMs for domain-specific tasks and performance optimization',
        'Scraped, cleaned, and prepared large-scale datasets to support LLM training and evaluation',
        'Streamlined fine-tuning workflows with Unsloth and deployed models to AWS with Streamlit frontends',
        'Collaborated across end-to-end ML lifecycle from data ingestion to monitoring',
        'Optimized model performance through systematic experimentation and hyperparameter tuning',
        'Developed automated data processing pipelines for efficient dataset preparation'
      ],
      icon: Lightbulb,
      color: 'purple'
    }
  ]

  return (
    <section id="experience" className="relative py-20 md:py-32 px-4 md:px-6 lg:px-12">
      <div className="max-w-6xl mx-auto">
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
            Experience
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold mt-4">
            Professional Journey
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-luxury-blue/50 via-luxury-blue/20 to-transparent" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 + index * 0.2 }}
              className={`relative mb-12 md:mb-16 lg:mb-24 ${
                index % 2 === 0 ? 'md:pr-12' : 'md:pl-12 md:ml-auto'
              } md:w-1/2`}
            >
              {/* Timeline Dot */}
              <div className="hidden md:flex absolute top-8 left-1/2 transform -translate-x-1/2 md:translate-x-0 w-4 h-4 rounded-full bg-luxury-blue shadow-lg shadow-luxury-blue/50 z-10" 
                   style={{ [index % 2 === 0 ? 'right' : 'left']: '-8px' }} />

              {/* Experience Card */}
              <div className="glass-card p-6 md:p-8 rounded-2xl relative group">
                {/* Icon */}
                <div className={`absolute -top-6 ${index % 2 === 0 ? 'left-8' : 'md:right-8 left-8'} w-12 h-12 rounded-xl bg-luxury-${exp.color === 'blue' ? 'blue' : 'glow'}/10 flex items-center justify-center border border-luxury-blue/20`}>
                  <exp.icon className="w-6 h-6 text-luxury-blue" />
                </div>

                {/* Header */}
                <div className="mt-6 md:mt-8 mb-4 md:mb-6">
                  <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-2">
                    <h3 className="text-xl md:text-2xl font-bold">{exp.role}</h3>
                    <span className="px-3 py-1 bg-luxury-blue/10 text-luxury-blue text-xs font-semibold rounded-full">
                      {exp.type}
                    </span>
                  </div>
                  <p className="text-luxury-blue font-medium mb-1">{exp.company}</p>
                  <p className="text-gray-500 text-sm">{exp.period}</p>
                </div>

                {/* Achievements */}
                <ul className="space-y-3">
                  {exp.achievements.map((achievement, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.5, delay: 0.5 + index * 0.2 + i * 0.1 }}
                      className="flex items-start space-x-3 text-gray-400 text-sm leading-relaxed group/item"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-luxury-blue mt-2 flex-shrink-0 group-hover/item:scale-150 transition-transform duration-300" />
                      <span className="group-hover/item:text-gray-300 transition-colors duration-300">
                        {achievement}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-luxury-blue/5 rounded-full blur-3xl pointer-events-none opacity-30" />
    </section>
  )
}

export default Experience
