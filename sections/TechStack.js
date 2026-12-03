'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import Link from 'next/link'

const categories = [
  {
    label: 'Frontend',
    techs: [
      { name: 'Next.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
      { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'TypeScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
      { name: 'Tailwind CSS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg' },
      { name: 'Vue.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg' },
      { name: 'Framer Motion', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
    ],
  },
  {
    label: 'Backend',
    techs: [
      { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
      { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
      { name: 'GraphQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg' },
      { name: 'PostgreSQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
      { name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
      { name: 'Redis', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg' },
    ],
  },
  {
    label: 'Cloud & DevOps',
    techs: [
      { name: 'AWS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg' },
      { name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
      { name: 'Kubernetes', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg' },
      { name: 'GitHub Actions', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
      { name: 'Linux', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg' },
      { name: 'Nginx', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg' },
    ],
  },
  {
    label: 'Mobile',
    techs: [
      { name: 'React Native', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'Flutter', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg' },
      { name: 'Swift', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg' },
      { name: 'Kotlin', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg' },
      { name: 'Firebase', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' },
      { name: 'Android', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg' },
    ],
  },
  {
    label: 'AI & ML',
    techs: [
      { name: 'TensorFlow', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg' },
      { name: 'PyTorch', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg' },
      { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
      { name: 'OpenCV', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg' },
      { name: 'Jupyter', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg' },
      { name: 'NumPy', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg' },
    ],
  },
  {
    label: 'E-Commerce',
    techs: [
      { name: 'Shopify', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
      { name: 'WordPress', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-original.svg' },
      { name: 'WooCommerce', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
      { name: 'Figma', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
      { name: 'Stripe', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
      { name: 'MySQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
    ],
  },
]

function TechCard({ tech, index }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex flex-col items-center gap-3 p-5 rounded-2xl cursor-pointer transition-all duration-300"
      style={{
        background: hovered ? '#1a2332' : '#f9fafb',
        border: '1px solid',
        borderColor: hovered ? '#5fc4d4' : '#e5e7eb',
        boxShadow: hovered ? '0 12px 40px rgba(26,35,50,0.15)' : '0 1px 4px rgba(0,0,0,0.04)',
      }}
    >
      {/* Logo */}
      <div
        className="w-12 h-12 flex items-center justify-center rounded-xl transition-all duration-300"
        style={{ background: hovered ? 'rgba(95,196,212,0.12)' : '#fff' }}
      >
        <img
          src={tech.logo}
          alt={tech.name}
          className="w-7 h-7 object-contain"
          style={{ filter: hovered ? 'brightness(1.1)' : 'none' }}
          onError={(e) => { e.target.style.display = 'none' }}
        />
      </div>

      {/* Name */}
      <span
        className="text-xs font-bold text-center leading-tight tracking-wide transition-colors duration-300"
        style={{ color: hovered ? '#5fc4d4' : '#1a2332' }}
      >
        {tech.name}
      </span>

      {/* Underline dot */}
      <span
        className="w-1 h-1 rounded-full transition-colors duration-300"
        style={{ backgroundColor: hovered ? '#5fc4d4' : '#d1d5db' }}
      />
    </motion.div>
  )
}

export default function TechStack() {
  const [active, setActive] = useState('Frontend')
  const headingRef = useRef(null)
  const headingInView = useInView(headingRef, { once: true, amount: 0.4 })

  const activeCat = categories.find((c) => c.label === active)

  return (
    <section
      id="tech-stack"
      className="relative bg-white overflow-hidden"
      style={{ padding: 'clamp(5rem, 10vw, 9rem) 0' }}
    >
      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #d1d5db 1px, transparent 1px)',
          backgroundSize: '36px 36px',
          opacity: 0.35,
        }}
      />

      {/* Top accent */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{ background: 'linear-gradient(90deg, #1a2332, #5fc4d4, #1a2332)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* ── Heading ── */}
        <div ref={headingRef} className="mb-14">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold tracking-[0.3em] uppercase mb-4"
            style={{ color: '#5fc4d4' }}
          >
            Tools We Use
          </motion.p>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-black uppercase leading-none"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', color: '#1a2332' }}
            >
              TECH<br />
              <span style={{ color: '#5fc4d4' }}>STACK</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-400 max-w-sm text-sm leading-relaxed lg:text-right"
            >
              We use the right tools for the job — modern, battle-tested, and always evolving with the industry.
            </motion.p>
          </div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={headingInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-10 h-px origin-left"
            style={{ background: 'linear-gradient(90deg, #1a2332, #5fc4d4, transparent)' }}
          />
        </div>

        {/* ── Category tabs ── */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => {
            const isActive = active === cat.label
            return (
              <button
                key={cat.label}
                onClick={() => setActive(cat.label)}
                className="px-5 py-2 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-200"
                style={{
                  background: isActive ? '#1a2332' : 'transparent',
                  color: isActive ? '#5fc4d4' : '#9ca3af',
                  border: '1px solid',
                  borderColor: isActive ? '#1a2332' : '#e5e7eb',
                }}
              >
                {cat.label}
              </button>
            )
          })}
        </div>

        {/* ── Tech grid ── */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
          {activeCat?.techs.map((tech, i) => (
            <TechCard key={tech.name + active} tech={tech} index={i} />
          ))}
        </div>

        {/* ── Stats row ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px overflow-hidden rounded-2xl"
          style={{ border: '1px solid #e5e7eb' }}
        >
          {[
            { number: '50+', label: 'Technologies' },
            { number: '15+', label: 'Certifications' },
            { number: '5+', label: 'Years Experience' },
            { number: '100%', label: 'Up-to-date' },
          ].map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-center py-8 px-4 text-center"
              style={{ background: '#fafafa', borderRight: i < 3 ? '1px solid #e5e7eb' : 'none' }}
            >
              <span
                className="font-black leading-none mb-2"
                style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#1a2332' }}
              >
                {stat.number}
              </span>
              <span className="text-xs text-gray-400 tracking-widest uppercase">{stat.label}</span>
            </div>
          ))}
        </motion.div>

        {/* ── CTA strip ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl px-8 py-6"
          style={{ background: 'linear-gradient(135deg, #1a2332 0%, #1e3a45 60%, #1d5a5a 100%)' }}
        >
          <div>
            <p className="text-white font-black text-lg leading-tight">
              Not seeing your stack? We adapt.
            </p>
            <p className="text-white/50 text-sm mt-1">Tell us what you need and we'll make it work.</p>
          </div>
          

          <Link href="/appointment">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm"
              style={{ background: '#5fc4d4', color: '#fff' }}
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