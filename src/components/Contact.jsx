import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from './hooks/useInView'
import { Mail, Linkedin, Github, FileText, ArrowUpRight } from 'lucide-react'

const Contact = () => {
  const [ref, isInView] = useInView({ threshold: 0.2 })

  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: 'choppagunasundar@gmail.com',
      link: 'mailto:choppagunasundar@gmail.com',
      color: 'blue'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/guna-sundar',
      link: 'https://linkedin.com/in/gunasundarchoppa',
      color: 'blue'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/choppagunasundar',
      link: 'https://github.com/choppagunasundar',
      color: 'purple'
    },
    {
      icon: FileText,
      label: 'Phone',
      value: '+91 9347117504',
      link: 'tel:+919347117504',
      color: 'cyan'
    }
  ]

  return (
    <section id="contact" className="relative py-20 md:py-32 px-4 md:px-6 lg:px-12">
      <div className="max-w-5xl mx-auto">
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
            Contact
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-bold mt-4 mb-6">
            Let's Connect
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Interested in collaborating on AI projects or discussing opportunities? 
            I'd love to hear from you.
          </p>
        </motion.div>

        {/* Contact Methods Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {contactMethods.map((method, index) => (
            <motion.a
              key={method.label}
              href={method.link}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="glass-card p-8 rounded-2xl group relative overflow-hidden block"
              target={method.link.startsWith('http') ? '_blank' : undefined}
              rel={method.link.startsWith('http') ? 'noopener noreferrer' : undefined}
            >
              {/* Icon */}
              <div className="flex items-start justify-between mb-4">
                <div className={`w-14 h-14 rounded-xl bg-luxury-${method.color}/10 flex items-center justify-center group-hover:bg-luxury-blue/20 transition-all duration-300`}>
                  <method.icon className="w-7 h-7 text-luxury-blue" />
                </div>
                <ArrowUpRight className="w-5 h-5 text-gray-600 group-hover:text-luxury-blue group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold mb-2 group-hover:text-luxury-blue transition-colors duration-300">
                {method.label}
              </h3>
              <p className="text-gray-400 text-sm">
                {method.value}
              </p>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-luxury-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.a>
          ))}
        </div>

        {/* CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="glass-card p-12 rounded-3xl text-center relative overflow-hidden"
        >
          <div className="relative z-10">
            <h3 className="text-3xl font-bold mb-4">
              Ready to Build Something Amazing?
            </h3>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Whether you're looking to integrate AI into your product, need consultation on ML architecture, 
              or want to collaborate on research, let's start a conversation.
            </p>
            <a
              href="mailto:choppagunasundar@gmail.com"
              className="inline-flex items-center px-8 py-4 bg-luxury-blue hover:bg-luxury-blue/90 rounded-full text-white font-medium transition-all duration-300 group"
            >
              Get In Touch
              <ArrowUpRight className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
            </a>
          </div>
          
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-luxury-blue/10 via-transparent to-purple-500/10 opacity-50" />
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-16 text-center text-gray-500 text-sm"
        >
          <p>© 2024 AI & ML Engineer Portfolio. Built with passion and cutting-edge technology.</p>
        </motion.div>
      </div>

      {/* Background Decoration */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-luxury-blue/5 rounded-full blur-3xl pointer-events-none opacity-30" />
    </section>
  )
}

export default Contact
