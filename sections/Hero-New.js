'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function Hero({ isMenuOpen, setIsMenuOpen }) {
  const heroRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const [particles, setParticles] = useState([])
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 })
  const animationFrameRef = useRef(null)

  const techLogos = [
    { name: 'Shopify', img: 'https://cdn.simpleicons.org/shopify/95BF46' },
    { name: 'WordPress', img: 'https://cdn.simpleicons.org/wordpress/21759B' },
    { name: 'React', img: 'https://cdn.simpleicons.org/react/61DAFB' },
    { name: 'Next.js', img: 'https://cdn.simpleicons.org/nextdotjs/FFFFFF' },
    { name: 'Python', img: 'https://cdn.simpleicons.org/python/3776AB' },
    { name: 'Meta', img: 'https://cdn.simpleicons.org/meta/0866FF' },
    { name: 'Node.js', img: 'https://cdn.simpleicons.org/nodedotjs/339933' },
    { name: 'MongoDB', img: 'https://cdn.simpleicons.org/mongodb/47A248' },
    { name: 'TypeScript', img: 'https://cdn.simpleicons.org/typescript/3178C6' },
  ]

  useEffect(() => {
    const generateParticles = () => {
      const particleArray = []
      for (let i = 0; i < 150; i++) {
        particleArray.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 2 + 1,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
        })
      }
      setParticles(particleArray)
    }

    generateParticles()

    const ctx = gsap.context(() => {
      gsap.from(titleRef.current.children, {
        y: 100,
        opacity: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: 'power4.out'
      })

      gsap.from(subtitleRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        delay: 0.5,
        ease: 'power3.out'
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const handleMouseMove = (e) => {
      const rect = heroRef.current?.getBoundingClientRect()
      if (rect) {
        setMousePosition({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
        })
      }
    }

    const heroElement = heroRef.current
    if (heroElement) {
      heroElement.addEventListener('mousemove', handleMouseMove)
    }

    return () => {
      if (heroElement) {
        heroElement.removeEventListener('mousemove', handleMouseMove)
      }
    }
  }, [])

  useEffect(() => {
    const animateParticles = () => {
      setParticles((prev) =>
        prev.map((particle) => {
          const dx = particle.x - mousePosition.x
          const dy = particle.y - mousePosition.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          let newX = particle.x + particle.vx
          let newY = particle.y + particle.vy

          if (distance < 15 && distance > 0) {
            const angle = Math.atan2(dy, dx)
            const force = (15 - distance) / 15
            newX += Math.cos(angle) * force * 2
            newY += Math.sin(angle) * force * 2
          }

          if (newX < 0) newX = 100
          if (newX > 100) newX = 0
          if (newY < 0) newY = 100
          if (newY > 100) newY = 0

          return { ...particle, x: newX, y: newY }
        })
      )

      animationFrameRef.current = requestAnimationFrame(animateParticles)
    }

    animationFrameRef.current = requestAnimationFrame(animateParticles)

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [mousePosition])

  return (
    <div id="hero" className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#1a2332] via-[#2a4a5a] to-[#3a7a8a]">

      {/* Particles Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute rounded-full bg-white"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              opacity: 0.6,
              willChange: 'transform',
            }}
          />
        ))}
      </div>

      {/* Main Hero Content */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20 pb-32 lg:pt-0 lg:pb-0 text-center"
      >
        <div className="relative z-10 text-center w-full max-w-4xl mx-auto flex flex-col items-center justify-center">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#5fc4d4]/30 bg-[#5fc4d4]/10 mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#5fc4d4] animate-pulse" />
            <span className="text-[#5fc4d4] text-xs font-semibold tracking-widest uppercase">
              Web · Marketing · AI
            </span>
          </motion.div>

          {/* Headline */}
          <h1
            ref={titleRef}
            className="font-bold mb-6 leading-tight w-full text-center"
          >
            <div className="block text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-2">
              We Build What
            </div>
            <div className="block text-[#5fc4d4] text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
              Scales Your Business
            </div>
          </h1>

          {/* Subheadline */}
          <motion.p
            ref={subtitleRef}
            className="text-base md:text-lg text-white/75 max-w-2xl mx-auto leading-relaxed"
          >
            From high-converting websites to AI-powered automation — we give your brand the digital edge it deserves.
          </motion.p>



        </div>

        {/* Floating Gradient Orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute bottom-20 right-20 w-96 h-96 bg-[#5fc4d4]/20 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute bottom-40 left-1/3 w-64 h-64 bg-[#4a9aa8]/15 rounded-full blur-2xl"
            animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          />
        </div>
      </section>

      {/* Tech Stack Slider — smaller on mobile, faster and smoother */}
      <div className="absolute bottom-0 left-0 lg:left-16 right-0 bg-[#1a2838]/60 backdrop-blur-sm py-3 md:py-6 border-t border-white/10 overflow-hidden z-0">
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-12 md:w-20 bg-gradient-to-r from-[#1a2838] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-12 md:w-20 bg-gradient-to-l from-[#1a2838] to-transparent z-10 pointer-events-none" />

          <motion.div
            className="flex gap-8 md:gap-16 items-center"
            animate={{ x: [0, -1080] }}
            transition={{
              x: {
                duration: 15,
                repeat: Infinity,
                ease: 'linear',
              },
            }}
          >
            {[...techLogos, ...techLogos].map((tech, index) => (
              <div
                key={index}
                className="flex flex-col items-center gap-1.5 md:gap-3 min-w-[80px] md:min-w-[120px] opacity-70 hover:opacity-100 transition-opacity"
              >
                <img
                  src={tech.img}
                  alt={tech.name}
                  className="w-8 h-8 md:w-12 md:h-12 object-contain"
                  loading="lazy"
                />
                <div className="text-white text-xs md:text-sm font-medium whitespace-nowrap">
                  {tech.name}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  )
}