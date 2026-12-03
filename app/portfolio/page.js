'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import {
  Calendar, Star, Award, Code2,
  ChevronRight, Layers, Globe, Smartphone,
  Brain, BarChart2, ArrowRight, Shield, Zap, Heart, Search, X
} from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
}

// Decorative element - uses translate to move, so parent MUST have overflow-hidden
const Orb = ({ style }) => (
  <div
    className="absolute rounded-full pointer-events-none"
    style={{ background: 'radial-gradient(circle, rgba(95,196,212,0.12) 0%, transparent 70%)', ...style }}
  />
)

const projects = [
  {
    id: 1,
    title: 'NexaShop – E-Commerce Platform',
    category: 'Web Development',
    summary: 'A full-featured online retail platform with real-time inventory, multi-vendor support, and a frictionless checkout flow designed for high conversion.',
    description: "NexaShop was conceptualised to solve common pain points in online retail: slow load times, clunky checkout, and poor mobile experience. The architecture leverages Next.js server components for sub-second page loads, Stripe for secure payments, and a custom headless CMS for merchandise managers who aren't technical. The design language is clean and conversion-focused, with micro-animations that guide users naturally through the funnel.",
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=900&q=80&fit=crop',
    tags: ['Next.js', 'Node.js', 'MongoDB', 'Stripe', 'Tailwind'],
    accentColor: '#5fc4d4',
    year: '2024',
    scope: 'Full-Stack',
    duration: '12 weeks',
    highlights: ['Sub-second page loads via SSR', 'Multi-vendor marketplace logic', 'Stripe + wallet integrations', 'Admin analytics dashboard'],
    featured: true,
  },
  {
    id: 2,
    title: 'MediLink – Patient Portal',
    category: 'Web Development',
    summary: 'A HIPAA-ready patient management system with appointment booking, teleconsultation, and real-time notifications for clinics and hospitals.',
    description: 'MediLink addresses the fragmented experience patients face when managing their healthcare online. Built on Vue.js with a Python/FastAPI backend, it connects patients, doctors, and admin staff in one unified interface. Real-time notifications via WebSockets keep all parties in sync, while role-based access ensures data privacy at every layer.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=80&fit=crop',
    tags: ['Vue.js', 'Python', 'PostgreSQL', 'WebSockets', 'AWS'],
    accentColor: '#7c6af7',
    year: '2024',
    scope: 'Full-Stack',
    duration: '16 weeks',
    highlights: ['Role-based access control', 'Real-time appointment updates', 'Teleconsult video rooms', 'Audit-log for compliance'],
    featured: true,
  },
  {
    id: 3,
    title: 'VaultPay – Mobile Banking',
    category: 'Mobile',
    summary: 'A sleek mobile banking app with biometric login, instant transfers, and spending analytics — built for a fintech startup targeting Gen-Z users.',
    description: 'VaultPay was designed mobile-first from day one. The React Native codebase shares business logic across iOS and Android while delivering fully native gesture interactions. Biometric auth, push notifications for every transaction, and a colour-coded budget tracker give users a transparent, engaging relationship with their money.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=900&q=80&fit=crop',
    tags: ['React Native', 'TypeScript', 'Firebase', 'Plaid API'],
    accentColor: '#f79c42',
    year: '2023',
    scope: 'Mobile',
    duration: '14 weeks',
    highlights: ['Biometric & PIN authentication', 'Instant P2P transfers', 'Spending category analytics', 'Dark-mode first UI'],
  },
  {
    id: 4,
    title: 'Cognify – AI Content Suite',
    category: 'AI/ML',
    summary: 'An AI-powered writing and content generation platform with multi-language NLP, tone adjustment, and brand voice training.',
    description: 'Cognify gives marketing teams the power of large language models without the prompt-engineering overhead. Users define their brand voice once; Cognify applies it across blog posts, ad copy, email sequences, and social captions. Fine-tuning pipelines let enterprise clients train on proprietary data for maximum accuracy.',
    image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=900&q=80&fit=crop',
    tags: ['Python', 'OpenAI', 'React', 'FastAPI', 'Pinecone'],
    accentColor: '#4cd97b',
    year: '2024',
    scope: 'AI Platform',
    duration: '20 weeks',
    highlights: ['Custom brand-voice training', '15+ language support', 'RAG-based knowledge base', 'Usage & cost analytics'],
  },
  {
    id: 5,
    title: 'EstateIQ – Property Platform',
    category: 'Web Development',
    summary: 'A real estate listing platform with interactive map search, virtual tours, and an AI price-estimation engine for buyers and agents.',
    description: 'EstateIQ merges rich property data with an intuitive search experience. Mapbox-powered polygon search lets users draw their ideal neighbourhood; 360° virtual tours reduce unnecessary viewings; and the ML price estimator — trained on historical sales — gives buyers confidence before they ever talk to an agent.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=900&q=80&fit=crop',
    tags: ['Next.js', 'Mapbox', 'Prisma', 'PostgreSQL', 'Python ML'],
    accentColor: '#5fc4d4',
    year: '2023',
    scope: 'Full-Stack',
    duration: '18 weeks',
    highlights: ['Polygon map search', '360° virtual tours', 'AI price estimator', 'Agent CRM dashboard'],
  },
  {
    id: 6,
    title: 'Pulse – Social Analytics',
    category: 'Dashboard',
    summary: 'A unified social media analytics dashboard with real-time D3 visualisations, competitor benchmarking, and AI-generated weekly reports.',
    description: 'Pulse consolidates data from 6 platforms into a single, beautiful dashboard. D3.js powers live chart updates; the competitor module pulls public data to benchmark performance; and the AI report engine transforms raw numbers into plain-English insights executives can act on immediately.',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=900&q=80&fit=crop',
    tags: ['Angular', 'D3.js', 'Node.js', 'MongoDB', 'OpenAI'],
    accentColor: '#e05252',
    year: '2023',
    scope: 'Data & Analytics',
    duration: '10 weeks',
    highlights: ['6-platform data unification', 'Real-time D3 charts', 'Competitor benchmarking', 'AI narrative reports'],
  },
]

