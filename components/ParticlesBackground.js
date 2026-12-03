'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function ParticlesBackground() {
  const containerRef = useRef(null)
  const particlesRef = useRef([])
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Create particles
    const particleCount = 50
    const particles = []

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div')
      particle.className = 'absolute w-1 h-1 bg-white rounded-full opacity-60'
      particle.style.left = Math.random() * 100 + '%'
      particle.style.top = Math.random() * 100 + '%'
      container.appendChild(particle)
      
      particles.push({
        element: particle,
        x: parseFloat(particle.style.left),
        y: parseFloat(particle.style.top),
        vx: (Math.random() - 0.5) * 0.1,
        vy: (Math.random() - 0.5) * 0.1,
        baseX: parseFloat(particle.style.left),
        baseY: parseFloat(particle.style.top)
      })
    }

    particlesRef.current = particles

    // Mouse move handler
    const handleMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
    }

    // Animation loop
    const animate = () => {
      particles.forEach(particle => {
        // Calculate distance from mouse
        const rect = container.getBoundingClientRect()
        const particleRect = particle.element.getBoundingClientRect()
        const particleX = particleRect.left + particleRect.width / 2
        const particleY = particleRect.top + particleRect.height / 2
        const mouseX = mouseRef.current.x
        const mouseY = mouseRef.current.y
        
        const dx = particleX - mouseX
        const dy = particleY - mouseY
        const distance = Math.sqrt(dx * dx + dy * dy)
        const maxDistance = 150

        // Move away from mouse if close
        if (distance < maxDistance) {
          const force = (1 - distance / maxDistance) * 2
          particle.vx += (dx / distance) * force * 0.1
          particle.vy += (dy / distance) * force * 0.1
        }

        // Apply velocity with damping
        particle.x += particle.vx
        particle.y += particle.vy
        particle.vx *= 0.98
        particle.vy *= 0.98

        // Add some random movement
        particle.vx += (Math.random() - 0.5) * 0.01
        particle.vy += (Math.random() - 0.5) * 0.01

        // Keep particles in bounds with soft boundaries
        const margin = 5
        if (particle.x < margin) {
          particle.x = margin
          particle.vx = Math.abs(particle.vx)
        } else if (particle.x > 100 - margin) {
          particle.x = 100 - margin
          particle.vx = -Math.abs(particle.vx)
        }

        if (particle.y < margin) {
          particle.y = margin
          particle.vy = Math.abs(particle.vy)
        } else if (particle.y > 100 - margin) {
          particle.y = 100 - margin
          particle.vy = -Math.abs(particle.vy)
        }

        // Apply position
        particle.element.style.left = particle.x + '%'
        particle.element.style.top = particle.y + '%'
      })

      requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMouseMove)
    animate()

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      // Clean up particles
      particles.forEach(particle => {
        if (particle.element.parentNode) {
          particle.element.parentNode.removeChild(particle.element)
        }
      })
    }
  }, [])

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 overflow-hidden pointer-events-none"
      style={{ zIndex: 1 }}
    />
  )
}
