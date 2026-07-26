import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from './hooks/useInView'
import { Award, CheckCircle } from 'lucide-react'

const Certifications = () => {
  const [ref, isInView] = useInView({ threshold: 0.2 })

  const certifications = [
    {
      title: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      date: '2024',
      icon: Award
    },
    {
      title: 'Microsoft Certified: Azure AI Fundamentals',
      issuer: 'Microsoft',
      date: '2024',
      icon: Award
    },
    {
      title: 'Claude Certified Architect – Foundations',
      issuer: 'Anthropic',
      date: '2026',
      icon: Award
    }
  ]

  return (
    <section id="certifications" className="relative py-20 md:py-32 px-4 md:px-6 lg:px-12">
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
            Certifications
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-bold mt-4">
            Professional Credentials
          </h2>
        </motion.div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="glass-card p-8 rounded-2xl group relative overflow-hidden"
            >
              {/* Icon */}
              <div className="absolute top-6 right-6 w-12 h-12 rounded-xl bg-luxury-blue/10 flex items-center justify-center opacity-50 group-hover:opacity-100 transition-opacity duration-300">
                <cert.icon className="w-6 h-6 text-luxury-blue" />
              </div>

              {/* Content */}
              <div className="relative">
                <div className="flex items-start space-x-3 mb-4">
                  <CheckCircle className="w-5 h-5 text-luxury-blue flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-luxury-blue transition-colors duration-300">
                      {cert.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-1">{cert.issuer}</p>
                    <p className="text-gray-500 text-xs">{cert.date}</p>
                  </div>
                </div>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-luxury-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-luxury-blue/5 rounded-full blur-3xl pointer-events-none opacity-30" />
    </section>
  )
}

export default Certifications