const stats = [
  { label: 'Projects Designed', value: '150+', icon: Code2 },
  { label: 'Industries Covered', value: '12+', icon: Layers },
  { label: 'Years Experience', value: '5+', icon: Award },
  { label: 'Technologies', value: '25+', icon: Star },
]

const trustPillars = [
  { icon: Shield, title: 'Security First', body: 'Every project is built with OWASP best practices, role-based access, and encrypted data at rest and in transit.' },
  { icon: Zap, title: 'Performance Obsessed', body: 'We optimise for real-world speed — Core Web Vitals, lazy loading, and edge caching are non-negotiable defaults.' },
  { icon: Heart, title: 'Client-Centric Process', body: 'Weekly demos, transparent task boards, and direct communication ensure you\'re never left in the dark.' },
]

export default function Portfolio() {
  const [activeProject, setActiveProject] = useState(null)

  const featured = projects.filter(p => p.featured)
  const rest = projects.filter(p => !p.featured)
  const modal = projects.find(p => p.id === activeProject)

  return (
    <div className="text-[#0d1b2a]">
      <style>{`
        .card-lift { transition: transform 0.35s cubic-bezier(0.22,1,0.36,1), box-shadow 0.35s ease; }
        .card-lift:hover { transform: translateY(-8px); box-shadow: 0 24px 60px rgba(0,0,0,0.18); }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0d1b2a; }
        ::-webkit-scrollbar-thumb { background: #5fc4d4; border-radius: 3px; }
      `}</style>

      {/* ── HERO ── */}
      <section data-nav="dark" className="relative overflow-hidden flex items-end" style={{ minHeight: '68vh' }}>
        {/* Unsplash background */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1537432376769-00f5c2f4c8d2?w=1600&q=85&fit=crop"
            alt="Portfolio background"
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
              Our Work
            </motion.p>

            <motion.h1 variants={fadeUp} initial="hidden" animate="show" custom={1}
              className="font-black text-white leading-none mb-6 exp-shimmer-text"
              style={{ fontFamily: "'Syne',sans-serif", fontSize: 'clamp(2.8rem,7vw,5.5rem)' }}
            >
              Built to Impress.<br />Designed to Perform.
            </motion.h1>

            <motion.p variants={fadeUp} initial="hidden" animate="show" custom={2}
              className="text-white/60 text-base md:text-lg leading-relaxed max-w-xl mb-10"
              style={{ fontWeight: 300 }}
            >
              A curated showcase of the products, platforms, and experiences we've crafted — each one a testament to craft and precision.
            </motion.p>

            {/* Quick Summary row */}
            <motion.div variants={fadeUp} initial="hidden" animate="show" custom={3}
              className="flex flex-wrap gap-8"
            >
              {[[projects.length, 'Total Projects'], ['10+', 'Industries Covered'], ['25+', 'Technologies Used']].map(([v, l]) => (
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

      {/* ── STATS ── */}
      <section data-nav="light" className="bg-[#f8fafc] py-16 px-6 relative overflow-hidden">
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div key={s.label} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i}
              className="relative p-6 rounded-2xl bg-white border border-gray-100 overflow-hidden group shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{ background: 'rgba(95,196,212,0.1)' }}>
                <s.icon className="w-6 h-6 text-[#5fc4d4] group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div className="font-black text-3xl lg:text-4xl mb-1 text-[#1a2332]" style={{ fontFamily: "'Syne', sans-serif" }}>{s.value}</div>
              <div className="text-xs font-semibold uppercase tracking-widest text-gray-500">{s.label}</div>

              <div className="absolute bottom-0 left-0 right-0 h-[2px] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left bg-[#5fc4d4]" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── FEATURED ── */}
      {featured.length > 0 && (
        <section data-nav="dark" className="relative overflow-hidden py-24 md:py-32 px-6"
          style={{ background: 'linear-gradient(135deg, #0d1b2a 0%, #1a2a38 50%, #14303c 100%)' }}>
          {/* Prevent horizontal scroll by making sure Orb doesn't expand parent */}
          <Orb style={{ top: 0, left: '50%', transform: 'translateX(-50%)', width: 700, height: 300 }} />

          <div className="relative z-10 max-w-7xl mx-auto">
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mb-16">
              <p className="text-[#5fc4d4] text-xs tracking-[0.45em] uppercase font-semibold mb-3 flex items-center gap-3" style={{ fontFamily: "'Syne',sans-serif" }}>
                <span className="w-8 h-px bg-[#5fc4d4]" />
                Flagship Work
              </p>
              <h2 className="font-black text-white leading-tight" style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>Featured Projects</h2>
            </motion.div>

            <div className="space-y-16">
              {featured.map((p, idx) => (
                <motion.div key={p.id}
                  variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={idx}
                  className="rounded-3xl overflow-hidden grid lg:grid-cols-2 cursor-pointer group shadow-2xl relative"
                  style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)' }}
                  onClick={() => setActiveProject(p.id)}>

                  {/* Image */}
                  <div className={`relative min-h-[320px] lg:min-h-[480px] overflow-hidden ${idx % 2 === 1 ? 'lg:order-last' : ''}`}>
                    <img src={p.image} alt={p.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(0deg, rgba(13,27,42,0.8) 0%, transparent 60%)' }} />
                    <span className="absolute top-6 left-6 px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase shadow-lg"
                      style={{ background: p.accentColor, color: '#fff' }}>
                      Featured
                    </span>
                    <div className="absolute bottom-6 left-6 right-6 flex gap-3 flex-wrap">
                      {[
                        { label: p.scope },
                        { label: p.duration },
                        { label: p.year },
                      ].map(chip => (
                        <span key={chip.label}
                          className="px-3.5 py-1.5 rounded-full text-xs font-semibold border"
                          style={{ background: 'rgba(0,0,0,0.4)', color: '#fff', borderColor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)' }}>
                          {chip.label}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-10 lg:p-14 flex flex-col justify-center">
                    <span className="self-start mb-5 px-3.5 py-1.5 rounded-full text-xs font-bold border"
                      style={{ background: `${p.accentColor}15`, color: p.accentColor, borderColor: `${p.accentColor}30` }}>
                      {p.category}
                    </span>
                    <h3 className="font-black text-white text-3xl lg:text-4xl mb-5 leading-tight group-hover:text-[#5fc4d4] transition-colors duration-300" style={{ fontFamily: "'Syne', sans-serif" }}>
                      {p.title}
                    </h3>
                    <p className="text-white/60 leading-relaxed mb-8 text-sm md:text-base">{p.summary}</p>

                    <ul className="space-y-3 mb-10">
                      {p.highlights.map(h => (
                        <li key={h} className="flex items-center gap-3 text-sm font-medium text-white/70">
                          <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: p.accentColor }} />
                          {h}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 mb-10">
                      {p.tags.map(t => (
                        <span key={t} className="px-3 py-1.5 rounded-full text-xs font-semibold"
                          style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.6)', border: '1px solid rgba(255,255,255,0.05)' }}>
                          {t}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={e => { e.stopPropagation(); setActiveProject(p.id) }}
                      className="self-start flex items-center gap-2 px-8 py-4 rounded-full font-bold text-sm text-white transition-all hover:scale-105"
                      style={{ background: p.accentColor, boxShadow: `0 10px 30px ${p.accentColor}30` }}>
                      View Case Study <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── GRID ── */}
      <section data-nav="light" className="bg-white py-24 md:py-32 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
            <div>
              <p className="text-[#5fc4d4] text-xs tracking-[0.45em] uppercase font-semibold mb-3 flex items-center gap-3" style={{ fontFamily: "'Syne',sans-serif" }}>
                <span className="w-8 h-px bg-[#5fc4d4]" />
                More Work
              </p>
              <h2 className="font-black text-[#1a2332] leading-tight" style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>All Projects</h2>
            </div>
            <span className="text-sm font-semibold text-[#64748b] bg-gray-50 px-4 py-2 rounded-full border border-gray-100">
              {projects.length} project{projects.length !== 1 ? 's' : ''}
            </span>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {rest.map((p, i) => (
                <motion.article key={p.id}
                  layout
                  variants={fadeUp} initial="hidden" whileInView="show" exit={{ opacity: 0, scale: 0.9 }}
                  viewport={{ once: true }} custom={i}
                  className="card-lift rounded-2xl overflow-hidden border cursor-pointer group bg-white"
                  style={{ borderColor: '#f1f5f9' }}
                  onClick={() => setActiveProject(p.id)}>

                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img src={p.image} alt={p.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(13,27,42,0.65) 0%, transparent 60%)' }} />
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                      style={{ background: p.accentColor }} />
                    <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase shadow-sm"
                      style={{ background: '#fff', color: p.accentColor }}>
                      {p.category}
                    </span>
                  </div>

                  <div className="p-7">
                    <div className="flex items-center gap-2 mb-4 text-xs font-semibold text-[#64748b]">
                      <span>{p.year}</span>
                      <span className="w-1 h-1 rounded-full bg-gray-300" />
                      <span>{p.scope}</span>
                    </div>
                    <h3 className="font-bold text-[#1a2332] text-xl mb-3 leading-tight line-clamp-2 group-hover:text-[#5fc4d4] transition-colors duration-300" style={{ fontFamily: "'Syne', sans-serif" }}>
                      {p.title}
                    </h3>
                    <p className="text-[#64748b] text-sm leading-relaxed mb-6 line-clamp-2">{p.summary}</p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {p.tags.slice(0, 3).map(t => (
                        <span key={t} className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider"
                          style={{ background: `${p.accentColor}10`, color: p.accentColor }}>
                          {t}
                        </span>
                      ))}
                      {p.tags.length > 3 && <span className="text-[#64748b] text-[10px] font-bold self-center">+{p.tags.length - 3}</span>}
                    </div>

                    <div className="flex items-center justify-between pt-5 border-t border-gray-100">
                      <button className="flex items-center gap-1.5 text-xs font-bold transition-all group-hover:translate-x-1"
                        style={{ color: p.accentColor }}>
                        View Details <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ── TRUST ── */}
      <section data-nav="dark" className="relative overflow-hidden py-24 md:py-32 px-6"
        style={{ background: 'linear-gradient(135deg, #0d1b2a 0%, #1a2a38 50%, #14303c 100%)' }}>
        <Orb style={{ bottom: -80, left: -80, width: 500, height: 500 }} />
        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="text-center mb-16">
            <p className="text-[#5fc4d4] text-xs tracking-[0.45em] uppercase font-semibold mb-3 flex items-center justify-center gap-3" style={{ fontFamily: "'Syne',sans-serif" }}>
              <span className="w-8 h-px bg-[#5fc4d4]" />
              Why Choose Us
              <span className="w-8 h-px bg-[#5fc4d4]" />
            </p>
            <h2 className="font-black text-white leading-tight" style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
              Our Promise to Every Client
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {trustPillars.map((pillar, i) => (
              <motion.div key={pillar.title}
                variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i}
                className="rounded-3xl p-8 lg:p-10 border relative overflow-hidden group"
                style={{ background: 'rgba(255,255,255,0.02)', borderColor: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)' }}>
                <div className="absolute top-0 right-0 w-32 h-32 rounded-full pointer-events-none transition-transform duration-500 group-hover:scale-150"
                  style={{ background: 'radial-gradient(circle, rgba(95,196,212,0.1) 0%, transparent 70%)', transform: 'translate(40%, -40%)' }} />

                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 relative z-10"
                  style={{ background: 'rgba(95,196,212,0.15)' }}>
                  <pillar.icon className="w-7 h-7 text-[#5fc4d4]" />
                </div>
                <h3 className="font-bold text-white text-xl mb-4 relative z-10" style={{ fontFamily: "'Syne', sans-serif" }}>{pillar.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed relative z-10">{pillar.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section data-nav="light" className="bg-[#f8fafc] py-24 md:py-32 px-6 text-center border-t border-gray-100">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
          className="max-w-3xl mx-auto">
          <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8 bg-[#5fc4d4]/10">
            <Code2 className="w-10 h-10 text-[#5fc4d4]" />
          </div>
          <h2 className="font-black text-[#1a2332] mb-6 leading-tight" style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
            Ready to Start<br />Your Project?
          </h2>
          <p className="text-[#64748b] text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            Every great product starts with a conversation. Tell us your vision — we'll handle the rest.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-sm text-white transition-all hover:scale-105 shadow-lg shadow-[#5fc4d4]/20"
              style={{ background: '#5fc4d4' }}>
              Start a Project <ArrowRight className="w-4 h-4" />
            </a>
            <a href="/appointment"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-sm border-2 transition-all bg-white hover:bg-gray-50"
              style={{ borderColor: '#e2e8f0', color: '#1a2332' }}>
              Schedule a Call
            </a>
          </div>
        </motion.div>
      </section>

      {/* ── MODAL ── */}
      <AnimatePresence>
        {modal && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            style={{ background: 'rgba(13,27,42,0.85)', backdropFilter: 'blur(12px)' }}
            onClick={() => setActiveProject(null)}>

            <motion.div
              key="modal"
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 24 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={e => e.stopPropagation()}
              className="rounded-[2rem] overflow-hidden max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl relative"
              style={{ background: '#0f1e2e', border: '1px solid rgba(255,255,255,0.1)' }}>

              <div className="relative aspect-[16/9] sm:aspect-video">
                <img src={modal.image} alt={modal.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #0f1e2e 0%, transparent 60%)' }} />
                <button onClick={() => setActiveProject(null)}
                  className="absolute top-5 right-5 p-2.5 rounded-full transition-colors hover:bg-white/20 backdrop-blur-md"
                  style={{ background: 'rgba(0,0,0,0.5)' }}>
                  <X className="w-5 h-5 text-white" />
                </button>
                <span className="absolute top-5 left-5 px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase shadow-lg"
                  style={{ background: modal.accentColor, color: '#fff' }}>
                  {modal.category}
                </span>
              </div>

              <div className="p-8 sm:p-12">
                <h2 className="font-black text-white text-3xl mb-4 leading-tight" style={{ fontFamily: "'Syne', sans-serif" }}>{modal.title}</h2>
                <div className="flex flex-wrap items-center gap-3 mb-8 text-xs font-semibold text-white/50">
                  <span className="flex items-center gap-1.5 text-white/80"><Calendar className="w-4 h-4 text-[#5fc4d4]" />{modal.year}</span>
                  <span className="w-1 h-1 rounded-full bg-white/20" />
                  <span>{modal.scope}</span>
                  <span className="w-1 h-1 rounded-full bg-white/20" />
                  <span>{modal.duration}</span>
                </div>

                <p className="text-white/70 leading-relaxed mb-10 text-sm sm:text-base">{modal.description}</p>

                <div className="rounded-2xl p-6 sm:p-8 mb-10 border relative overflow-hidden"
                  style={{ background: 'rgba(255,255,255,0.02)', borderColor: 'rgba(255,255,255,0.05)' }}>
                  <div className="absolute top-0 right-0 w-32 h-32 rounded-full pointer-events-none"
                    style={{ background: `radial-gradient(circle, ${modal.accentColor}15 0%, transparent 70%)`, transform: 'translate(40%, -40%)' }} />

                  <p className="text-xs tracking-widest uppercase font-bold mb-5" style={{ color: modal.accentColor }}>Key Highlights</p>
                  <ul className="space-y-3 relative z-10">
                    {modal.highlights.map(h => (
                      <li key={h} className="flex items-center gap-3 text-sm font-medium text-white/80">
                        <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: modal.accentColor }} />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 mb-10">
                  {modal.tags.map(t => (
                    <span key={t} className="px-3.5 py-1.5 rounded-full text-xs font-bold"
                      style={{ background: `${modal.accentColor}15`, color: modal.accentColor, border: `1px solid ${modal.accentColor}30` }}>
                      {t}
                    </span>
                  ))}
                </div>

                <div className="rounded-xl p-5 flex sm:items-center gap-4 border"
                  style={{ background: 'rgba(95,196,212,0.05)', borderColor: 'rgba(95,196,212,0.15)' }}>
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(95,196,212,0.15)' }}>
                    <Shield className="w-5 h-5 text-[#5fc4d4]" />
                  </div>
                  <p className="text-sm text-white/60 leading-relaxed">
                    This is a <span className="text-white/90 font-bold">showcase concept</span> — demonstrating our design thinking, technical approach, and attention to detail.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}