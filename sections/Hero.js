'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, MousePointer, Sparkles, Zap } from 'lucide-react'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function Hero() {
  const heroRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const ctaRef = useRef(null)
  const floatingObjectsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero title animation
      gsap.from(titleRef.current.children, {
        y: 100,
        opacity: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: 'power4.out'
      })

      // Subtitle animation
      gsap.from(subtitleRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        delay: 0.5,
        ease: 'power3.out'
      })

      // CTA buttons animation
      gsap.from(ctaRef.current.children, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.8,
        stagger: 0.2,
        ease: 'power2.out'
      })

      // Floating objects animation
      floatingObjectsRef.current.forEach((obj, index) => {
        gsap.to(obj, {
          y: 'random(-30, 30)',
          x: 'random(-20, 20)',
          duration: 'random(3, 6)',
          repeat: -1,
          yoyo: true,
          ease: 'power1.inOut',
          delay: index * 0.5
        })
      })

      // Parallax effect on scroll
      gsap.to('.hero-bg-gradient', {
        yPercent: -50,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 hero-bg-gradient">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-accent/10 via-transparent to-primary-glow/10" />
        <div className="absolute inset-0 bg-gradient-to-tr from-primary-accent-secondary/5 via-transparent to-primary-accent/5" />
      </div>

      {/* Floating Glowing Objects */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          ref={el => floatingObjectsRef.current[0] = el}
          className="absolute top-20 left-10 w-32 h-32 bg-primary-accent/20 rounded-full blur-xl glow-blue"
        />
        <div
          ref={el => floatingObjectsRef.current[1] = el}
          className="absolute top-40 right-20 w-24 h-24 bg-primary-accent-secondary/20 rounded-full blur-xl glow-cyan"
        />
        <div
          ref={el => floatingObjectsRef.current[2] = el}
          className="absolute bottom-32 left-32 w-40 h-40 bg-primary-glow/20 rounded-full blur-xl glow-purple"
        />
        <div
          ref={el => floatingObjectsRef.current[3] = el}
          className="absolute bottom-20 right-10 w-28 h-28 bg-primary-accent/15 rounded-full blur-xl glow-blue"
        />
      </div>

      {/* Animated Particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-50"
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 100 - 50, 0],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              delay: Math.random() * 5
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full mb-8"
        >
          <Sparkles className="w-4 h-4 text-primary-accent-secondary" />
          <span className="text-sm text-text-secondary">Premium Software Development Agency</span>
        </motion.div>

        {/* Main Title */}
        <h1 ref={titleRef} className="font-space text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
          <div className="block text-text-primary">We Build</div>
          <div className="block gradient-text">Digital Experiences</div>
          <div className="block text-text-primary">That Grow Dreams</div>
        </h1>

        {/* Subtitle */}
        <p ref={subtitleRef} className="text-xl md:text-2xl text-text-secondary max-w-3xl mx-auto mb-12 leading-relaxed">
          Transform your vision into reality with cutting-edge software solutions, 
          AI-powered automation, and exceptional digital experiences that drive growth.
        </p>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="btn-primary magnetic-btn group relative overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Start Your Project
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary-accent-secondary to-primary-glow opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="btn-secondary magnetic-btn"
          >
            View Our Work
          </motion.button>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-text-secondary"
        >
          <MousePointer className="w-5 h-5" />
          <span className="text-sm">Scroll to explore</span>
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-primary-bg to-transparent pointer-events-none" />
    </section>
  )
}
