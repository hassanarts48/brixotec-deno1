'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import Link from 'next/link'

const services = [
  {
    number: '1',
    title: 'Web Development',
    description: 'Robust web development services that create effective online platforms engaging users and driving conversions.',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=500&q=80&fit=crop',
  },
  {
    number: '2',
    title: 'Digital Marketing',
    description: 'Data-driven digital marketing strategies that grow your brand, generate leads, and maximise ROI.',
    image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=500&q=80&fit=crop',
  },
  {
    number: '3',
    title: 'AI / Machine Learning',
    description: 'Innovative AI and machine learning solutions that empower businesses to harness data for smarter decisions.',
    image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=500&q=80&fit=crop',
  },
  {
    number: '4',
    title: 'Mobile App Development',
    description: 'Custom app development services that create engaging mobile experiences tailored to your users needs.',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&q=80&fit=crop',
  },
  {
    number: '5',
    title: 'E-Commerce Solutions',
    description: 'End-to-end e-commerce platforms on Shopify, WooCommerce and custom stacks that convert visitors into buyers.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&q=80&fit=crop',
  },
]

function Arrow() {
  return (
    <svg width="22" height="22" viewBox="0 0 28 28" fill="none" className="flex-shrink-0">
      <path d="M6 22L22 6M22 6H10M22 6V18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function About() {
  const [hoveredIndex, setHoveredIndex] = useState(null)

  const activeImage = hoveredIndex !== null ? services[hoveredIndex].image : services[0].image

  return (
    <section
      id="expertise"
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1a2332 0%, #1e3a45 40%, #1a4a50 70%, #1d5a5a 100%)',
        minHeight: '100vh',
      }}
    >
      {/* Glow orb */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(95,196,212,0.12) 0%, transparent 70%)',
          transform: 'translate(30%, -30%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center font-black uppercase text-white mb-12 lg:mb-16"
          style={{ fontSize: 'clamp(1.8rem, 5vw, 3.5rem)', letterSpacing: '0.25em' }}
        >
          EXPERTISE
        </motion.h2>

        {/* Main layout */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-14 items-start">

          {/* ── Left image — hidden on mobile, shown on lg ── */}
          <div
            className="hidden lg:block flex-shrink-0 sticky top-24"
            style={{ width: '220px' }}
          >
            <div
              className="overflow-hidden shadow-2xl"
              style={{
                borderRadius: '12px',
                transform: 'rotate(-5deg)',
                boxShadow: '0 24px 60px rgba(0,0,0,0.55), 0 0 0 1px rgba(95,196,212,0.15)',
                height: '290px',
              }}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  src={activeImage}
                  alt="Service"
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>

            {/* Brand badge */}
            <div
              className="mt-4 mx-auto flex items-center gap-2 px-3 py-1.5 rounded-full w-fit"
              style={{
                background: 'rgba(26,35,50,0.9)',
                border: '1px solid rgba(95,196,212,0.3)',
                transform: 'rotate(-5deg)',
              }}
            >
              <svg width="16" height="16" viewBox="0 0 40 40" fill="none">
                <circle cx="20" cy="20" r="18" stroke="#5fc4d4" strokeWidth="2.5" />
                <path d="M13 20 C13 13 20 13 23 20 C26 27 33 27 33 20" stroke="#5fc4d4" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              </svg>
              <span className="text-white text-[10px] font-semibold tracking-widest">BrixoTec</span>
            </div>
          </div>

          {/* ── Right: service rows ── */}
          <div className="flex-1 w-full min-w-0">
            <div className="border-t border-white/10" />

            {services.map((service, index) => (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group relative cursor-pointer"
              >
                {/* Hover bg */}
                <div
                  className="absolute inset-0 rounded-md transition-opacity duration-200 pointer-events-none"
                  style={{ background: 'rgba(95,196,212,0.06)', opacity: hoveredIndex === index ? 1 : 0 }}
                />

                {/* Mobile: show image inline on hover */}
                <AnimatePresence>
                  {hoveredIndex === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: '160px' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="lg:hidden overflow-hidden rounded-lg mb-2"
                    >
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-40 object-cover"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="relative flex items-center gap-3 sm:gap-5 py-4 sm:py-5 px-2 border-b border-white/10">
                  {/* Number */}
                  <span
                    className="font-bold tabular-nums flex-shrink-0 transition-colors duration-200"
                    style={{
                      fontSize: '0.95rem',
                      width: '1.6rem',
                      color: hoveredIndex === index ? '#5fc4d4' : 'rgba(255,255,255,0.3)',
                    }}
                  >
                    {service.number}
                  </span>

                  {/* Dot */}
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0 transition-colors duration-200"
                    style={{ backgroundColor: hoveredIndex === index ? '#5fc4d4' : 'rgba(255,255,255,0.2)' }}
                  />

                  {/* Title */}
                  <h3
                    className="font-bold flex-shrink-0 transition-colors duration-200"
                    style={{
                      fontSize: 'clamp(0.9rem, 1.6vw, 1.2rem)',
                      color: hoveredIndex === index ? '#5fc4d4' : '#ffffff',
                      minWidth: 'clamp(130px, 18vw, 200px)',
                    }}
                  >
                    {service.title}
                  </h3>

                  {/* Description — hidden on small screens */}
                  <p
                    className="text-sm leading-relaxed flex-1 hidden sm:block transition-colors duration-200"
                    style={{ color: hoveredIndex === index ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.4)' }}
                  >
                    {service.description}
                  </p>

                  {/* Arrow */}
                  <span
                    className="ml-2 flex-shrink-0 transition-all duration-200"
                    style={{
                      color: hoveredIndex === index ? '#5fc4d4' : 'rgba(255,255,255,0.25)',
                      transform: hoveredIndex === index ? 'translate(3px,-3px)' : 'translate(0,0)',
                    }}
                  >
                    <Arrow />
                  </span>
                </div>
              </motion.div>
            ))}

            {/* CTA circle */}
         

            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="flex justify-center mt-12"
            >
              <Link href="/expertise">
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex flex-col items-center justify-center rounded-full text-white font-bold text-xs sm:text-sm text-center leading-snug gap-1"
                  style={{
                    width: '130px',
                    height: '130px',
                    border: '1.5px solid rgba(255,255,255,0.22)',
                    background: 'rgba(255,255,255,0.04)',
                    backdropFilter: 'blur(6px)',
                    letterSpacing: '0.04em',
                  }}
                >
                  <span>View</span>
                  <span>All Expertise</span>
                  <motion.span
                    className="text-[#5fc4d4] mt-0.5"
                    animate={{ x: [0, 3, 0], y: [0, -3, 0] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <svg width="16" height="16" viewBox="0 0 28 28" fill="none">
                      <path d="M6 22L22 6M22 6H10M22 6V18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </motion.span>
                </motion.div>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}