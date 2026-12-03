'use client'

import { useState } from 'react'
import SideNav from './SideNav'
import Footer from '../sections/Footer'
import CursorFollower from './CursorFollower'
import ScrollToTop from './ScrollToTop'

export default function MainLayout({ children }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <>
      <CursorFollower />
      <SideNav isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      <main className="relative z-10">
        {children}
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}