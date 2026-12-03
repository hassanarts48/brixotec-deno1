'use client'

import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
}

const stats = [
  { val: '150+', label: 'Projects Completed' },
  { val: '5+', label: 'Years Experience' },
  { val: '100%', label: 'Client Satisfaction' },
  { val: '24/7', label: 'Support Available' },
]

const values = [
  {
    title: 'Mission-Driven',
    desc: 'We deliver solutions that align with your business goals and drive measurable results.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />
      </svg>
    ),
  },
  {
    title: 'Client-Focused',
    desc: 'Your success is our priority. We build long-term partnerships based on trust and transparency.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
  },
  {
    title: 'Quality Excellence',
    desc: 'We maintain the highest standards in every project, ensuring robust and scalable solutions.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
  {
    title: 'Global Perspective',
    desc: 'Our diverse experience spans industries and markets, bringing worldwide insights to every solution.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
      </svg>
    ),
  },
]

const storyPoints = [
  'Founded in 2021 with a vision to bridge technology and business',
  'Grown to serve clients across  worldwide',
  'Delivered 150+ successful digital transformation projects',
  'Trusted partner for startups and enterprise companies alike',
]

/* Replaced "Meet Our Team" with "Why Work With Us" — highlighted differentiators */
const reasons = [
  {
    num: '01', title: 'Transparent Process',
    desc: 'No black boxes. Weekly updates, live project dashboards, and direct Slack access to your dedicated team.',
    accent: '#5fc4d4',
  },
  {
    num: '02', title: 'On-Time Delivery',
    desc: "98% of our projects ship on schedule. We set realistic milestones and stick to them — every single time.",
    accent: '#c47cf7',
  },
  {
    num: '03', title: 'Post-Launch Support',
    desc: '3 months of free bug-fix support after every launch. Your product is our responsibility long after go-live.',
    accent: '#f79c42',
  },
  {
    num: '04', title: 'Full-Stack Expertise',
    desc: 'Design, development, DevOps, and marketing under one roof — no hand-offs, no gaps, no excuses.',
    accent: '#4cd97b',
  },
  {
    num: '05', title: 'Scalable Architecture',
    desc: 'We build with growth in mind. Our systems handle 10x traffic spikes without breaking a sweat.',
    accent: '#5fc4d4',
  },
  {
    num: '06', title: 'Fixed-Price Contracts',
    desc: 'Quote agreed upfront, billed as agreed. No surprise invoices, no scope creep without your sign-off.',
    accent: '#c47cf7',
  },
]

