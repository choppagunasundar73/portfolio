import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from './hooks/useInView'
import { GraduationCap, Users, Camera } from 'lucide-react'

const Education = () => {
  const [ref, isInView] = useInView({ threshold: 0.2 })

  const education = {
    degree: 'BTech, Computer Science and Engineering',
    university: 'Puducherry Technological University',
    period: '2021 - 2025',
    cgpa: '9.27/10.0',
    icon: GraduationCap
  }

  const leadership = [
    {
      role: 'Gender Champion',
      organization: 'GCC Club, PTU',
      period: '2023',
      description: 'Led workshops promoting gender equality and coordinated outreach initiatives on campus',
      icon: Users
    },
    {
      role: 'Committee Member',
      organization: 'Literary & Photography Clubs, PTU',
      period: '2022-23',
      description: 'Organized literary events and photography exhibitions; managed logistics and budget planning',
      icon: Camera
    }
  ]

  return (
    <section id="education" className="relative py-20 md:py-32 px-4 md:px-6 lg:px-12">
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
            Education & Leadership
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-bold mt-4">
            Academic Background
          </h2>
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="glass-card p-8 rounded-2xl mb-12 group"
        >
          <div className="flex items-start gap-6">
            <div className="hidden md:flex w-16 h-16 rounded-xl bg-luxury-blue/10 items-center justify-center flex-shrink-0 group-hover:bg-luxury-blue/20 transition-all duration-300">
              <education.icon className="w-8 h-8 text-luxury-blue" />
            </div>

            <div className="flex-1">
              <h3 className="text-2xl md:text-3xl font-semibold mb-2 group-hover:text-luxury-blue transition-colors duration-300">
                {education.degree}
              </h3>
              <p className="text-luxury-blue font-medium text-lg mb-2">{education.university}</p>
              <div className="flex items-center gap-4 text-gray-400">
                <span>{education.period}</span>
                <span>•</span>
                <span className="text-luxury-blue font-medium">CGPA: {education.cgpa}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Leadership */}
        <div className="space-y-6 mb-12">
          <h3 className="text-2xl font-bold mb-6 text-center">Leadership & Responsibilities</h3>
          {leadership.map((position, index) => (
            <motion.div
              key={position.role}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
              className="glass-card p-8 rounded-2xl group"
            >
              <div className="flex items-start gap-6">
                <div className="hidden md:flex w-14 h-14 rounded-xl bg-luxury-blue/10 items-center justify-center flex-shrink-0 group-hover:bg-luxury-blue/20 transition-all duration-300">
                  <position.icon className="w-7 h-7 text-luxury-blue" />
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <h4 className="text-xl font-semibold group-hover:text-luxury-blue transition-colors duration-300">
                      {position.role}
                    </h4>
                    <span className="text-gray-500">•</span>
                    <span className="text-gray-400 text-sm">{position.period}</span>
                  </div>
                  <p className="text-luxury-blue font-medium mb-2">{position.organization}</p>
                  <p className="text-gray-400 leading-relaxed">{position.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Research Paper */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="glass-card p-8 rounded-2xl"
        >
          <h3 className="text-2xl font-bold mb-6">Research Publication</h3>
          <div className="space-y-3">
            <h4 className="text-xl font-semibold text-luxury-blue">
              Digital Twins: Transforming Urban Planning, Fashion, Human Simulation, and Maritime Logistics
            </h4>
            <p className="text-gray-400 text-sm">
              DOI: <a href="https://doi.org/10.5281/zenodo.15279373" target="_blank" rel="noopener noreferrer" className="text-luxury-blue hover:text-white transition-colors">
                10.5281/zenodo.15279373
              </a>
            </p>
            <p className="text-gray-400 leading-relaxed">
              Research paper exploring the transformative applications of digital twin technology across multiple domains 
              including urban planning, fashion industry, human simulation, and maritime logistics.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-luxury-blue/5 rounded-full blur-3xl pointer-events-none opacity-30" />
    </section>
  )
}

export default Education
