'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

/* ─── Data ──────────────────────────────────────────────────────────── */
const aboutStats = [
  { value: 150, suffix: '+', label: 'Projects Completed', desc: 'Delivered on time, every time' },
  { value: 70, suffix: '%', label: 'Client Retention Rate', desc: 'Long-term partnerships we cherish' },
  { value: 5, suffix: '+', label: 'Years Experience', desc: 'Decade-long industry expertise' },
  { value: 200, suffix: '+', label: 'Resources', desc: 'Skilled professionals ready to build' },
]

const consultingStats = [
  { value: 98, suffix: '%', label: 'Satisfaction Score', desc: 'Clients who recommend us' },
  { value: 3, suffix: 'x', label: 'Avg. ROI Delivered', desc: 'Return on digital investment' },
  { value: 48, suffix: 'h', label: 'Response Guarantee', desc: 'We never leave you waiting' },
  { value: 200, suffix: '+', label: 'Brands Transformed', desc: 'From startups to enterprises' },
]

const services = [
  { icon: '⚡', title: 'Web Development', detail: 'Next.js · Shopify · WordPress' },
  { icon: '📈', title: 'Digital Marketing', detail: 'SEO · PPC · Social Media' },
  { icon: '🤖', title: 'AI Integration', detail: 'Automation · LLMs · Analytics' },
  { icon: '🎨', title: 'Brand & Design', detail: 'UI/UX · Identity · Motion' },
]

/* ─── Animated Counter ──────────────────────────────────────────────── */
function Counter({ value, suffix }) {
  const [display, setDisplay] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })

  useEffect(() => {
    if (!inView) return
    let current = 0
    const duration = 1800
    const step = 16
    const increment = value / (duration / step)
    const timer = setInterval(() => {
      current += increment
      if (current >= value) { setDisplay(value); clearInterval(timer) }
      else setDisplay(Math.floor(current))
    }, step)
    return () => clearInterval(timer)
  }, [inView, value])

  return <span ref={ref} className="tabular-nums">{display}{suffix}</span>
}

/* ─── Stat Card — desktop ───────────────────────────────────────────── */
function StatCard({ stat, index, accent = '#5fc4d4', dark = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="group relative overflow-hidden rounded-2xl p-6"
      style={{
        background: dark ? 'rgba(255,255,255,0.04)' : 'rgba(95,196,212,0.05)',
        border: dark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(95,196,212,0.15)',
      }}
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
        style={{ background: `radial-gradient(circle at 50% 0%, ${accent}18 0%, transparent 70%)` }} />
      <p className="font-black leading-none mb-1 tracking-tight"
        style={{ fontSize: 'clamp(2rem,3.5vw,3rem)', color: dark ? '#ffffff' : '#1a2332' }}>
        <Counter value={stat.value} suffix={stat.suffix} />
      </p>
      <p className="font-bold text-sm mb-1" style={{ color: accent }}>{stat.label}</p>
      <p className="text-xs leading-relaxed opacity-60" style={{ color: dark ? '#ffffff' : '#1a2332' }}>{stat.desc}</p>
    </motion.div>
  )
}

/* ─── Stat Card — mobile ────────────────────────────────────────────── */
function MobileStatCard({ stat, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className="rounded-2xl p-4"
      style={{
        background: '#ffffff',
        border: '1px solid rgba(95,196,212,0.2)',
        boxShadow: '0 2px 16px rgba(26,35,50,0.06)',
      }}
    >
      <p className="font-black leading-none mb-1" style={{ fontSize: '1.7rem', color: '#1a2332' }}>
        <Counter value={stat.value} suffix={stat.suffix} />
      </p>
      <p className="font-bold text-xs mb-1" style={{ color: '#5fc4d4' }}>{stat.label}</p>
      <p className="text-[11px] leading-snug" style={{ color: '#64748b' }}>{stat.desc}</p>
    </motion.div>
  )
}

