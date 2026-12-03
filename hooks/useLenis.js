'use client'

import { useEffect } from 'react'
import Lenis from '@studio-freight/lenis'

export function useLenis(options = {}) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
      ...options
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    // Add Lenis to GSAP ScrollTrigger
    if (typeof window !== 'undefined' && window.gsap && window.ScrollTrigger) {
      lenis.on('scroll', ScrollTrigger.update)
      
      ScrollTrigger.refresh()
    }

    return () => {
      lenis.destroy()
    }
  }, [options])
}
