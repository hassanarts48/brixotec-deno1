'use client'

import { useEffect } from 'react'
import Hero from '../sections/Hero-New'
import Services from '../sections/Services'
import About from '../sections/About'
import Process from '../sections/Process'
import ProjectShowcase from '../sections/ProjectShowcase'
import TechStack from '../sections/TechStack'
import Testimonials from '../sections/Testimonials'
import Partners from '../sections/Partners'
import Blog from '../sections/Blog'
import CTA from '../sections/CTA'

export default function Home() {
  
  useEffect(() => {
    // Hide default scrollbar for cleaner look
    document.body.style.overflowX = 'hidden'
  }, [])

  return (
    <div className="min-h-screen bg-primary-bg overflow-x-hidden">
      <Hero />
      <Services />
      <About />
      <Process />
      <ProjectShowcase />
      <TechStack />
      <Testimonials />
      {/* <Partners />
      <Blog /> */}
      <CTA />
    </div>
  )
}