/* ─── Desktop horizontal scroll ────────────────────────────────────── */
function DesktopSection() {
  const containerRef = useRef(null)
  const trackRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    const track = trackRef.current
    if (!container || !track) return

    const ctx = gsap.context(() => {
      gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: () => `+=${track.scrollWidth - window.innerWidth}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })
    }, container)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef} className="hidden lg:block overflow-hidden">
      <div ref={trackRef} className="flex will-change-transform" style={{ height: '100vh' }}>

        {/* Panel 1 */}
        <div className="flex-shrink-0 flex items-center justify-center bg-white" style={{ width: '100vw', height: '100vh' }}>
          <div className="text-center select-none">
            <p className="text-[#5fc4d4] text-sm tracking-[0.4em] uppercase mb-4 font-light">Scroll to explore</p>
            <h2 className="font-black uppercase leading-none text-[#1a2332]" style={{ fontSize: 'clamp(4rem,10vw,9rem)' }}>WHY</h2>
            <h2 className="font-black uppercase leading-none text-[#5fc4d4]" style={{ fontSize: 'clamp(4rem,10vw,9rem)' }}>CHOOSE</h2>
            <h2 className="font-black uppercase leading-none text-[#1a2332]" style={{ fontSize: 'clamp(4rem,10vw,9rem)' }}>US</h2>
            <motion.div className="mt-10 flex justify-center" animate={{ x: [0, 16, 0] }} transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}>
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <path d="M8 24h32M28 14l12 10-12 10" stroke="#5fc4d4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.div>
          </div>
        </div>

        {/* Panel 2: ABOUT US */}
        <div className="flex-shrink-0 flex items-center border-l border-gray-100 px-20 relative overflow-hidden"
          style={{ width: '100vw', height: '100vh', background: '#ffffff' }}>
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(95,196,212,0.07) 0%, transparent 70%)' }} />
          <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(95,196,212,0.04) 0%, transparent 70%)' }} />
          <div className="max-w-6xl mx-auto w-full relative z-10">
            <div className="flex items-end justify-between mb-14">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                <p className="text-[#5fc4d4] text-xs tracking-[0.4em] uppercase mb-3 font-light">Who We Are</p>
                <h2 className="font-black uppercase text-[#1a2332] leading-none" style={{ fontSize: 'clamp(2.5rem,5.5vw,4.5rem)' }}>
                  ABOUT <span className="text-[#5fc4d4]">US</span>
                </h2>
              </motion.div>
              <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="flex gap-3">
                {['FACEBOOK', 'INSTAGRAM', 'LINKEDIN'].map((s) => (
                  <motion.a key={s} href="#" whileHover={{ scale: 1.05, backgroundColor: '#5fc4d4', borderColor: '#5fc4d4' }}
                    className="px-5 py-2 rounded-full border-2 border-[#1a2332] text-[#1a2332] text-xs font-bold tracking-widest transition-all duration-300 hover:text-white">
                    {s}
                  </motion.a>
                ))}
              </motion.div>
            </div>
            <div className="grid grid-cols-2 gap-16 items-start">
              <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
                <p className="text-gray-500 text-base leading-relaxed mb-10">
                  Founded in 2021, BrixoTec transforms businesses through innovative technology. Over twelve years we've grown from a small dev shop to a full-spectrum digital partner — combining web engineering, AI, and brand strategy under one roof.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {services.map((svc, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 + i * 0.08 }}
                      className="flex items-center gap-3 rounded-xl px-4 py-3"
                      style={{ background: 'rgba(95,196,212,0.05)', border: '1px solid rgba(95,196,212,0.15)' }}>
                      <span className="text-xl">{svc.icon}</span>
                      <div>
                        <p className="text-[#1a2332] text-xs font-bold">{svc.title}</p>
                        <p className="text-gray-400 text-[10px]">{svc.detail}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
                className="grid grid-cols-2 gap-4">
                {aboutStats.map((s, i) => <StatCard key={i} stat={s} index={i} />)}
              </motion.div>
            </div>
          </div>
        </div>

        {/* Panel 3: CONSULTING */}
        <div className="flex-shrink-0 flex items-center border-l border-white/5 px-20 relative overflow-hidden"
          style={{ width: '100vw', height: '100vh', background: '#f7f9fb' }}>
          <div className="absolute top-0 right-0 w-[45%] h-full pointer-events-none"
            style={{ background: 'linear-gradient(135deg, transparent 0%, rgba(95,196,212,0.06) 100%)' }} />
          <div className="max-w-6xl mx-auto w-full grid grid-cols-2 gap-20 items-center relative z-10">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}>
              <div className="flex items-start gap-5 mb-10 p-6 rounded-2xl"
                style={{ background: '#ffffff', boxShadow: '0 4px 40px rgba(26,35,50,0.08)', border: '1px solid rgba(95,196,212,0.12)' }}>
                <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg,#5fc4d4,#3aa8bb)' }}>
                  <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[#5fc4d4] text-[10px] tracking-[0.35em] uppercase font-bold mb-1">What We Offer</p>
                  <h3 className="font-black uppercase text-[#1a2332] text-2xl tracking-widest mb-2">CONSULTING</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">We build clear digital roadmaps that turn technology investment into measurable growth — from strategy to execution to scale.</p>
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { step: '01', title: 'Discovery & Audit', color: '#5fc4d4' },
                  { step: '02', title: 'Strategy & Roadmap', color: '#4ab4c5' },
                  { step: '03', title: 'Build & Launch', color: '#3aa8bb' },
                  { step: '04', title: 'Optimise & Scale', color: '#2a9cb2' },
                ].map((p, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-4 rounded-xl px-5 py-3 group hover:shadow-md transition-shadow"
                    style={{ background: '#ffffff', border: '1px solid #eef1f4' }}>
                    <span className="font-black text-2xl" style={{ color: p.color, minWidth: 36 }}>{p.step}</span>
                    <div className="w-px h-8 bg-gray-100" />
                    <span className="font-bold text-[#1a2332] text-sm tracking-wide">{p.title}</span>
                    <span className="ml-auto text-[#5fc4d4] opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}>
              <div className="mb-8">
                <p className="text-[#5fc4d4] text-xs tracking-[0.4em] uppercase mb-2 font-light">By The Numbers</p>
                <h2 className="font-black uppercase text-[#1a2332] leading-none" style={{ fontSize: 'clamp(2rem,4vw,3.5rem)' }}>
                  PROVEN<br /><span className="text-[#5fc4d4]">RESULTS</span>
                </h2>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {consultingStats.map((s, i) => <StatCard key={i} stat={s} index={i} />)}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Panel 4: CTA */}
        <div className="flex-shrink-0 flex items-center justify-center bg-white border-l border-gray-100" style={{ width: '100vw', height: '100vh' }}>
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center px-10">
            <p className="text-gray-400 text-xl mb-3 font-light">Have you a project in mind?</p>
            <h2 className="font-black uppercase text-[#1a2332] leading-none mb-16" style={{ fontSize: 'clamp(2rem,6vw,5.5rem)' }}>
              LET'S MAKE SOMETHING<br />GREAT TOGETHER!
            </h2>
            <Link href="/appointment">
              <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center rounded-full bg-[#5fc4d4] text-white font-bold text-xl text-center leading-snug shadow-2xl hover:bg-[#4ab4c5] transition-colors duration-300"
                style={{ width: '176px', height: '176px' }}>
                Connect<br />With Us
              </motion.div>
            </Link>
          </motion.div>
        </div>

      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════════════
   MOBILE SECTION — NO GSAP PIN
   
   PROBLEM: GSAP pin: true on mobile creates pinSpacer elements that
   push subsequent sections (Process, ProjectShowcase) causing:
   - Overlap between Process and ProjectShowcase  
   - Black screen gap between sections
   - ProjectShowcase not working during overlap
   
   SOLUTION: Remove GSAP horizontal scroll on mobile completely.
   Use normal vertical scroll with each panel as a full-height section.
   This eliminates all pinSpacer conflicts with sibling sections.
═══════════════════════════════════════════════════════════════════════ */

function MobileSection() {
  return (
    <div className="lg:hidden">

      {/* ── Panel 1: WHY CHOOSE US ── */}
      <div
        className="flex flex-col items-center justify-center bg-white"
        style={{ minHeight: '100svh' }}
      >
        <p className="text-[#5fc4d4] text-[11px] tracking-[0.4em] uppercase mb-6 font-light">Scroll to explore</p>
        <h2 className="font-black uppercase leading-[0.88] text-[#1a2332]" style={{ fontSize: '21vw' }}>WHY</h2>
        <h2 className="font-black uppercase leading-[0.88] text-[#5fc4d4]" style={{ fontSize: '21vw' }}>CHOOSE</h2>
        <h2 className="font-black uppercase leading-[0.88] text-[#1a2332]" style={{ fontSize: '21vw' }}>US</h2>
        <motion.div className="mt-8" animate={{ y: [0, 8, 0] }} transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}>
          <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
            <path d="M24 8v32M14 28l10 12 10-12" stroke="#5fc4d4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>
      </div>

      {/* ── Panel 2: ABOUT US ── */}
      <div
        className="relative bg-white border-t border-gray-100 overflow-hidden"
        style={{ padding: '3rem 1.5rem' }}
      >
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(95,196,212,0.08) 0%, transparent 65%)' }} />

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <p className="text-[#5fc4d4] text-[10px] tracking-[0.45em] uppercase font-medium mb-1.5">Who We Are</p>
          <h2 className="font-black uppercase leading-none text-[#1a2332]" style={{ fontSize: 'clamp(2rem,10vw,3rem)' }}>
            ABOUT <span className="text-[#5fc4d4]">US</span>
          </h2>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-gray-500 text-sm leading-relaxed mb-5"
        >
          Founded in 2021, BrixoTec transforms businesses through innovative technology. We've grown into a full-spectrum digital partner — combining web engineering, AI, and brand strategy under one roof.
        </motion.p>

        {/* Social pills */}
        <div className="flex flex-wrap gap-2 mb-6">
          {['FACEBOOK', 'INSTAGRAM', 'LINKEDIN'].map((s) => (
            <a key={s} href="#"
              className="px-3 py-1.5 rounded-full border-2 border-[#1a2332] text-[#1a2332] text-[10px] font-bold tracking-widest hover:bg-[#5fc4d4] hover:border-[#5fc4d4] hover:text-white transition-all duration-300">
              {s}
            </a>
          ))}
        </div>

        {/* Service cards — 2 col */}
        <div className="grid grid-cols-2 gap-2.5 mb-8">
          {services.map((svc, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="flex items-start gap-2.5 rounded-2xl p-3.5"
              style={{ background: 'rgba(95,196,212,0.06)', border: '1px solid rgba(95,196,212,0.18)' }}>
              <span className="text-lg flex-shrink-0">{svc.icon}</span>
              <div>
                <p className="text-[#1a2332] text-xs font-bold leading-tight mb-0.5">{svc.title}</p>
                <p className="text-gray-400 text-[10px] leading-snug">{svc.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats — 2 col */}
        <div className="grid grid-cols-2 gap-3">
          {aboutStats.map((s, i) => <MobileStatCard key={i} stat={s} index={i} />)}
        </div>
      </div>

      {/* ── Panel 3: CONSULTING ── */}
      <div
        className="relative border-t border-gray-100 overflow-hidden"
        style={{ background: '#f7f9fb', padding: '3rem 1.5rem' }}
      >
        <div className="absolute top-0 right-0 w-1/2 h-full pointer-events-none"
          style={{ background: 'linear-gradient(135deg, transparent 0%, rgba(95,196,212,0.07) 100%)' }} />

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-6 relative z-10"
        >
          <p className="text-[#5fc4d4] text-[10px] tracking-[0.45em] uppercase font-medium mb-1.5">What We Offer</p>
          <h2 className="font-black uppercase leading-none text-[#1a2332]" style={{ fontSize: 'clamp(2rem,10vw,3rem)' }}>
            CONSULTING
          </h2>
        </motion.div>

        {/* Desc card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex items-start gap-3 p-4 rounded-2xl mb-5 relative z-10"
          style={{ background: '#ffffff', boxShadow: '0 4px 20px rgba(26,35,50,0.07)', border: '1px solid rgba(95,196,212,0.15)' }}
        >
          <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'linear-gradient(135deg,#5fc4d4,#3aa8bb)' }}>
            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed">
            Clear digital roadmaps that turn technology investment into measurable growth — strategy to execution to scale.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="space-y-2.5 mb-8 relative z-10">
          {[
            { step: '01', title: 'Discovery & Audit', color: '#5fc4d4' },
            { step: '02', title: 'Strategy & Roadmap', color: '#4ab4c5' },
            { step: '03', title: 'Build & Launch', color: '#3aa8bb' },
            { step: '04', title: 'Optimise & Scale', color: '#2a9cb2' },
          ].map((p, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="flex items-center gap-3 rounded-2xl px-4 py-3"
              style={{ background: '#ffffff', border: '1px solid #eaecef', boxShadow: '0 2px 8px rgba(26,35,50,0.04)' }}>
              <span className="font-black text-lg" style={{ color: p.color, minWidth: 28 }}>{p.step}</span>
              <div className="w-px h-5 bg-gray-100 flex-shrink-0" />
              <span className="font-semibold text-[#1a2332] text-xs tracking-wide">{p.title}</span>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <div className="relative z-10">
          <div className="mb-4">
            <p className="text-[#5fc4d4] text-[10px] tracking-[0.45em] uppercase font-medium mb-1">By The Numbers</p>
            <h3 className="font-black uppercase leading-none text-[#1a2332] mb-4" style={{ fontSize: 'clamp(1.5rem,8vw,2.2rem)' }}>
              PROVEN<br /><span className="text-[#5fc4d4]">RESULTS</span>
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {consultingStats.map((s, i) => <MobileStatCard key={i} stat={s} index={i} />)}
          </div>
        </div>
      </div>

      {/* ── Panel 4: CTA ── */}
      <div
        className="flex flex-col items-center justify-center bg-white border-t border-gray-100"
        style={{ minHeight: '80svh', padding: '4rem 2rem' }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="text-gray-400 text-sm mb-3 font-light tracking-wide">Have you a project in mind?</p>
          <h2 className="font-black uppercase text-[#1a2332] leading-tight mb-12"
            style={{ fontSize: 'clamp(1.5rem,7.5vw,2.6rem)' }}>
            LET'S MAKE SOMETHING<br />GREAT TOGETHER!
          </h2>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center rounded-full bg-[#5fc4d4] text-white font-bold text-base text-center leading-snug shadow-xl hover:bg-[#4ab4c5] transition-colors duration-300"
            style={{ width: '140px', height: '140px' }}>
            Connect<br />With Us
          </motion.a>
        </motion.div>
      </div>

    </div>
  )
}

/* ─── Export ────────────────────────────────────────────────────────── */
export default function WhyChooseUs() {
  return (
    <section id="why-choose-us">
      <DesktopSection />
      <MobileSection />
    </section>
  )
}