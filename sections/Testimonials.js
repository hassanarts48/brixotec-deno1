'use client'

import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState } from 'react'
import Link from 'next/link'

const testimonials = [
  {
    quote:
      'GrowDreams completely transformed our online presence. Our revenue jumped 3x within six months of the new site going live. The team genuinely understood our vision and delivered beyond what we asked for.',
    name: 'Sarah Al-Rashid',
  
    initials: 'SA',
    tag: 'Web Development',
    index: '01',
  },
  {
    quote:
      "The AI integration they built for our logistics platform saved us 40 hours of manual work per week. Professional, fast, and they communicated clearly at every step. I won't go anywhere else.",
    name: 'James Mitchell',
  
    initials: 'JM',
    tag: 'AI / Machine Learning',
    index: '02',
  },
  {
    quote:
      'Our Shopify store conversion rate went from 1.2% to 3.8% after the redesign. The digital marketing campaigns they ran alongside it have been consistently profitable. Genuinely impressive work.',
    name: 'Layla Patel',
   
    initials: 'LP',
    tag: 'E-Commerce',
    index: '03',
  },
  {
    quote:
      'The mobile app they built for us has over 12,000 active users and a 4.8-star rating on the App Store. The attention to UX detail was extraordinary — every interaction feels intentional and smooth.',
    name: 'Daniel Kim',
  
    initials: 'DK',
    tag: 'Mobile App',
    index: '04',
  },
  {
    quote:
      'From day one the communication was excellent. They delivered the cloud infrastructure on time, on budget, and our deployment times went from 45 minutes down to under 4 minutes. Outstanding team.',
    name: 'Maria Okonkwo',
   
    initials: 'MO',
    tag: 'Cloud & DevOps',
    index: '05',
  },
  {
    quote:
      "Our organic search traffic tripled in three months. The SEO strategy and content plan they built for us was methodical, transparent, and it's compounding month on month. Best marketing investment we've made.",
    name: 'Ryan Clarke',
 
    initials: 'RC',
    tag: 'Digital Marketing',
    index: '06',
  },
]

// const stats = [
//   { number: '200+', label: 'Happy Clients' },
//   { number: '4.9★', label: 'Average Rating' },
//   { number: '98%', label: 'Would Recommend' },
// ]

