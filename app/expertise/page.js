'use client'

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
}

/* ── Services data ── */
const services = [
  {
    num: '01', accent: '#5fc4d4',
    title: 'Web Development',
    sub: 'Next.js · React · WordPress',
    desc: 'High-performance websites and web applications built with modern frameworks — from blazing-fast landing pages to complex multi-tenant platforms.',
    tags: ['Next.js / React', 'WordPress & CMS', 'REST & GraphQL', 'Performance'],
    img: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=640&q=80&fit=crop',
    icon: (
      <svg width="24" height="24" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="22" height="16" rx="2"/><path d="M9 25h10M14 19v6M8 10l3 3-3 3M13 13h7"/>
      </svg>
    ),
  },
  {
    num: '02', accent: '#95bf47',
    title: 'Shopify Development',
    sub: 'Shopify · Liquid · E-Commerce',
    desc: 'End-to-end Shopify stores crafted for conversion — custom themes, app integrations, and checkout flows that turn visitors into buyers.',
    tags: ['Custom Themes', 'Liquid Templating', 'App Integration', 'Checkout Optimisation'],
    img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=640&q=80&fit=crop',
    icon: (
      <svg width="24" height="24" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 7H5l-2 14h22L23 7h-4"/><path d="M10 7a4 4 0 018 0"/><circle cx="10" cy="22" r="1.5"/><circle cx="18" cy="22" r="1.5"/>
      </svg>
    ),
  },
  {
    num: '03', accent: '#f79c42',
    title: 'Digital Marketing',
    sub: 'SEO · PPC · Social Media',
    desc: 'Data-driven strategies that grow your brand, generate qualified leads, and maximise ROI across every digital channel.',
    tags: ['SEO & Content', 'Google & Meta Ads', 'Social Media', 'Analytics & Reporting'],
    img: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=640&q=80&fit=crop',
    icon: (
      <svg width="24" height="24" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="4 18 10 12 14 16 20 9 24 13"/><path d="M20 9h4v4M4 24h20"/>
      </svg>
    ),
  },
  {
    num: '04', accent: '#c47cf7',
    title: 'Graphic Designing',
    sub: 'Branding · UI/UX · Motion',
    desc: 'Visual identities and UI/UX designs that make an instant impression — from logo systems to full product design and motion graphics.',
    tags: ['Brand Identity', 'UI/UX Design', 'Motion Graphics', 'Print & Digital'],
    img: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=640&q=80&fit=crop',
    icon: (
      <svg width="24" height="24" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="14" cy="14" r="3"/><path d="M14 4a10 10 0 100 20A10 10 0 0014 4z"/><path d="M14 11V4M14 24v-7M4 14h7M17 14h7"/>
      </svg>
    ),
  },
  {
    num: '05', accent: '#5fc4d4',
    title: 'Custom Software',
    sub: 'SaaS · Automation · AI',
    desc: 'Bespoke software solutions — from internal tools and SaaS platforms to AI integrations and workflow automation that scale with your business.',
    tags: ['SaaS Development', 'AI & Automation', 'API Development', 'Cloud Deployment'],
    img: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=640&q=80&fit=crop',
    icon: (
      <svg width="24" height="24" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="8" width="22" height="14" rx="2"/><path d="M9 8V6a2 2 0 012-2h6a2 2 0 012 2v2M11 15l2 2 4-4"/>
      </svg>
    ),
  },
]

/* ── Animated counter ── */
function Counter({ target, suffix = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true
        const t0 = performance.now()
        const tick = (now) => {
          const p = Math.min((now - t0) / 1600, 1)
          const ease = 1 - Math.pow(1 - p, 4)
          setCount(Math.floor(ease * target))
          if (p < 1) requestAnimationFrame(tick)
          else setCount(target)
        }
        requestAnimationFrame(tick)
      }
    }, { threshold: 0.4 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [target])
  return <span ref={ref}>{count}{suffix}</span>
}

