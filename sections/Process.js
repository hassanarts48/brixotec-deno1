'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import Link from 'next/link'
const steps = [
  {
    number: '01',
    label: 'Discovery',
    headline: 'We listen before we build.',
    body: 'Deep-dive sessions with your team to map goals, audiences, and constraints — so nothing is left to assumption.',
    tags: ['Requirements', 'Market Research', 'User Personas'],
  },
  {
    number: '02',
    label: 'Strategy',
    headline: 'A plan that actually makes sense.',
    body: 'We turn everything we learned into a clear roadmap with milestones, tech choices, and measurable outcomes.',
    tags: ['Roadmap', 'Architecture', 'Timeline'],
  },
  {
    number: '03',
    label: 'Design',
    headline: 'Pixels with purpose.',
    body: 'Bold, user-centric interfaces built for conversion — not just aesthetics. Every screen earns its place.',
    tags: ['UI / UX', 'Prototypes', 'Design System'],
  },
  {
    number: '04',
    label: 'Build',
    headline: 'Clean code. Fast execution.',
    body: 'Full-stack development using modern frameworks. We ship iteratively so you always know where things stand.',
    tags: ['Frontend', 'Backend', 'API Integration'],
  },
  {
    number: '05',
    label: 'Launch',
    headline: 'Go live — without the stress.',
    body: 'Thorough QA, smooth deployment, and real post-launch support. We don\'t disappear after delivery.',
    tags: ['QA Testing', 'Deployment', 'Support'],
  },
]

function StepCard({ step, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative group"
    >
      {/* Card */}
      <div
        className="relative overflow-hidden rounded-2xl p-8 h-full transition-all duration-300"
        style={{
          background: hovered ? '#1a2332' : '#f8f9fa',
          border: '1px solid',
          borderColor: hovered ? '#5fc4d4' : '#e5e7eb',
          boxShadow: hovered ? '0 20px 60px rgba(26,35,50,0.18)' : '0 2px 12px rgba(0,0,0,0.04)',
        }}
      >
        {/* Big number watermark */}
        <span
          className="absolute -top-4 -right-2 font-black select-none pointer-events-none leading-none transition-all duration-300"
          style={{
            fontSize: 'clamp(5rem, 8vw, 7rem)',
            color: hovered ? 'rgba(95,196,212,0.12)' : 'rgba(26,35,50,0.06)',
            lineHeight: 1,
          }}
        >
          {step.number}
        </span>

        {/* Step label pill */}
        <div
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-6 text-xs font-bold tracking-widest uppercase transition-all duration-300"
          style={{
            background: hovered ? 'rgba(95,196,212,0.15)' : 'rgba(26,35,50,0.06)',
            color: hovered ? '#5fc4d4' : '#1a2332',
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full transition-colors duration-300"
            style={{ backgroundColor: hovered ? '#5fc4d4' : '#1a2332' }}
          />
          {step.label}
        </div>

        {/* Headline */}
        <h3
          className="font-black leading-tight mb-4 transition-colors duration-300"
          style={{
            fontSize: 'clamp(1.1rem, 1.8vw, 1.4rem)',
            color: hovered ? '#ffffff' : '#1a2332',
          }}
        >
          {step.headline}
        </h3>

        {/* Body */}
        <p
          className="text-sm leading-relaxed mb-6 transition-colors duration-300"
          style={{ color: hovered ? 'rgba(255,255,255,0.6)' : '#6b7280' }}
        >
          {step.body}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {step.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-3 py-1 rounded-full transition-all duration-300"
              style={{
                background: hovered ? 'rgba(255,255,255,0.07)' : 'rgba(26,35,50,0.05)',
                color: hovered ? 'rgba(255,255,255,0.5)' : '#9ca3af',
                border: '1px solid',
                borderColor: hovered ? 'rgba(255,255,255,0.1)' : 'transparent',
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Bottom accent line */}
        <div
          className="absolute bottom-0 left-0 h-0.5 transition-all duration-500"
          style={{
            width: hovered ? '100%' : '0%',
            background: 'linear-gradient(90deg, #5fc4d4, #3a9aaa)',
          }}
        />
      </div>
    </motion.div>
  )
}

export default function Process() {
  const headingRef = useRef(null)
  const headingInView = useInView(headingRef, { once: true, amount: 0.5 })

  return (
    <section
      id="process"
      className="relative overflow-hidden bg-white"
      style={{ padding: 'clamp(5rem, 10vw, 9rem) 0' }}
    >
      {/* Faint dot-grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #d1d5db 1px, transparent 1px)',
          backgroundSize: '36px 36px',
          opacity: 0.4,
        }}
      />

      {/* Top teal accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{ background: 'linear-gradient(90deg, #1a2332, #5fc4d4, #1a2332)' }}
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
            How We Work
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
              OUR<br />
              <span style={{ color: '#5fc4d4' }}>PROCESS</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-500 max-w-sm text-sm leading-relaxed lg:text-right"
            >
              Five focused stages. Zero guesswork. From first call to final launch — here's exactly how we operate.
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

        {/* ── Cards grid ── */}
        {/* Row 1: 3 cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-5">
          {steps.slice(0, 3).map((step, i) => (
            <StepCard key={step.number} step={step} index={i} />
          ))}
        </div>

        {/* Row 2: 2 cards + CTA block */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {steps.slice(3).map((step, i) => (
            <StepCard key={step.number} step={step} index={i + 3} />
          ))}

          {/* CTA block — fills the 3rd column */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="rounded-2xl p-8 flex flex-col items-start justify-between"
            style={{
              background: 'linear-gradient(135deg, #1a2332 0%, #1e3a45 60%, #1d5a5a 100%)',
              minHeight: '240px',
            }}
          >
            <div>
              <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: '#5fc4d4' }}>
                Ready?
              </p>
              <h3 className="font-black text-white leading-tight mb-3" style={{ fontSize: 'clamp(1.2rem, 2vw, 1.6rem)' }}>
                Let's build something great together.
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Tell us about your project and we'll get back within 24 hours.
              </p>
            </div>

         

            <Link href="/appointment">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="mt-8 inline-flex items-center gap-3 px-6 py-3 rounded-full font-bold text-sm transition-all duration-200"
                style={{
                  background: '#5fc4d4',
                  color: '#fff',
                }}
              >
                Start a Project
                <svg width="16" height="16" viewBox="0 0 28 28" fill="none">
                  <path d="M6 22L22 6M22 6H10M22 6V18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </motion.div>
            </Link>
          </motion.div>
        </div>

      </div>
    </section>
  )
}