function TestimonialStrip({ t, i, isOpen, onClick }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      {/* Horizontal rule */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'rgba(255,255,255,0.07)' }}
      />

      {/* Left accent bar — animates width on open */}
      <motion.div
        animate={{ height: isOpen ? '100%' : '0%' }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-0 top-0 w-0.5"
        style={{ background: '#5fc4d4', originY: 0 }}
      />

      {/* Collapsed header row — always visible */}
      <button
        onClick={onClick}
        className="w-full flex items-center gap-6 px-6 py-5 text-left group"
        style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
      >
        {/* Index number */}
        <span
          className="font-black tabular-nums flex-shrink-0 transition-colors duration-300"
          style={{
            fontSize: '11px',
            letterSpacing: '0.15em',
            color: isOpen ? '#5fc4d4' : 'rgba(255,255,255,0.2)',
          }}
        >
          {t.index}
        </span>

        {/* Name + role */}
        <div className="flex-1 min-w-0">
          <span
            className="font-bold text-sm sm:text-base transition-colors duration-300 block truncate"
            style={{ color: isOpen ? '#ffffff' : 'rgba(255,255,255,0.55)' }}
          >
            {t.name}
          </span>
          <span
            className="text-xs transition-colors duration-300 block truncate"
            style={{ color: isOpen ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.2)' }}
          >
            {t.role}
          </span>
        </div>

        {/* Tag pill — hidden on mobile when collapsed */}
        <span
          className="hidden sm:inline-block flex-shrink-0 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase transition-all duration-300"
          style={{
            background: isOpen ? 'rgba(95,196,212,0.15)' : 'rgba(255,255,255,0.05)',
            color: isOpen ? '#5fc4d4' : 'rgba(255,255,255,0.2)',
            border: '1px solid',
            borderColor: isOpen ? 'rgba(95,196,212,0.3)' : 'rgba(255,255,255,0.06)',
          }}
        >
          {t.tag}
        </span>

        {/* Plus / minus toggle */}
        <div
          className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300"
          style={{
            border: '1px solid',
            borderColor: isOpen ? '#5fc4d4' : 'rgba(255,255,255,0.12)',
            background: isOpen ? 'rgba(95,196,212,0.1)' : 'transparent',
          }}
        >
          <motion.svg
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.3 }}
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
          >
            <line
              x1="6" y1="1" x2="6" y2="11"
              stroke={isOpen ? '#5fc4d4' : 'rgba(255,255,255,0.35)'}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <line
              x1="1" y1="6" x2="11" y2="6"
              stroke={isOpen ? '#5fc4d4' : 'rgba(255,255,255,0.35)'}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </motion.svg>
        </div>
      </button>

      {/* Expanded body */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <div className="relative px-6 pb-8 pt-2 overflow-hidden">

              {/* Giant initials watermark */}
              <span
                className="absolute right-4 bottom-0 font-black select-none pointer-events-none leading-none"
                style={{
                  fontSize: 'clamp(80px, 14vw, 140px)',
                  color: 'rgba(95,196,212,0.04)',
                  letterSpacing: '-0.05em',
                  lineHeight: 1,
                }}
                aria-hidden="true"
              >
                {t.initials}
              </span>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, si) => (
                  <motion.svg
                    key={si}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: si * 0.06 + 0.1, duration: 0.3, type: 'spring' }}
                    className="w-3 h-3"
                    viewBox="0 0 24 24"
                    fill="#5fc4d4"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </motion.svg>
                ))}
              </div>

              {/* Quote text with large opening mark */}
              <div className="relative pl-5">
                <span
                  className="absolute -left-1 -top-3 font-serif leading-none select-none"
                  style={{ fontSize: '42px', color: '#5fc4d4', opacity: 0.5 }}
                  aria-hidden="true"
                >
                  "
                </span>
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className="text-sm sm:text-base leading-relaxed"
                  style={{ color: 'rgba(255,255,255,0.72)', fontStyle: 'italic' }}
                >
                  {t.quote}
                </motion.p>
              </div>

              {/* Bottom row: avatar + diagonal tag */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className="flex items-center justify-between mt-6"
              >
                <div className="flex items-center gap-3">
                  {/* Avatar circle */}
                  <div
                    className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-sm"
                    style={{
                      background: 'rgba(95,196,212,0.1)',
                      border: '1.5px solid rgba(95,196,212,0.4)',
                      color: '#5fc4d4',
                    }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{t.name}</p>
                    <p className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
                      {t.role}
                    </p>
                  </div>
                </div>

                {/* Diagonal stamp tag */}
                <div
                  className="relative flex-shrink-0 px-3 py-1.5 text-[10px] font-black tracking-widest uppercase"
                  style={{
                    color: '#5fc4d4',
                    border: '1px solid rgba(95,196,212,0.25)',
                    borderRadius: '2px',
                    transform: 'rotate(-1.5deg)',
                    background: 'rgba(95,196,212,0.06)',
                  }}
                >
                  {t.tag}
                  {/* Stamp corner marks */}
                  <span
                    className="absolute top-0.5 left-0.5 w-1.5 h-1.5 border-t border-l"
                    style={{ borderColor: 'rgba(95,196,212,0.4)' }}
                  />
                  <span
                    className="absolute bottom-0.5 right-0.5 w-1.5 h-1.5 border-b border-r"
                    style={{ borderColor: 'rgba(95,196,212,0.4)' }}
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function Testimonials() {
  const headingRef = useRef(null)
  const headingInView = useInView(headingRef, { once: true, amount: 0.4 })
  const [openIndex, setOpenIndex] = useState(0)

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i)

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden"
      style={{
        background:
          'linear-gradient(135deg, #1a2332 0%, #1e3a45 40%, #1a4a50 70%, #1d5a5a 100%)',
        padding: 'clamp(5rem, 10vw, 9rem) 0',
      }}
    >
      {/* Glow orbs */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(95,196,212,0.13) 0%, transparent 70%)',
          transform: 'translate(30%, -30%)',
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-64 h-64 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(95,196,212,0.08) 0%, transparent 70%)',
          transform: 'translate(-30%, 30%)',
        }}
      />

      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, #1a2332, #5fc4d4, #1a2332)' }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* ── Heading ── */}
        <div ref={headingRef} className="mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold tracking-[0.3em] uppercase mb-4"
            style={{ color: '#5fc4d4' }}
          >
            What Clients Say
          </motion.p>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-black uppercase leading-none"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', color: '#ffffff' }}
            >
              CLIENT
              <br />
              <span style={{ color: '#5fc4d4' }}>TESTIMONIALS</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-sm leading-relaxed max-w-xs lg:text-right"
              style={{ color: 'rgba(255,255,255,0.4)' }}
            >
              Real feedback from real clients who've grown their business with us.
            </motion.p>
          </div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={headingInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-10 h-px origin-left"
            style={{ background: 'linear-gradient(90deg, #ffffff22, #5fc4d4, transparent)' }}
          />
        </div>

        {/* ── Two-column layout on lg ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-0">

          {/* Left col: strips 1-3 */}
          <div
            className="rounded-xl overflow-hidden"
            style={{ border: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.02)' }}
          >
            {testimonials.slice(0, 3).map((t, i) => (
              <TestimonialStrip
                key={t.name}
                t={t}
                i={i}
                isOpen={openIndex === i}
                onClick={() => toggle(i)}
              />
            ))}
            {/* Bottom rule */}
            <div className="h-px" style={{ background: 'rgba(255,255,255,0.07)' }} />
          </div>

          {/* Right col: strips 4-6 */}
          <div
            className="rounded-xl overflow-hidden mt-4 lg:mt-0"
            style={{ border: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.02)' }}
          >
            {testimonials.slice(3).map((t, i) => (
              <TestimonialStrip
                key={t.name}
                t={t}
                i={i + 3}
                isOpen={openIndex === i + 3}
                onClick={() => toggle(i + 3)}
              />
            ))}
            <div className="h-px" style={{ background: 'rgba(255,255,255,0.07)' }} />
          </div>
        </div>

   

        {/* ── CTA strip ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl px-8 py-6"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(95,196,212,0.08) 100%)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <div>
            <p className="text-white font-black text-lg leading-tight">
              Ready to become our next success story?
            </p>
            <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.4)' }}>
              Let's talk about what we can build together.
            </p>
          </div>
          

          <Link href="/appointment">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm text-white"
              style={{ background: '#5fc4d4', color: '#1a2332' }}
            >
              Let's Talk
              <svg width="14" height="14" viewBox="0 0 28 28" fill="none">
                <path
                  d="M6 22L22 6M22 6H10M22 6V18"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>
          </Link>
        </motion.div>

      </div>
    </section>
  )
}