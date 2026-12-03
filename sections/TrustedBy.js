'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const partners = [
  { name: 'TechCorp', logo: 'TC' },
  { name: 'InnovateLab', logo: 'IL' },
  { name: 'DigitalForge', logo: 'DF' },
  { name: 'CloudNine', logo: 'CN' },
  { name: 'DataFlow', logo: 'DF' },
  { name: 'NextGen', logo: 'NG' },
  { name: 'SmartSys', logo: 'SS' },
  { name: 'WebCraft', logo: 'WC' },
  { name: 'CodeBase', logo: 'CB' },
  { name: 'AppVenture', logo: 'AV' },
]

export default function TrustedBy() {
  const marqueeRef = useRef(null)

  return (
    <section className="relative py-16 overflow-hidden bg-primary-bg-secondary/50">
      {/* Gradient Edges */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-primary-bg-secondary to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-primary-bg-secondary to-transparent z-10" />

      {/* Section Header */}
      <div className="relative z-10 text-center mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-2xl md:text-3xl font-space font-semibold text-text-secondary mb-2"
        >
          Trusted By Industry Leaders
        </motion.h2>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: '100px' }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="h-1 bg-gradient-to-r from-primary-accent to-primary-accent-secondary mx-auto rounded-full"
        />
      </div>

      {/* Infinite Marquee */}
      <div className="relative">
        <div className="flex overflow-hidden">
          <motion.div
            ref={marqueeRef}
            className="flex gap-12 animate-marquee"
            style={{ width: 'fit-content' }}
          >
            {/* First set of logos */}
            {partners.map((partner, index) => (
              <motion.div
                key={`first-${index}`}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex-shrink-0 glass-card px-8 py-4 rounded-lg min-w-[140px] text-center group hover:scale-105 transition-transform duration-300"
              >
                <div className="text-2xl md:text-3xl font-space font-bold gradient-text mb-2">
                  {partner.logo}
                </div>
                <div className="text-sm text-text-secondary group-hover:text-text-primary transition-colors duration-300">
                  {partner.name}
                </div>
              </motion.div>
            ))}
            
            {/* Duplicate set for seamless loop */}
            {partners.map((partner, index) => (
              <motion.div
                key={`second-${index}`}
                className="flex-shrink-0 glass-card px-8 py-4 rounded-lg min-w-[140px] text-center group hover:scale-105 transition-transform duration-300"
              >
                <div className="text-2xl md:text-3xl font-space font-bold gradient-text mb-2">
                  {partner.logo}
                </div>
                <div className="text-sm text-text-secondary group-hover:text-text-primary transition-colors duration-300">
                  {partner.name}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Stats Bar */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="relative z-10 mt-16 pt-8 border-t border-card-border"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto px-4">
          {[
            { number: '500+', label: 'Projects Delivered' },
            { number: '150+', label: 'Happy Clients' },
            { number: '10+', label: 'Years Experience' },
            { number: '24/7', label: 'Support Available' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-space font-bold gradient-text mb-1">
                {stat.number}
              </div>
              <div className="text-sm text-text-secondary">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
