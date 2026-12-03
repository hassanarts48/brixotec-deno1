'use client'

import { useEffect, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const row1 = [
  {
    id: 1,
    title: 'United Market',
    category: 'E-Commerce',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700&q=80&fit=crop',
    tags: ['React', 'AWS', 'Node.js'],
  },
  {
    id: 2,
    title: 'Interoca Industrial',
    category: 'B2B Platform',
    image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=700&q=80&fit=crop',
    tags: ['Next.js', 'MongoDB'],
  },
  {
    id: 3,
    title: 'PictureFrames Store',
    category: 'E-Commerce',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=700&q=80&fit=crop',
    tags: ['Shopify', 'React'],
  },
  {
    id: 4,
    title: 'Maiden Pitch',
    category: 'Sports App',
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=700&q=80&fit=crop',
    tags: ['React Native', 'Firebase'],
  },
  {
    id: 5,
    title: 'CryptoVault',
    category: 'FinTech',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=700&q=80&fit=crop',
    tags: ['TypeScript', 'Web3'],
  },
]

const row2 = [
  {
    id: 6,
    title: 'MasterClass Education',
    category: 'EdTech',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700&q=80&fit=crop',
    tags: ['WordPress', 'PHP'],
  },
  {
    id: 7,
    title: 'Avro GSE',
    category: 'Aviation SaaS',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=700&q=80&fit=crop',
    tags: ['React', 'Node.js'],
  },
  {
    id: 8,
    title: 'Athenian Solutions',
    category: 'AI Platform',
    image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=700&q=80&fit=crop',
    tags: ['Next.js', 'AI/ML'],
  },
  {
    id: 9,
    title: 'TutorGPT',
    category: 'EdTech AI',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=700&q=80&fit=crop',
    tags: ['Python', 'OpenAI'],
  },
  {
    id: 10,
    title: 'HealthTrack Pro',
    category: 'Healthcare',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=700&q=80&fit=crop',
    tags: ['Vue.js', 'AWS'],
  },
]

function getSidebarWidth() {
  if (typeof window === 'undefined') return 64
  return window.innerWidth >= 768 ? 64 : 0
}

function isMobile() {
  if (typeof window === 'undefined') return false
  return window.innerWidth < 768
}

function ProjectCard({ project }) {
  return (
    <div
      className="relative overflow-hidden flex-shrink-0 group cursor-pointer"
      style={{ width: 'clamp(220px, 28vw, 420px)', borderRadius: '14px', background: '#111827' }}
    >
      <div className="relative overflow-hidden" style={{ height: 'clamp(150px, 18vw, 260px)' }}>
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300" />
      </div>
      <div className="px-4 py-3 flex items-center justify-between">
        <div>
          <p className="text-white/40 text-xs tracking-widest uppercase mb-0.5">{project.category}</p>
          <h3 className="text-white font-bold text-sm">{project.title}</h3>
        </div>
        <div className="flex gap-1.5 flex-wrap justify-end max-w-[140px]">
          {project.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="text-[10px] px-2 py-0.5 rounded-full"
              style={{ background: 'rgba(95,196,212,0.15)', color: '#5fc4d4' }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function ProjectShowcase() {
  const sectionRef   = useRef(null)
  const row1Ref      = useRef(null)
  const row2Ref      = useRef(null)
  const progressRef  = useRef(null)
  const percentRef   = useRef(null)
  const hideTimerRef = useRef(null)
  const badgeRef     = useRef(null)

  const R    = 54
  const CIRC = 2 * Math.PI * R

  const showPercent = useCallback(() => {
    if (percentRef.current) percentRef.current.style.opacity = '1'
  }, [])

  const hidePercent = useCallback(() => {
    if (percentRef.current) percentRef.current.style.opacity = '0'
  }, [])

  const positionBadge = useCallback(() => {
    if (!badgeRef.current || !sectionRef.current) return

    if (isMobile()) {
      // On mobile: hide badge entirely
      badgeRef.current.style.display = 'visible'
      return
    }

    // Show badge on desktop
    badgeRef.current.style.display = 'flex'

    // The section starts at x=0 in the document (it spans full viewport width).
    // It has padding-left: 64px applied via CSS media query.
    // The visible content area therefore runs from x=64 to x=sectionWidth.
    // We want the badge centred in that content area.
    const sw = getSidebarWidth()                        // 64 on desktop
    const sectionWidth = sectionRef.current.offsetWidth // full width including padding
    // Content area centre relative to the section's left edge
    const centreX = sw + (sectionWidth - sw) / 2
    badgeRef.current.style.left = `${centreX}px`
  }, [])

  useEffect(() => {
    positionBadge()
    window.addEventListener('resize', positionBadge)
    return () => window.removeEventListener('resize', positionBadge)
  }, [positionBadge])

  useEffect(() => {
    const section = sectionRef.current
    const row1El  = row1Ref.current
    const row2El  = row2Ref.current
    if (!section || !row1El || !row2El) return

    const getTravel = (el) => {
      const sw = getSidebarWidth()
      return el.scrollWidth - (el.parentElement.clientWidth - sw)
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: () => `+=${Math.max(getTravel(row1El), getTravel(row2El)) + window.innerHeight * 0.5}`,
        pin: true,
        scrub: 1.2,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress

          gsap.set(row1El, { x: -getTravel(row1El) * p })
          gsap.set(row2El, { x: -getTravel(row2El) * (1 - p) })

          if (percentRef.current) {
            percentRef.current.textContent = `${Math.round(p * 100)}%`
          }
          if (progressRef.current) {
            progressRef.current.style.strokeDashoffset = CIRC * (1 - p)
          }

          showPercent()
          clearTimeout(hideTimerRef.current)
          hideTimerRef.current = setTimeout(hidePercent, 400)
        },
        invalidateOnRefresh: true,
      })
    }, section)

    return () => {
      ctx.revert()
      clearTimeout(hideTimerRef.current)
    }
  }, [showPercent, hidePercent, CIRC])

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #0f1923 0%, #1a2a35 100%)',
        minHeight: '100vh',
      }}
    >
      {/* Sidebar padding only on md+ */}
      <style>{`
        @media (min-width: 768px) {
          #portfolio { padding-left: 64px; }
        }
      `}</style>

      {/* ── Badge ── */}
      <div
        ref={badgeRef}
        className="absolute z-20 flex items-center justify-center"
        style={{
          width: '130px',
          height: '130px',
          top: '50%',
          left: '50%',               // overridden by positionBadge() on desktop; hidden on mobile
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
        }}
      >
        <svg
          width="130"
          height="130"
          viewBox="0 0 130 130"
          className="absolute inset-0"
          style={{ transform: 'rotate(-90deg)' }}
        >
          <circle cx="65" cy="65" r={R} fill="none" stroke="rgba(95,196,212,0.2)" strokeWidth="3" />
          <circle
            ref={progressRef}
            cx="65" cy="65" r={R}
            fill="none"
            stroke="#5fc4d4"
            strokeWidth="3"
            strokeLinecap="round"
            style={{ strokeDasharray: CIRC, strokeDashoffset: CIRC }}
          />
        </svg>

        <div
          className="relative flex flex-col items-center justify-center rounded-full text-white font-black"
          style={{ width: '108px', height: '108px', background: '#5fc4d4' }}
        >
          <span
            ref={percentRef}
            className="text-xl leading-none tabular-nums"
            style={{ opacity: 0, transition: 'opacity 0.2s ease' }}
          >
            0%
          </span>
          <span className="text-[10px] font-semibold tracking-widest uppercase mt-1 text-white/80">
            Portfolio
          </span>
        </div>
      </div>

      {/* ── Rows ── */}
      <div className="flex flex-col justify-center gap-5 h-screen py-12 overflow-hidden">
        <div className="overflow-hidden w-full">
          <div ref={row1Ref} className="flex gap-4 px-6" style={{ willChange: 'transform' }}>
            {row1.map((p) => <ProjectCard key={p.id} project={p} />)}
          </div>
        </div>

        <div className="overflow-hidden w-full">
          <div
            ref={row2Ref}
            className="flex gap-4 px-6"
            style={{
              willChange: 'transform',
              transform: `translateX(-${row2.length * 450}px)`,
            }}
          >
            {row2.map((p) => <ProjectCard key={p.id} project={p} />)}
          </div>
        </div>
      </div>

      {/* ── Scroll hint ── */}
      <div
        className="absolute left-0 right-0 flex justify-center z-10 pointer-events-none"
        style={{ bottom: '28px' }}
      >
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 5v14M5 12l7 7 7-7"
              stroke="rgba(95,196,212,0.45)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-white/20 text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        </motion.div>
      </div>
    </section>
  )
}