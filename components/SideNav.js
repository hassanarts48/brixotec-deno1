'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'

function useDynamicSections() {
  const [sections, setSections] = useState([])
  const pathname = usePathname()

  useEffect(() => {
    function buildSections() {
      const els = Array.from(
        document.querySelectorAll('section, [data-section]')
      )

      const built = els.map((el, i) => {
        const override = el.dataset.nav
        const light =
          override === 'light' ? true
            : override === 'dark' ? false
              : i % 2 !== 0

        return { el, light }
      })

      setSections(built)
    }

    buildSections()

    const timer1 = setTimeout(buildSections, 100)
    const timer2 = setTimeout(buildSections, 300)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [pathname])

  return sections
}

export default function SideNav({ isMenuOpen, setIsMenuOpen }) {
  const navRef = useRef(null)
  const growRef = useRef(null)
  const contactRef = useRef(null)
  const logoRef = useRef(null)

  const [growColors, setGrowColors] = useState([])
  const [contactColors, setContactColors] = useState([])
  const [dotProgress, setDotProgress] = useState(0)
  const [logoProgress, setLogoProgress] = useState(0)

  const sections = useDynamicSections()

  const lerp = (a, b, t) => Math.round(a + (b - a) * t)

  // dark section (p=0) → #5FC4D4 (95,196,212), light section (p=1) → #1a2332 (26,35,50)
  const progressToRGB = (p) =>
    `rgb(${lerp(95, 26, p)},${lerp(196, 35, p)},${lerp(212, 50, p)})`

  const updateColors = useCallback(() => {
    const nav = navRef.current
    const logo = logoRef.current
    if (!nav || sections.length === 0) return

    const computeColors = (containerEl) => {
      if (!containerEl) return []
      const spans = containerEl.querySelectorAll('span[data-ci]')

      return Array.from(spans).map((span) => {
        const rect = span.getBoundingClientRect()
        const charMid = (rect.top + rect.bottom) / 2

        let targetProgress = 0

        for (const { el, light } of sections) {
          const sr = el.getBoundingClientRect()
          if (charMid >= sr.top && charMid <= sr.bottom) {
            targetProgress = light ? 1 : 0
            break
          }
        }

        const FEATHER = 30
        for (let i = 0; i < sections.length - 1; i++) {
          const boundary = sections[i + 1].el.getBoundingClientRect().top
          if (charMid >= boundary - FEATHER && charMid <= boundary + FEATHER) {
            const fromP = sections[i].light ? 1 : 0
            const toP = sections[i + 1].light ? 1 : 0
            const t = (charMid - (boundary - FEATHER)) / (FEATHER * 2)
            targetProgress = fromP + (toP - fromP) * Math.max(0, Math.min(1, t))
            break
          }
        }

        return progressToRGB(targetProgress)
      })
    }

    setGrowColors(computeColors(growRef.current))
    setContactColors(computeColors(contactRef.current))

    const navRect = nav.getBoundingClientRect()
    const navMidY = (navRect.top + navRect.bottom) / 2
    let dotP = 0

    for (const { el, light } of sections) {
      const sr = el.getBoundingClientRect()
      if (navMidY >= sr.top && navMidY <= sr.bottom) {
        dotP = light ? 1 : 0
        break
      }
    }

    const FEATHER = 80
    for (let i = 0; i < sections.length - 1; i++) {
      const boundary = sections[i + 1].el.getBoundingClientRect().top
      if (navMidY >= boundary - FEATHER && navMidY <= boundary + FEATHER) {
        const fromP = sections[i].light ? 1 : 0
        const toP = sections[i + 1].light ? 1 : 0
        const t = (navMidY - (boundary - FEATHER)) / (FEATHER * 2)
        dotP = fromP + (toP - fromP) * Math.max(0, Math.min(1, t))
        break
      }
    }

    setDotProgress(dotP)

    if (logo) {
      const logoRect = logo.getBoundingClientRect()
      const logoMidY = (logoRect.top + logoRect.bottom) / 2
      let logoP = 0

      for (const { el, light } of sections) {
        const sr = el.getBoundingClientRect()
        if (logoMidY >= sr.top && logoMidY <= sr.bottom) {
          logoP = light ? 1 : 0
          break
        }
      }

      const LOGO_FEATHER = 80
      for (let i = 0; i < sections.length - 1; i++) {
        const boundary = sections[i + 1].el.getBoundingClientRect().top
        if (logoMidY >= boundary - LOGO_FEATHER && logoMidY <= boundary + LOGO_FEATHER) {
          const fromP = sections[i].light ? 1 : 0
          const toP = sections[i + 1].light ? 1 : 0
          const t = (logoMidY - (boundary - LOGO_FEATHER)) / (LOGO_FEATHER * 2)
          logoP = fromP + (toP - fromP) * Math.max(0, Math.min(1, t))
          break
        }
      }

      setLogoProgress(logoP)
    }
  }, [sections])

  useEffect(() => {
    window.addEventListener('scroll', updateColors, { passive: true })
    window.addEventListener('resize', updateColors, { passive: true })
    const t = setTimeout(updateColors, 100)
    return () => {
      window.removeEventListener('scroll', updateColors)
      window.removeEventListener('resize', updateColors)
      clearTimeout(t)
    }
  }, [updateColors])

  // dot: dark (p=0) → #5FC4D4 at 0.55 opacity, light (p=1) → #1a2332 at 0.55 opacity
  const dotR = lerp(95, 26, dotProgress)
  const dotG = lerp(196, 35, dotProgress)
  const dotB = lerp(212, 50, dotProgress)
  const dotColor = `rgba(${dotR},${dotG},${dotB},0.55)`
  const borderColor = `rgba(${dotR},${dotG},${dotB},0.15)`

  const sharedLinkStyle = {
    writingMode: 'vertical-rl',
    textOrientation: 'mixed',
    transform: 'rotate(180deg)',
    fontSize: '13px',
    fontWeight: '700',
    letterSpacing: '0.22em',
    textDecoration: 'none',
    display: 'block',
  }

  const renderChars = (text, colors) =>
    text.split('').map((char, i) => (
      <span
        key={i}
        data-ci={i}
        style={{
          color: colors[i] ?? 'rgb(95,196,212)', // default to #5FC4D4 (dark section default)
          transition: 'color 0.12s linear',
        }}
      >
        {char}
      </span>
    ))

  return (
    <>
      {/* ─── Mobile Top Navigation (NOT STICKY) ─── */}
      <nav className="lg:hidden absolute top-0 left-0 right-0 z-50  border-b border-white/10">
        <div className="flex justify-between items-center px-6 py-1">
          <img src="/logo.png" alt="Brixotec" className="h-16 w-auto object-contain" />

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex flex-col gap-1 items-center cursor-pointer hover:opacity-80 transition-opacity"
            aria-label="Toggle menu"
          >
            {[...Array(3)].map((_, row) => (
              <div key={row} className="flex gap-1">
                {[...Array(3)].map((_, col) => (
                  <div key={col} className="w-1.5 h-1.5 rounded-full bg-white/70" />
                ))}
              </div>
            ))}
          </button>
        </div>
      </nav>

      {/* ─── Desktop Side Navigation ─── */}
      <nav
        ref={navRef}
        className="fixed left-0 top-0 bottom-0 z-50 hidden lg:flex"
        style={{
          width: '64px',
          background: 'transparent',
          borderRight: `1px solid ${borderColor}`,
          transition: 'border-color 0.15s linear',
        }}
      >
        <div className="flex flex-col pt-10 pb-10 justify-between w-full items-center h-full">

          {/* Logo — top */}
          <Link href="/" passHref>
            <div
              ref={logoRef}
              className="hover:opacity-70 transition-opacity duration-200 relative"
              style={{ width: '56px', height: '56px', marginLeft: '-6px', marginRight: '-6px' }}
              aria-label="Go to top"
            >
              {/*
                Dark section logo: #5FC4D4 tint.
                Filter chain converts any opaque image to #5FC4D4:
                brightness(0) → black, invert(1) → white,
                then sepia+hue-rotate+saturate pushes to the teal hue.
              */}
              <img
                src="/logo.png"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-contain"
                style={{
                  opacity: 1 - logoProgress,
                  filter: 'brightness(0) saturate(100%) invert(73%) sepia(44%) saturate(400%) hue-rotate(148deg) brightness(1.05)',
                  transition: 'opacity 0.12s linear',
                }}
              />
              {/* Light section logo: solid dark */}
              <img
                src="/logo.png"
                alt="Brixotec"
                className="absolute inset-0 w-full h-full object-contain"
                style={{
                  opacity: logoProgress,
                  filter: 'brightness(0)',
                  transition: 'opacity 0.12s linear',
                }}
              />
            </div>
          </Link>

          {/* 3×3 dot menu — center */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex flex-col gap-1.5 items-center cursor-pointer hover:opacity-70 transition-opacity duration-200"
            aria-label="Toggle menu"
          >
            {[...Array(3)].map((_, row) => (
              <div key={row} className="flex gap-1.5">
                {[...Array(3)].map((_, col) => (
                  <div
                    key={col}
                    className="w-1.5 h-1.5 rounded-full"
                    style={{
                      backgroundColor: dotColor,
                      transition: 'background-color 0.12s linear',
                    }}
                  />
                ))}
              </div>
            ))}
          </button>

          {/* Book Appointment — bottom */}
          <Link href="/appointment" passHref>
            <div
              style={sharedLinkStyle}
              className="hover:opacity-70 transition-opacity duration-200"
              aria-label="Go to contact"
            >
              <span ref={contactRef}>{renderChars('Book Appointment', contactColors)}</span>
            </div>
          </Link>

        </div>
      </nav>

      {/* ─── Fullscreen Menu ─── */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm"
            onClick={() => setIsMenuOpen(false)}
          >
            <div className="h-full w-full flex flex-col" onClick={(e) => e.stopPropagation()}>

              {/* MOBILE LAYOUT — no scrolling, compact fit */}
              <div className="lg:hidden h-full flex flex-col overflow-hidden">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, ease: [0.43, 0.13, 0.23, 0.96] }}
                  className="h-full flex flex-col"
                >
                  {/* Contact info — compact top section */}
                  <div className="bg-gradient-to-br from-[#1a2332] to-[#2a4a5a] px-6 pt-20 pb-6 border-b border-white/10">
                    <motion.div
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1, duration: 0.3 }}
                      className="flex justify-center mb-6"
                    >
                      <img src="/logo.png" alt="Brixotec" className="h-16 w-auto object-contain" />
                    </motion.div>

                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <h3 className="text-white/50 text-[10px] font-light mb-1 tracking-wider">EMAIL</h3>
                        <a href="mailto:brixotec@gmail.com" className="text-white text-xs hover:text-[#5fc4d4] transition-colors block truncate">
                          brixotec@gmail.com
                        </a>
                      </div>
                      <div>
                        <h3 className="text-white/50 text-[10px] font-light mb-1 tracking-wider">PHONE</h3>
                        <a href="tel:03253873907" className="text-white text-xs hover:text-[#5fc4d4] transition-colors block">
                          +923253873907
                        </a>
                      </div>
                      <div>
                        <h3 className="text-white/50 text-[10px] font-light mb-1 tracking-wider">LOCATION</h3>
                        <p className="text-white text-xs">
                          Faisalabad
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Nav links — flex-1 centers content vertically */}
                  <div className="bg-gradient-to-br from-[#2a4a5a] to-[#1a2332] flex-1 flex items-center justify-center px-6">
                    <nav className="w-full">
                      <ul className="space-y-4">
                        {[
                          'Home',
                          'Expertise',
                          'Blog',
                          'About Us',
                          'Portfolio',
                          'FAQs',
                          'Book an Appointment',
                        ].map((item, index) => (
                          <motion.li
                            key={item}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.15 + index * 0.04, duration: 0.3 }}
                          >
                            <Link
                              href={
                                item === 'Home'
                                  ? '/'
                                  : `/${item.toLowerCase().replace(/\s+/g, '-').replace('about-us', 'about').replace('book-an-appointment', 'appointment')}`
                              }
                              className="block text-white text-xl font-bold hover:text-[#5fc4d4] transition-all duration-300 hover:translate-x-2"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              {item}
                            </Link>
                          </motion.li>
                        ))}
                      </ul>
                    </nav>
                  </div>
                </motion.div>
              </div>

              {/* DESKTOP LAYOUT */}
              <div className="hidden lg:flex h-full">
                {/* Left — contact info */}
                <motion.div
                  initial={{ y: '-100%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '-100%' }}
                  transition={{ duration: 0.6, ease: [0.43, 0.13, 0.23, 0.96] }}
                  className="w-[35%] bg-gradient-to-br from-[#1a2332] to-[#2a4a5a] p-12 flex flex-col justify-center border-r border-white/10"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    className="space-y-8"
                  >
                    {/* Logo — centered and bigger */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2, duration: 0.4 }}
                      className="flex justify-center mb-8"
                    >
                      <img src="/logo.png" alt="Brixotec" className="h-28 w-auto object-contain" />
                    </motion.div>

                    <div>
                      <h3 className="text-white/60 text-sm font-light mb-3 tracking-widest">EMAIL</h3>
                      <a href="mailto:brixotec@gmail.com" className="text-white text-xl hover:text-[#5fc4d4] transition-colors">
                        brixotec@gmail.com
                      </a>
                    </div>
                    <div>
                      <h3 className="text-white/60 text-sm font-light mb-3 tracking-widest">PHONE</h3>
                      
                      <a href="tel:03253873907" className="text-white text-xl hover:text-[#5fc4d4] transition-colors block">
                        +923253873907
                      </a>
                    </div>
                    <div>
                      <h3 className="text-white/60 text-sm font-light mb-3 tracking-widest">LOCATION</h3>
                      <p className="text-white text-lg leading-relaxed">
                        G.M abad Faisalabad
                      </p>
                    </div>
                  </motion.div>
                </motion.div>

                {/* Right — nav links */}
                <motion.div
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '100%' }}
                  transition={{ duration: 0.6, ease: [0.43, 0.13, 0.23, 0.96] }}
                  className="w-[65%] bg-gradient-to-br from-[#2a4a5a] to-[#1a2332] p-12 flex items-center justify-center"
                >
                  <nav className="max-w-2xl w-full">
                    <motion.ul className="space-y-6">
                      {[
                        'Home',
                        'Expertise',
                        'Blog',
                        'About Us',
                        'Portfolio',
                        'FAQs',
                        'Book an Appointment',
                      ].map((item, index) => (
                        <motion.li
                          key={item}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 + index * 0.05, duration: 0.5 }}
                        >
                          <Link
                            href={
                              item === 'Home'
                                ? '/'
                                : `/${item.toLowerCase().replace(/\s+/g, '-').replace('about-us', 'about').replace('book-an-appointment', 'appointment')}`
                            }
                            className="block text-white text-4xl xl:text-5xl font-bold hover:text-[#5fc4d4] transition-all duration-300 hover:translate-x-4"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            {item}
                          </Link>
                        </motion.li>
                      ))}
                    </motion.ul>
                  </nav>
                </motion.div>
              </div>

              {/* Close button — all screen sizes */}
              <button
                onClick={() => setIsMenuOpen(false)}
                className="absolute top-6 right-6 text-white hover:text-[#5fc4d4] transition-colors z-10"
                aria-label="Close menu"
              >
                <svg className="w-6 h-6 lg:w-8 lg:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}