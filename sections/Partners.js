'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Award, Globe, Users, TrendingUp } from 'lucide-react'

const partners = [
  {
    name: 'TechCorp Solutions',
    logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&q=80&fit=crop',
    description: 'Enterprise software development partner',
    category: 'Technology'
  },
  {
    name: 'Global Finance Inc',
    logo: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=200&q=80&fit=crop',
    description: 'Financial services innovation partner',
    category: 'Finance'
  },
  {
    name: 'HealthTech Plus',
    logo: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=200&q=80&fit=crop',
    description: 'Healthcare technology solutions partner',
    category: 'Healthcare'
  },
  {
    name: 'EduTech Systems',
    logo: 'https://images.unsplash.com/photo-1554224154-260325a2d7a7?w=200&q=80&fit=crop',
    description: 'Educational platform development partner',
    category: 'Education'
  },
  {
    name: 'RetailMax Pro',
    logo: 'https://images.unsplash.com/photo-1556742049-0cfed4f6f459?w=200&q=80&fit=crop',
    description: 'E-commerce solutions partner',
    category: 'Retail'
  },
  {
    name: 'CloudScale Ltd',
    logo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&q=80&fit=crop',
    description: 'Cloud infrastructure partner',
    category: 'Cloud Services'
  }
]

// const stats = [
//   {
//     icon: <Users className="w-6 h-6" />,
//     number: '500+',
//     label: 'Happy Clients'
//   },
//   {
//     icon: <Globe className="w-6 h-6" />,
//     number: '50+',
//     label: 'Countries Served'
//   },
//   {
//     icon: <Award className="w-6 h-6" />,
//     number: '98%',
//     label: 'Success Rate'
//   },
//   {
//     icon: <TrendingUp className="w-6 h-6" />,
//     number: '300%',
//     label: 'Average ROI'
//   }
// ]

function PartnerCard({ partner, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative overflow-hidden rounded-2xl p-8 transition-all duration-300 hover:shadow-xl"
      style={{
        background: '#ffffff',
        border: '1px solid #e5e7eb',
      }}
      whileHover={{ y: -5 }}
    >
      {/* Logo */}
      <div className="w-20 h-20 mx-auto mb-6 rounded-xl overflow-hidden bg-gray-50 flex items-center justify-center">
        <img
          src={partner.logo}
          alt={partner.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="text-center">
        <h3 className="font-bold text-gray-900 mb-2 text-lg">
          {partner.name}
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed mb-4">
          {partner.description}
        </p>
        <span
          className="inline-block px-4 py-2 rounded-full text-xs font-semibold"
          style={{
            background: 'rgba(95,196,212,0.1)',
            color: '#5fc4d4',
            border: '1px solid rgba(95,196,212,0.2)',
          }}
        >
          {partner.category}
        </span>
      </div>

      {/* Hover effect overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, rgba(95,196,212,0.05) 0%, rgba(95,196,212,0.02) 100%)',
        }}
      />
    </motion.div>
  )
}

export default function Partners() {
  const headingRef = useRef(null)
  const statsRef = useRef(null)
  const headingInView = useInView(headingRef, { once: true, amount: 0.4 })
  const statsInView = useInView(statsRef, { once: true, amount: 0.4 })

  return (
    <section
      id="partners"
      className="relative overflow-hidden"
      style={{
        background: '#ffffff',
        padding: 'clamp(5rem, 10vw, 9rem) 0',
      }}
    >
      {/* Subtle pattern overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f1f5f9' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{ background: 'linear-gradient(90deg, transparent, #5fc4d4, transparent)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* ── Heading block ── */}
        <div ref={headingRef} className="mb-16 lg:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold tracking-[0.3em] uppercase mb-4"
            style={{ color: '#5fc4d4' }}
          >
            Trusted Partners
          </motion.p>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-black uppercase leading-none"
              style={{
                fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                color: '#1a2332',
              }}
            >
              OUR
              <br />
              <span style={{ color: '#5fc4d4' }}>PARTNERS</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-600 max-w-sm text-sm leading-relaxed lg:text-right"
            >
              We collaborate with industry leaders to deliver exceptional results and drive innovation together.
            </motion.p>
          </div>

          {/* Horizontal rule */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={headingInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 h-px origin-left"
            style={{ background: 'linear-gradient(90deg, #1a2332 0%, #5fc4d4 50%, transparent 100%)' }}
          />
        </div>

        {/* ── Stats row ── */}
        {/* <motion.div
          ref={statsRef}
          initial={{ opacity: 0, y: 30 }}
          animate={statsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-px overflow-hidden rounded-2xl mb-16"
          style={{ border: '1px solid #e5e7eb' }}
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-center py-8 px-4 text-center"
              style={{
                background: '#fafafa',
                borderRight: i < stats.length - 1 ? '1px solid #e5e7eb' : 'none',
              }}
            >
              <div
                className="mb-3 flex items-center justify-center"
                style={{ color: '#5fc4d4' }}
              >
                {stat.icon}
              </div>
              <div
                className="font-black leading-none mb-2"
                style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#1a2332' }}
              >
                {stat.number}
              </div>
              <div
                className="text-xs tracking-widest uppercase"
                style={{ color: '#9ca3af' }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div> */}

        {/* ── Partners grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {partners.map((partner, index) => (
            <PartnerCard key={partner.name} partner={partner} index={index} />
          ))}
        </div>

        {/* ── CTA section ── */}
        {/* <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div
            className="rounded-2xl p-12"
            style={{
              background: 'linear-gradient(135deg, #1a2332 0%, #1e3a45 60%, #1d5a5a 100%)',
            }}
          >
            <h3
              className="font-black text-white text-2xl mb-4"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Ready to Become Our Partner?
            </h3>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto">
              Join our network of trusted partners and unlock new opportunities for growth and innovation.
            </p>
            <motion.button
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-bold text-white text-sm"
              style={{ background: '#5fc4d4' }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Become a Partner
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </motion.button>
          </div>
        </motion.div> */}

      </div>
    </section>
  )
}