export default function About() {
  return (
    <div className="text-[#1a2332]">

      {/* ══════════════════════════ HERO ══════════════════════════ */}
      <section className="relative overflow-hidden flex items-end" style={{ minHeight: '68vh' }}>
        {/* Unsplash bg */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=85&fit=crop"
            alt="Team collaboration"
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.25) saturate(1.2)' }}
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,rgba(13,27,42,0.2) 0%,rgba(13,27,42,0.55) 45%,rgba(13,27,42,0.97) 100%)' }} />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 60% at 20% 60%,rgba(95,196,212,0.13) 0%,transparent 55%)' }} />
        </div>

        {/* Grid texture */}
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(95,196,212,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(95,196,212,0.04) 1px,transparent 1px)', backgroundSize: '72px 72px' }} />

        {/* Decorative circles */}
        <div className="absolute right-[8%] top-[20%] w-40 h-40 rounded-full border border-[#5fc4d4]/15 exp-float exp-spin-slow hidden lg:block" />
        <div className="absolute right-[18%] top-[38%] w-20 h-20 rounded-full border border-[#5fc4d4]/08 exp-float hidden lg:block" style={{ animationDelay: '1.5s' }} />

        {/* Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pb-14 pt-28 lg:pt-32">
          <div className="max-w-3xl">
            <motion.p variants={fadeUp} initial="hidden" animate="show"
              className="text-[#5fc4d4] text-xs tracking-[0.45em] uppercase font-semibold mb-5 flex items-center gap-3"
              style={{ fontFamily: "'Syne',sans-serif" }}
            >
              <span className="inline-block w-8 h-px bg-[#5fc4d4]" />
              Who We Are
            </motion.p>

            <motion.h1 variants={fadeUp} initial="hidden" animate="show" custom={1}
              className="font-black text-white leading-none mb-6 exp-shimmer-text"
              style={{ fontFamily: "'Syne',sans-serif", fontSize: 'clamp(2.8rem,7vw,5.5rem)' }}
            >
              About Brixotec
            </motion.h1>

            <motion.p variants={fadeUp} initial="hidden" animate="show" custom={2}
              className="text-white/60 text-base md:text-lg leading-relaxed max-w-xl mb-10"
              style={{ fontWeight: 300 }}
            >
              We craft scalable, intelligent digital solutions that empower brands to grow in an ever-evolving digital world.
            </motion.p>

            {/* Stats row */}
            <motion.div variants={fadeUp} initial="hidden" animate="show" custom={3}
              className="flex flex-wrap gap-8"
            >
              {[['150+', 'Projects'], ['5+', 'Years'], ['98%', 'Satisfaction']].map(([v, l]) => (
                <div key={l}>
                  <p className="font-black text-white text-2xl leading-none" style={{ fontFamily: "'Syne',sans-serif" }}>{v}</p>
                  <p className="text-white/40 text-xs tracking-widest uppercase mt-0.5">{l}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px]" style={{ background: 'linear-gradient(90deg,#5fc4d4,transparent 50%)' }} />
      </section>

      {/* ══════════════════════════ STORY ══════════════════════════ */}
      <section id="story" className="relative overflow-hidden bg-white py-20 md:py-28 px-6 sm:px-10 lg:px-16">
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle,rgba(95,196,212,0.07) 0%,transparent 70%)', transform: 'translate(40%,-40%)' }} />

        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
            {/* Text */}
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <p className="text-[#5fc4d4] text-xs tracking-[0.45em] uppercase font-semibold mb-4 flex items-center gap-3" style={{ fontFamily: "'Syne',sans-serif" }}>
                <span className="inline-block w-8 h-px bg-[#5fc4d4]" />Our Story
              </p>
              <h2 className="font-black text-[#1a2332] leading-tight mb-6" style={{ fontFamily: "'Syne',sans-serif", fontSize: 'clamp(1.8rem,4vw,3rem)' }}>
                Building the Digital<br />Future Since 2021
              </h2>
              <p className="text-[#64748b] leading-relaxed mb-5">
                Brixotec started as a small team with a big vision: to bridge the gap between innovative technology and practical business solutions. Over the years, we've grown into a comprehensive digital agency serving clients worldwide.
              </p>
              <p className="text-[#64748b] leading-relaxed mb-8">
                Our journey has been defined by continuous learning, adaptation to emerging technologies, and an unwavering commitment to client success.
              </p>

              <ul className="space-y-3">
                {storyPoints.map((pt, i) => (
                  <motion.li key={i} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i * 0.5}
                    className="flex items-start gap-3 text-[#2d3748] text-sm"
                  >
                    <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center" style={{ background: 'rgba(95,196,212,0.15)', color: '#5fc4d4' }}>
                      <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="2 6 5 9 10 3" /></svg>
                    </span>
                    {pt}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Image */}
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={1} className="relative">
              <div className="relative overflow-hidden rounded-2xl shadow-2xl aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=80&fit=crop"
                  alt="Brixotec team at work"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 h-1.5" style={{ background: 'linear-gradient(90deg,#5fc4d4,#4da8b8)' }} />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-5 -left-5 flex items-center gap-3 px-5 py-4 rounded-2xl shadow-xl" style={{ background: '#0d1b2a', color: '#fff' }}>
                <span className="text-2xl font-black" style={{ color: '#5fc4d4', fontFamily: "'Syne',sans-serif" }}>5+</span>
                <span className="text-xs leading-tight text-white/70">Years of<br />Excellence</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════ CORE VALUES ══════════════════════════ */}
      <section
        className="relative overflow-hidden py-20 md:py-28 px-6 sm:px-10 lg:px-16"
        style={{ background: 'linear-gradient(135deg,#1a2332 0%,#1e3a45 50%,#1a4a50 100%)' }}
      >
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg,transparent,#5fc4d4,transparent)' }} />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(ellipse,rgba(95,196,212,0.08) 0%,transparent 70%)' }} />

        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-14">
            <p className="text-[#5fc4d4] text-xs tracking-[0.45em] uppercase font-semibold mb-3" style={{ fontFamily: "'Syne',sans-serif" }}>What Drives Us</p>
            <h2 className="font-black text-white" style={{ fontFamily: "'Syne',sans-serif", fontSize: 'clamp(1.8rem,4vw,2.8rem)' }}>Our Core Values</h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div key={v.title} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i}
                className="group rounded-2xl p-7 border transition-all duration-300 hover:border-[#5fc4d4]/30"
                style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.08)' }}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110" style={{ background: 'rgba(95,196,212,0.15)', color: '#5fc4d4' }}>
                  {v.icon}
                </div>
                <h3 className="font-bold text-white text-lg mb-3" style={{ fontFamily: "'Syne',sans-serif" }}>{v.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg,transparent,#5fc4d4,transparent)' }} />
      </section>

      {/* ══════════════════════════ WHY WORK WITH US ══════════════════════════ */}
      <section className="relative overflow-hidden py-20 md:py-28 px-6 sm:px-10 lg:px-16" style={{ background: 'linear-gradient(160deg,#f7f9fb 0%,#edf4f7 40%,#f2f8fa 100%)' }}>
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle,rgba(95,196,212,0.07) 0%,transparent 70%)', transform: 'translate(-40%,40%)' }} />

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mb-14">
            <p className="text-[#5fc4d4] text-xs tracking-[0.45em] uppercase font-semibold mb-3 flex items-center gap-3" style={{ fontFamily: "'Syne',sans-serif" }}>
              <span className="inline-block w-8 h-px bg-[#5fc4d4]" />Why Choose Us
            </p>
            <h2 className="font-black text-[#1a2332] leading-tight" style={{ fontFamily: "'Syne',sans-serif", fontSize: 'clamp(1.8rem,4vw,3rem)' }}>
              What Sets Us Apart
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {reasons.map((r, i) => (
              <motion.div key={r.num} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i}
                className="group relative rounded-2xl p-7 bg-white border hover:shadow-xl transition-all duration-300"
                style={{ border: '1px solid rgba(26,35,50,0.07)' }}
              >
                {/* Top accent bar */}
                <div className="absolute top-0 left-0 right-0 h-[3px] rounded-t-2xl" style={{ background: `linear-gradient(90deg,${r.accent},${r.accent}55)` }} />

                {/* Number */}
                <span className="font-black text-xs tracking-widest mb-4 inline-block" style={{ fontFamily: "'Syne',sans-serif", color: r.accent }}>{r.num}</span>

                <h3 className="font-black text-[#1a2332] text-lg mb-3" style={{ fontFamily: "'Syne',sans-serif" }}>{r.title}</h3>
                <p className="text-[#64748b] text-sm leading-relaxed">{r.desc}</p>

                {/* Hover glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none rounded-2xl" style={{ boxShadow: `inset 0 0 0 1.5px ${r.accent}40` }} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════ CTA ══════════════════════════ */}
      <section
        className="relative overflow-hidden py-24 px-6 sm:px-10 lg:px-16 text-white text-center"
        style={{ background: 'linear-gradient(135deg,#1a2332 0%,#1e3a45 50%,#1a4a50 100%)' }}
      >
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 50%,rgba(95,196,212,0.1) 0%,transparent 70%)' }} />

        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
          className="relative z-10 max-w-3xl mx-auto"
        >
          <p className="text-[#5fc4d4] text-xs tracking-[0.45em] uppercase font-semibold mb-5" style={{ fontFamily: "'Syne',sans-serif" }}>
            Let's Build Together
          </p>
          <h2 className="font-black leading-tight mb-6" style={{ fontFamily: "'Syne',sans-serif", fontSize: 'clamp(2rem,5vw,3.5rem)' }}>
            Ready to Work Together?
          </h2>
          <p className="text-white/65 text-lg mb-12 max-w-xl mx-auto" style={{ fontWeight: 300 }}>
            Let's discuss how we can bring your vision to life with our expertise and passion.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
              href="/appointment"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-sm tracking-wide text-white"
              style={{ background: 'linear-gradient(135deg,#5fc4d4,#3aa8bb)', boxShadow: '0 8px 32px rgba(95,196,212,0.35)' }}
            >
              Start Your Project
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10h12M10 4l6 6-6 6" /></svg>
            </motion.a>
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
              href="/expertise"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-sm tracking-wide border transition-all duration-300 hover:bg-white hover:text-[#1a2332]"
              style={{ borderColor: 'rgba(255,255,255,0.25)', color: '#fff' }}
            >
              View Our Expertise
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 16L16 4M16 4H8M16 4V12" /></svg>
            </motion.a>
          </div>
        </motion.div>
      </section>
    </div>
  )
}