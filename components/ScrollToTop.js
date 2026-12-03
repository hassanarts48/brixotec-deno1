'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp } from 'lucide-react'

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      // Show button when page is scrolled down 300px
      if (window.scrollY > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  const openWhatsApp = () => {
    window.open('https://wa.me/923253873907', '_blank')
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
          {/* WhatsApp Button */}
          <motion.button
            initial={{ opacity: 0, x: 20, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.8 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={openWhatsApp}
            className="flex h-12 w-12 items-center justify-center rounded-full shadow-xl transition-colors focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
            style={{ background: '#25D366', backdropFilter: 'blur(8px)' }}
            aria-label="Contact on WhatsApp"
          >
            <img 
              src="https://cdn.simpleicons.org/whatsapp/FFFFFF" 
              alt="WhatsApp" 
              className="h-6 w-6"
            />
          </motion.button>

          {/* Scroll to Top Button */}
          <motion.button
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="flex h-12 w-12 items-center justify-center rounded-full shadow-xl transition-colors focus:outline-none focus:ring-2 focus:ring-[#5fc4d4] focus:ring-offset-2"
            style={{ background: 'rgba(13,27,42,0.85)', backdropFilter: 'blur(8px)', border: '1px solid rgba(95,196,212,0.3)' }}
            aria-label="Scroll to top"
          >
            <ArrowUp className="h-5 w-5" style={{ color: '#5fc4d4' }} />
          </motion.button>
        </div>
      )}
    </AnimatePresence>
  )
}