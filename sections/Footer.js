'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

const quickLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Contact Us', href: '/appointment' },
  { label: 'Expertise', href: '/expertise' },
  { label: 'Blog', href: '/blog' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: "FAQ's", href: '/faqs' },
  { label: 'Book an Appointment', href: '/appointment' },
]

const contactItems = [
   { text: '+923253873907', href: 'tel:+923253873907' },
  { text: 'brixotec@gmail.com', href: 'mailto:brixotec@gmail.com' },
  { text: 'G.M abad Faisalabad', href: '#location' },
]

const socials = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61589863434184#',
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/brixotec/',
    svg: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/brixotec/',
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
]

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative overflow-hidden"
      style={{
        background: '#0f1419',
        marginLeft: 'var(--footer-sidebar, 0px)',
      }}
    >
      <style>{`
        @media (min-width: 768px) {
          #footer { --footer-sidebar: 64px; }
        }
      `}</style>

      {/* ── Main footer body ── */}
      <div className="flex flex-col lg:flex-row min-h-[500px]">

        {/* ── Left content ── */}
        <div className="w-full lg:w-[65%] p-8 sm:p-10 lg:p-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16">

            {/* Brand */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="sm:col-span-2 lg:col-span-1"
            >
              <Link href="/" className="inline-block mb-4">
                <img
                  src="/logo.png"
                  alt="Brixotec"
                  className="h-25 w-auto"
                />
              </Link>

              {/* Trustpilot Review Link */}
              <div className="mb-6">
                <a
                  href="https://www.trustpilot.com/review/brixotec.com?_gl=1*8stugk*_gcl_au*MjkwOTI3NTA4LjE3ODAzOTcxMTU.*_ga*NTM4NTA5ODY4LjE3ODAzOTcxMTY.*_ga_11HBWMC274*czE3ODAzOTcxMTUkbzEkZzEkdDE3ODAzOTgyODAkajE1JGwwJGgw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block opacity-80 hover:opacity-100 transition-opacity duration-200"
                >
                  <img
                    src="/logo-white.svg"
                    alt="Trustpilot"
                    className="h-6 w-auto"
                  />
                </a>
              </div>

              <p
                className="text-sm leading-relaxed mb-8"
                style={{ color: 'rgba(255,255,255,0.45)' }}
              >
                Brixotec is a leading digital agency. Through our Global
                Delivery Model, Innovation Network, and Solution Accelerators,
                we help businesses worldwide grow with purpose.
              </p>

              <div className="flex gap-3">
                {socials.map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    whileHover={{ y: -3, color: '#5fc4d4' }}
                    className="w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-200"
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: 'rgba(255,255,255,0.5)',
                    }}
                  >
                    {s.svg}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h5 className="font-bold text-white mb-6 text-sm tracking-widest uppercase">
                Quick Links
              </h5>

              <ul className="space-y-3">
                {quickLinks.map((l) => (
                  <li key={l.label}>
                    <motion.div whileHover={{ x: 5 }}>
                      <Link
                        href={l.href}
                        className="text-sm transition-colors duration-200 hover:text-[#5fc4d4]"
                        style={{ color: 'rgba(255,255,255,0.45)' }}
                      >
                        {l.label}
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.18 }}
            >
              <h5 className="font-bold text-white mb-6 text-sm tracking-widest uppercase">
                Contact Us
              </h5>

              <ul className="space-y-4">
                {contactItems.map((c) => (
                  <li key={c.text}>
                    <a
                      href={c.href}
                      className="text-sm leading-relaxed whitespace-pre-line transition-colors duration-200 hover:text-white"
                      style={{ color: 'rgba(255,255,255,0.45)' }}
                    >
                      {c.text}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

          </div>
        </div>

        {/* ── Right panel ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="w-full lg:w-[35%] relative overflow-hidden"
          style={{ minHeight: '280px' }}
        >
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80&fit=crop"
            alt="Office"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(160deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.85) 100%)',
            }}
          />

          <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
            <h3
              className="font-black text-white text-center leading-tight mb-8"
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: 'clamp(1.2rem, 4vw, 1.8rem)',
              }}
            >
              Have a project in your mind?
            </h3>

            <motion.div
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/appointment"
                className="inline-flex flex-col items-center justify-center rounded-full font-bold text-sm text-center leading-tight"
                style={{
                  width: '120px',
                  height: '120px',
                  border: '2px solid rgba(255,255,255,0.3)',
                  background: 'rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(10px)',
                  color: '#fff',
                  gap: '6px',
                }}
              >
                <span>Contact</span>
                <span>Us</span>

                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 28 28"
                  fill="none"
                  style={{ marginTop: '4px' }}
                >
                  <path
                    d="M6 22L22 6M22 6H10M22 6V18"
                    stroke="#5fc4d4"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </motion.div>
          </div>
        </motion.div>

      </div>

      {/* ── Bottom bar ── */}
      <div
        className="border-t"
        style={{
          borderColor: 'rgba(255,255,255,0.08)',
          padding: '20px 0',
        }}
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            className="text-xs text-center sm:text-left"
            style={{ color: 'rgba(255,255,255,0.35)' }}
          >
            © {new Date().getFullYear()} Brixotec. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}