/* ── Tilt card ── */
function TiltCard({ children, className = '', style = {} }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rX = useSpring(useTransform(y, [-0.5, 0.5], [7, -7]), { stiffness: 280, damping: 28 })
  const rY = useSpring(useTransform(x, [-0.5, 0.5], [-7, 7]), { stiffness: 280, damping: 28 })
  return (
    <motion.div
      ref={ref}
      onMouseMove={e => {
        const r = ref.current.getBoundingClientRect()
        x.set((e.clientX - r.left) / r.width - 0.5)
        y.set((e.clientY - r.top) / r.height - 0.5)
      }}
      onMouseLeave={() => { x.set(0); y.set(0) }}
      style={{ rotateX: rX, rotateY: rY, transformStyle: 'preserve-3d', ...style }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* ── Main ── */
export default function ExpertisePage() {
  return (
    /* No margin-left — SideNav floats transparently over content, same as About page */
    <div className="text-[#1a2332]">

      {/* ══════════════ HERO ══════════════
          Dark section → SideNav auto-detects as dark → stays white ✓ */}
      <section
        className="relative overflow-hidden flex items-end"
        style={{ minHeight: '68vh' }}
      >
        {/* Unsplash bg */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&q=85&fit=crop"
            alt="Technology background"
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.28) saturate(1.3)' }}
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,rgba(13,27,42,0.25) 0%,rgba(13,27,42,0.6) 50%,rgba(13,27,42,0.97) 100%)' }} />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 60% at 15% 60%,rgba(95,196,212,0.14) 0%,transparent 55%)' }} />
        </div>

        {/* Grid texture */}
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(95,196,212,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(95,196,212,0.04) 1px,transparent 1px)', backgroundSize: '72px 72px' }} />

        {/* Decorative circles — inside overflow-hidden so they can't spill */}
        <div className="absolute right-[8%] top-[20%] w-40 h-40 rounded-full border border-[#5fc4d4]/15 exp-float exp-spin-slow hidden lg:block" />
        <div className="absolute right-[18%] top-[35%] w-20 h-20 rounded-full border border-[#5fc4d4]/08 exp-float hidden lg:block" style={{ animationDelay: '1.5s' }} />

        {/* Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pb-14 pt-28 lg:pt-32">
          <div className="max-w-3xl">
            <motion.p variants={fadeUp} initial="hidden" animate="show"
              className="text-[#5fc4d4] text-xs tracking-[0.45em] uppercase font-semibold mb-5 flex items-center gap-3"
              style={{ fontFamily: "'Syne',sans-serif" }}
            >
              <span className="inline-block w-8 h-px bg-[#5fc4d4]" />
              What We Do Best
            </motion.p>

            <motion.h1 variants={fadeUp} initial="hidden" animate="show" custom={1}
              className="font-black text-white leading-none mb-6 exp-shimmer-text"
              style={{ fontFamily: "'Syne',sans-serif", fontSize: 'clamp(2.8rem,7vw,5.5rem)' }}
            >
              Our Expertise
            </motion.h1>

            <motion.p variants={fadeUp} initial="hidden" animate="show" custom={2}
              className="text-white/60 text-base md:text-lg leading-relaxed max-w-xl mb-10"
              style={{ fontWeight: 300 }}
            >
              From pixel-perfect interfaces to intelligent backends — we build digital experiences that perform, convert, and last.
            </motion.p>

            {/* Stats */}
            <motion.div variants={fadeUp} initial="hidden" animate="show" custom={3}
              className="flex flex-wrap gap-8"
            >
              {[['150+','Projects'],['5+','Years'],['98%','Satisfaction']].map(([v, l]) => (
                <div key={l}>
                  <p className="font-black text-white text-2xl leading-none" style={{ fontFamily: "'Syne',sans-serif" }}>{v}</p>
                  <p className="text-white/40 text-xs tracking-widest uppercase mt-0.5">{l}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Bottom teal line */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px]" style={{ background: 'linear-gradient(90deg,#5fc4d4,transparent 50%)' }} />
      </section>

      {/* ══════════════ SERVICES ══════════════
          Light section → SideNav auto-detects → turns dark ✓ */}
      <section
        className="relative overflow-hidden py-20 md:py-28 px-6 sm:px-10 lg:px-16"
        style={{ background: 'linear-gradient(160deg,#f7f9fb 0%,#edf4f7 40%,#f2f8fa 100%)' }}
      >
        {/* Contained orb — safe inside overflow-hidden */}
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle,rgba(95,196,212,0.08) 0%,transparent 70%)', transform: 'translate(40%,-40%)' }} />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mb-14">
            <p className="text-[#5fc4d4] text-xs tracking-[0.45em] uppercase font-semibold mb-3 flex items-center gap-3" style={{ fontFamily: "'Syne',sans-serif" }}>
              <span className="inline-block w-8 h-px bg-[#5fc4d4]" />
              Services
            </p>
            <h2 className="font-black text-[#1a2332] leading-tight" style={{ fontFamily: "'Syne',sans-serif", fontSize: 'clamp(1.8rem,4vw,3rem)' }}>
              What We Deliver
            </h2>
          </motion.div>

          {/* Grid: 1 col mobile → 2 col tablet → 3 col desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <motion.div key={s.num} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i} style={{ perspective: 1000 }}>
                <TiltCard
                  className="exp-card group relative rounded-2xl overflow-hidden cursor-pointer h-full flex flex-col"
                  style={{ background: '#fff', boxShadow: '0 4px 24px rgba(26,35,50,0.07)', border: '1px solid rgba(26,35,50,0.07)' }}
                >
                  {/* Hover glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl" style={{ boxShadow: `inset 0 0 0 1.5px ${s.accent}50`, background: `radial-gradient(ellipse 80% 50% at 50% 0%,${s.accent}0d 0%,transparent 65%)` }} />

                  {/* Top accent bar */}
                  <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: `linear-gradient(90deg,${s.accent},${s.accent}55)` }} />

                  {/* Image */}
                  <div className="relative overflow-hidden flex-shrink-0" style={{ height: '170px' }}>
                    <img src={s.img} alt={s.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" style={{ filter: 'brightness(0.85) saturate(1.1)' }} loading="lazy" />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,transparent 30%,rgba(26,35,50,0.65) 100%)' }} />
                    <span className="absolute top-3 left-3 font-black text-xs tracking-widest px-2.5 py-1 rounded-full" style={{ fontFamily: "'Syne',sans-serif", background: 'rgba(26,35,50,0.75)', color: s.accent, border: `1px solid ${s.accent}45`, backdropFilter: 'blur(6px)' }}>
                      {s.num}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-5 flex flex-col gap-3 flex-1">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110" style={{ background: `${s.accent}18`, color: s.accent }}>
                        {s.icon}
                      </div>
                      <div>
                        <h3 className="font-black text-[#1a2332] leading-tight" style={{ fontFamily: "'Syne',sans-serif", fontSize: '1.05rem' }}>{s.title}</h3>
                        <p className="text-[10px] tracking-widest uppercase mt-0.5" style={{ color: s.accent }}>{s.sub}</p>
                      </div>
                    </div>

                    <p className="text-[#64748b] text-sm leading-relaxed">{s.desc}</p>

                    <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
                      {s.tags.map(t => (
                        <span key={t} className="exp-pill text-[11px] px-2.5 py-1 rounded-full font-medium" style={{ background: `${s.accent}12`, color: s.accent, border: `1px solid ${s.accent}28` }}>
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-semibold mt-1 group-hover:gap-3 transition-all duration-300" style={{ color: s.accent }}>
                      Learn more
                      <svg className="exp-service-arrow" width="13" height="13" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 16L16 4M16 4H8M16 4V12"/>
                      </svg>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ PROCESS ══════════════
          Dark section → SideNav stays white ✓ */}
      <section
        className="relative overflow-hidden py-20 px-6 sm:px-10 lg:px-16"
        style={{ background: 'linear-gradient(135deg,#1a2332 0%,#1e3a45 50%,#1a4a50 100%)' }}
      >
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg,transparent,#5fc4d4,transparent)' }} />

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-14">
            <p className="text-[#5fc4d4] text-xs tracking-[0.45em] uppercase font-semibold mb-3" style={{ fontFamily: "'Syne',sans-serif" }}>How It Works</p>
            <h2 className="font-black text-white" style={{ fontFamily: "'Syne',sans-serif", fontSize: 'clamp(1.8rem,4vw,2.8rem)' }}>Our Process</h2>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Discovery', desc: 'We deep-dive into your goals, users and landscape to define a clear direction.' },
              { step: '02', title: 'Strategy',  desc: 'A precise roadmap with milestones, tech choices, and measurable KPIs.' },
              { step: '03', title: 'Build',     desc: 'Agile sprints with weekly demos keep you in the loop at every stage.' },
              { step: '04', title: 'Launch',    desc: 'Rigorous QA, deployment, and ongoing support for a smooth sail.' },
            ].map((p, i) => (
              <motion.div key={p.step} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i}
                className="flex flex-col items-center text-center group"
              >
                <div className="relative mb-5">
                  <div className="w-16 h-16 rounded-full border-2 flex items-center justify-center transition-colors duration-300 group-hover:border-[#5fc4d4] group-hover:bg-[#5fc4d4]/10" style={{ borderColor: 'rgba(95,196,212,0.35)', background: 'rgba(95,196,212,0.05)' }}>
                    <span className="font-black text-xl" style={{ fontFamily: "'Syne',sans-serif", color: '#5fc4d4' }}>{p.step}</span>
                  </div>
                  <div className="absolute inset-0 rounded-full animate-ping opacity-10" style={{ border: '2px solid #5fc4d4', animationDuration: `${2.5 + i * 0.4}s` }} />
                </div>
                <h3 className="font-bold text-white text-base mb-2" style={{ fontFamily: "'Syne',sans-serif" }}>{p.title}</h3>
                <p className="text-white/45 text-xs leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg,transparent,#5fc4d4,transparent)' }} />
      </section>

      {/* ══════════════ CTA ══════════════
          White bg → SideNav auto-detects → turns dark ✓ */}
      <section
        className="relative overflow-hidden py-24 px-6 sm:px-10 lg:px-16 bg-white"
      >
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%,rgba(95,196,212,0.07) 0%,transparent 70%)' }} />

        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
          className="relative z-10 max-w-3xl mx-auto text-center"
        >
          <p className="text-[#5fc4d4] text-xs tracking-[0.45em] uppercase font-semibold mb-5" style={{ fontFamily: "'Syne',sans-serif" }}>
            Let's Build Together
          </p>
          <h2 className="font-black text-[#1a2332] leading-tight mb-6" style={{ fontFamily: "'Syne',sans-serif", fontSize: 'clamp(2rem,5vw,3.5rem)' }}>
            Have a Project in Mind?
          </h2>
          <p className="text-[#64748b] text-lg mb-12 max-w-xl mx-auto leading-relaxed" style={{ fontWeight: 300 }}>
            Let's discuss how we can bring your vision to life with the right mix of design, technology, and strategy.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
              href="/appointment"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-sm tracking-wide text-white"
              style={{ background: 'linear-gradient(135deg,#5fc4d4,#3aa8bb)', boxShadow: '0 8px 32px rgba(95,196,212,0.35)' }}
            >
              Book an Appointment
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10h12M10 4l6 6-6 6"/></svg>
            </motion.a>
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
              href="/portfolio"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-sm tracking-wide"
              style={{ border: '2px solid #1a2332', color: '#1a2332' }}
            >
              View Portfolio
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 16L16 4M16 4H8M16 4V12"/></svg>
            </motion.a>
          </div>
        </motion.div>
      </section>
    </div>
  )
}