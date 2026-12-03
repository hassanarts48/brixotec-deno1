'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function CustomCursor() {
  const cursorRef = useRef(null)
  const dotRef = useRef(null)
  const positionRef = useRef({ x: 0, y: 0 })
  const isHoveringRef = useRef(false)

  useEffect(() => {
    const cursor = cursorRef.current
    const dot = dotRef.current
    if (!cursor || !dot) return

    // Hide default cursor
    document.body.style.cursor = 'none'

    // Mouse move handler
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e
      positionRef.current = { x: clientX, y: clientY }

      // Smooth follow animation with GSAP
      gsap.to(cursor, {
        x: clientX,
        y: clientY,
        duration: 0.8,
        ease: 'power2.out'
      })

      gsap.to(dot, {
        x: clientX,
        y: clientY,
        duration: 0.3,
        ease: 'power2.out'
      })
    }

    // Mouse enter/leave handlers for hover effect
    const handleElementMouseEnter = () => {
      isHoveringRef.current = true
      gsap.to(cursor, {
        scale: 1.5,
        duration: 0.3,
        ease: 'power2.out'
      })
      gsap.to(dot, {
        scale: 0,
        duration: 0.3,
        ease: 'power2.out'
      })
    }

    const handleElementMouseLeave = () => {
      isHoveringRef.current = false
      gsap.to(cursor, {
        scale: 1,
        duration: 0.3,
        ease: 'power2.out'
      })
      gsap.to(dot, {
        scale: 1,
        duration: 0.3,
        ease: 'power2.out'
      })
    }

    // Add event listeners
    document.addEventListener('mousemove', handleMouseMove)

    // Add hover effect to interactive elements
    const interactiveElements = document.querySelectorAll('button, a, input, textarea, [role="button"]')
    interactiveElements.forEach(element => {
      element.addEventListener('mouseenter', handleElementMouseEnter)
      element.addEventListener('mouseleave', handleElementMouseLeave)
    })

    // Handle mouse leave window
    const handleWindowMouseLeave = () => {
      gsap.to([cursor, dot], {
        opacity: 0,
        duration: 0.3,
        ease: 'power2.out'
      })
    }

    const handleWindowMouseEnter = () => {
      gsap.to([cursor, dot], {
        opacity: 1,
        duration: 0.3,
        ease: 'power2.out'
      })
    }

    document.addEventListener('mouseleave', handleWindowMouseLeave)
    document.addEventListener('mouseenter', handleWindowMouseEnter)

    // Set initial position
    gsap.set(cursor, {
      xPercent: -50,
      yPercent: -50,
      opacity: 1
    })
    gsap.set(dot, {
      xPercent: -50,
      yPercent: -50,
      opacity: 1
    })

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleWindowMouseLeave)
      document.removeEventListener('mouseenter', handleWindowMouseEnter)
      document.body.style.cursor = 'auto'
    }
  }, [])

  return (
    <>
      {/* Outer Circle */}
      <div
        ref={cursorRef}
        className="fixed pointer-events-none z-50"
        style={{
          width: '30px',
          height: '30px',
          border: '2px solid rgba(255,255,255,0.5)',
          borderRadius: '50%',
          transform: 'translate(-50%, -50%)'
        }}
      />

      {/* Inner Dot */}
      <div
        ref={dotRef}
        className="fixed pointer-events-none z-50"
        style={{
          width: '6px',
          height: '6px',
          backgroundColor: 'rgba(252, 247, 247, 0.8)',
          borderRadius: '50%',
          transform: 'translate(-50%, -50%)'
        }}
      />
    </>
  )
}
