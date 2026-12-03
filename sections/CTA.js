'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'

const trustItems = [
  { number: '24–48h', label: 'Response Time' },
  { number: 'Free Quote', label: 'No Hidden Costs' },
  { number: '100%', label: 'Satisfaction Guarantee' },
]

export default function CTA() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section
      id="contact"
      className="relative bg-white overflow-hidden"
      style={{ padding: 'clamp(5rem, 10vw, 9rem) 0' }}
    >
      {/* Dot grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #d1d5db 1px, transparent 1px)',
          backgroundSize: '36px 36px',
          opacity: 0.35,
        }}
      />

      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{ background: 'linear-gradient(90deg, #1a2332, #5fc4d4, #1a2332)' }}
      />

      {/* Subtle teal glow — top right */}
      <div
        className="absolute top-0 right-0 pointer-events-none"
        style={{
          width: '520px',
          height: '520px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(95,196,212,0.08) 0%, transparent 70%)',
          transform: 'translate(35%, -35%)',
        }}
      />

      {/* Subtle navy glow — bottom left */}
      <div
        className="absolute bottom-0 left-0 pointer-events-none"
        style={{
          width: '420px',
          height: '420px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(26,35,50,0.05) 0%, transparent 70%)',
          transform: 'translate(-35%, 35%)',
        }}
      />

      <div
        ref={ref}
        className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 lg:px-12"
      >
        {/* ── Label ── */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-xs font-bold tracking-[0.3em] uppercase mb-5"
          style={{ color: '#5fc4d4' }}
        >
          Start Your Journey
        </motion.p>

        {/* ── Heading ── */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-black uppercase leading-none"
            style={{ fontSize: 'clamp(2.4rem, 6vw, 5rem)', color: '#1a2332' }}
          >
            LET'S BUILD
            <br />
            <span style={{ color: '#5fc4d4' }}>SOMETHING</span>
            <br />
            EXTRAORDINARY
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm leading-relaxed max-w-xs lg:text-right"
            style={{ color: '#6b7280' }}
          >
            Join hundreds of successful businesses that have transformed their digital presence
            with our solutions. Your journey to excellence starts here.
          </motion.p>
        </div>

        {/* ── Divider ── */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="h-px origin-left mb-14"
          style={{ background: 'linear-gradient(90deg, #1a2332, #5fc4d4, transparent)' }}
        />

        {/* ── Main content block ── */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">

          {/* Left — trust stats */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex-shrink-0 w-full lg:w-64"
          >
            <div
              className="rounded-2xl overflow-hidden"
              style={{ border: '1px solid #e5e7eb' }}
            >
              {trustItems.map((item, i) => (
                <div
                  key={i}
                  className="flex flex-col px-7 py-6"
                  style={{
                    borderBottom: i < trustItems.length - 1 ? '1px solid #e5e7eb' : 'none',
                    background: '#fafafa',
                  }}
                >
                  <span
                    className="font-black leading-none mb-1"
                    style={{ fontSize: 'clamp(1.4rem, 2.5vw, 1.8rem)', color: '#1a2332' }}
                  >
                    {item.number}
                  </span>
                  <span
                    className="text-xs tracking-widest uppercase"
                    style={{ color: '#9ca3af' }}
                  >
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Trusted-by line */}
            <p
              className="text-xs mt-5 leading-relaxed"
              style={{ color: '#9ca3af' }}
            >
              Trusted by industry leaders worldwide &mdash; join our community of innovators.
            </p>
          </motion.div>

          {/* Right — headline + buttons */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex-1 w-full"
          >
            <p
              className="text-base leading-relaxed mb-10"
              style={{ color: '#4b5563', maxWidth: '480px' }}
            >
              Ready to transform your business? Tell us about your project and we'll get back to
              you within 24&nbsp;hours with a clear plan and a free, no-obligation quote.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link href="/appointment">
                <motion.div
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-bold text-sm text-white"
                  style={{ background: '#1a2332' }}
                >
                  {/* Rocket icon */}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
                    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
                  </svg>
                  Start Your Project Today
                  <svg width="14" height="14" viewBox="0 0 28 28" fill="none">
                    <path d="M6 22L22 6M22 6H10M22 6V18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </motion.div>
              </Link>

          

              <Link href="/appointment">
                <motion.div
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-bold text-sm"
                  style={{
                    background: 'transparent',
                    border: '1.5px solid #1a2332',
                    color: '#1a2332',
                  }}
                >
                  {/* Calendar icon */}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  Schedule a Call
                </motion.div>
              </Link>
            </div>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-2">
              {[
                'No commitment required',
                'Free consultation',
                'Reply within 24h',
                'Dedicated project manager',
              ].map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold"
                  style={{
                    background: 'rgba(95,196,212,0.1)',
                    color: '#1a2332',
                    border: '1px solid rgba(95,196,212,0.25)',
                  }}
                >
                  {/* Tick */}
                  <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6l3 3 5-5" stroke="#5fc4d4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {pill}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── Bottom CTA strip ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-5 rounded-2xl px-8 py-6"
          style={{
            background: 'linear-gradient(135deg, #1a2332 0%, #1e3a45 60%, #1d5a5a 100%)',
          }}
        >
          <div>
            <p className="text-white font-black text-lg leading-tight">
              Not sure where to start?
            </p>
            <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.45)' }}>
              We adapt to any stack, budget, or timeline. Let's figure it out together.
            </p>
          </div>


          <Link href="/appointment">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm text-white"
              style={{ background: '#5fc4d4' }}
            >
              Let's Talk
              <svg width="14" height="14" viewBox="0 0 28 28" fill="none">
                <path d="M6 22L22 6M22 6H10M22 6V18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.div>
          </Link>
        </motion.div>

      </div>
    </section>
  )
}