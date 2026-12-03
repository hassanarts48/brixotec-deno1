'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, ChevronUp, HelpCircle, MessageCircle, Clock, DollarSign, Users, Shield } from 'lucide-react'
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
}

const Orb = ({ style }) => (
  <div
    className="absolute rounded-full pointer-events-none"
    style={{ background: 'radial-gradient(circle, rgba(95,196,212,0.12) 0%, transparent 70%)', ...style }}
  />
)

export default function FAQs() {
  const [openItem, setOpenItem] = useState(null)

  const faqs = [
    {
      id: 1,
      category: 'General',
      question: 'What services do you offer?',
      answer: 'We offer comprehensive web development, mobile app development, UI/UX design, digital marketing, and cybersecurity solutions. Our services are tailored to meet your specific business needs and drive measurable results.',
      icon: <HelpCircle className="w-5 h-5" />
    },
    {
      id: 2,
      category: 'General',
      question: 'How long does a typical project take?',
      answer: 'Project timelines vary based on complexity and scope. A simple website might take 2-4 weeks, while a complex web application could take 3-6 months. We always provide detailed timelines and keep you updated throughout the process.',
      icon: <Clock className="w-5 h-5" />
    },
    {
      id: 3,
      category: 'Pricing',
      question: 'What is your pricing structure?',
      answer: 'Our pricing is project-based and depends on the scope and complexity. We offer flexible payment plans and provide detailed quotes after understanding your requirements. Contact us for a free consultation and custom quote.',
      icon: <DollarSign className="w-5 h-5" />
    },
    {
      id: 4,
      category: 'Process',
      question: 'What is your development process?',
      answer: 'We follow an agile development process: 1) Discovery and planning, 2) Design and prototyping, 3) Development and testing, 4) Deployment and launch, 5) Maintenance and support. We involve you at every stage to ensure alignment.',
      icon: <Users className="w-5 h-5" />
    },
    {
      id: 5,
      category: 'Technical',
      question: 'What technologies do you work with?',
      answer: 'We work with modern technologies including React, Vue.js, Angular, Node.js, Python, AWS, Docker, and various databases. We choose the best technology stack based on your project requirements and scalability needs.',
      icon: <Shield className="w-5 h-5" />
    },
    {
      id: 6,
      category: 'Support',
      question: 'Do you provide ongoing support and maintenance?',
      answer: 'Yes, we offer comprehensive support and maintenance packages. This includes bug fixes, security updates, performance optimization, and feature enhancements. We have different support tiers to match your needs and budget.',
      icon: <MessageCircle className="w-5 h-5" />
    },
    {
      id: 7,
      category: 'Legal',
      question: 'What about intellectual property rights?',
      answer: 'Upon project completion and final payment, all intellectual property rights are transferred to you. You own the code, designs, and all deliverables. We also provide proper documentation and source code access.',
      icon: <Shield className="w-5 h-5" />
    },
    {
      id: 8,
      category: 'Process',
      question: 'How do you ensure project quality?',
      answer: 'We ensure quality through code reviews, automated testing, performance optimization, and regular client feedback sessions. Our team follows coding standards and best practices. We also provide comprehensive testing before deployment.',
      icon: <Shield className="w-5 h-5" />
    }
  ]

  const categories = ['All', 'General', 'Pricing', 'Process', 'Technical', 'Support', 'Legal']

  const toggleItem = (id) => {
    setOpenItem(openItem === id ? null : id)
  }

  const filteredFAQs = faqs

  return (
    <div className="text-[#1a2332]">
      {/* ── HERO ── */}
      <section data-nav="dark" className="relative overflow-hidden flex items-end" style={{ minHeight: '68vh' }}>
        {/* Unsplash background */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1600&q=85&fit=crop"
            alt="FAQ Background"
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.25) saturate(1.2)' }}
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,rgba(13,27,42,0.2) 0%,rgba(13,27,42,0.55) 45%,rgba(13,27,42,0.97) 100%)' }} />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 60% at 20% 60%,rgba(95,196,212,0.13) 0%,transparent 55%)' }} />
        </div>

        {/* Grid texture */}
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(95,196,212,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(95,196,212,0.04) 1px,transparent 1px)', backgroundSize: '72px 72px' }} />

        {/* Decorative circles */}
        <div className="absolute right-[8%] top-[20%] w-40 h-40 rounded-full border border-[#5fc4d4]/15 exp-float exp-spin-slow hidden lg:block" />
        <div className="absolute right-[18%] top-[38%] w-20 h-20 rounded-full border border-[#5fc4d4]/08 exp-float hidden lg:block" style={{ animationDelay: '1.5s' }} />

        {/* Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pb-14 pt-28 lg:pt-32">
          <div className="max-w-3xl">


            <motion.h1 variants={fadeUp} initial="hidden" animate="show" custom={1}
              className="font-black text-white leading-none mb-6 exp-shimmer-text"
              style={{ fontFamily: "'Syne',sans-serif", fontSize: 'clamp(2.8rem,7vw,5.5rem)' }}
            >
              Frequently Asked<br />Questions
            </motion.h1>

            <motion.p variants={fadeUp} initial="hidden" animate="show" custom={2}
              className="text-white/60 text-base md:text-lg leading-relaxed max-w-xl mb-10"
              style={{ fontWeight: 300 }}
            >
              Everything you need to know about our services, process, and how we work with clients.
            </motion.p>

            {/* Stats row */}
            <motion.div variants={fadeUp} initial="hidden" animate="show" custom={3}
              className="flex flex-wrap gap-8"
            >
              {[[faqs.length, 'Questions'], ['24/7', 'Support'], ['100%', 'Transparency']].map(([v, l]) => (
                <div key={l}>
                  <p className="font-black text-white text-2xl leading-none" style={{ fontFamily: "'Syne',sans-serif" }}>{v}</p>
                  <p className="text-white/40 text-xs tracking-widest uppercase mt-0.5">{l}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px]" style={{ background: 'linear-gradient(90deg,#5fc4d4,transparent 50%)' }} />
      </section>

      {/* ── CATEGORY FILTER ── */}
      <section data-nav="light" className="bg-white py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2 border rounded-full font-medium transition-all text-sm"
                style={{ borderColor: '#e5e7eb', color: '#0d1b2a', background: '#fff' }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = '#5fc4d4'
                  e.currentTarget.style.color = '#fff'
                  e.currentTarget.style.borderColor = '#5fc4d4'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = '#fff'
                  e.currentTarget.style.color = '#0d1b2a'
                  e.currentTarget.style.borderColor = '#e5e7eb'
                }}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── FAQs LIST ── */}
      <section data-nav="light" className="pb-20 px-6 bg-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="space-y-4">
            {filteredFAQs.map((faq, index) => (
              <motion.div
                key={faq.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                custom={index}
                className="rounded-2xl border overflow-hidden transition-all duration-300"
                style={{
                  background: openItem === faq.id ? '#fff' : 'rgba(248,251,253,0.9)',
                  borderColor: openItem === faq.id ? 'rgba(95,196,212,0.4)' : 'rgba(229,231,235,1)',
                  boxShadow: openItem === faq.id ? '0 8px 32px rgba(95,196,212,0.1)' : 'none',
                }}
              >
                <button
                  onClick={() => toggleItem(faq.id)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2.5 rounded-xl flex-shrink-0"
                      style={{ background: openItem === faq.id ? 'rgba(95,196,212,0.2)' : 'rgba(95,196,212,0.1)' }}>
                      <div style={{ color: '#5fc4d4' }}>{faq.icon}</div>
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-[#0d1b2a] mb-0.5"
                        style={{ fontFamily: "'Syne', sans-serif" }}>
                        {faq.question}
                      </h3>
                      <span className="text-xs font-medium px-2 py-0.5 rounded-full"
                        style={{ background: 'rgba(95,196,212,0.1)', color: '#3a9aaa' }}>
                        {faq.category}
                      </span>
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: openItem === faq.id ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0 ml-4 w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ background: openItem === faq.id ? 'rgba(95,196,212,0.15)' : 'rgba(229,231,235,0.6)', color: openItem === faq.id ? '#5fc4d4' : '#9ca3af' }}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                </button>

                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{
                    height: openItem === faq.id ? 'auto' : 0,
                    opacity: openItem === faq.id ? 1 : 0
                  }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 pt-1 ml-[52px]">
                    <div className="w-8 h-px mb-4" style={{ background: '#5fc4d4' }} />
                    <p className="text-[#4b5563] leading-relaxed text-sm">{faq.answer}</p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── STILL NEED HELP ── */}
      <section data-nav="dark" className="relative overflow-hidden py-24 px-6"
        style={{ background: 'linear-gradient(135deg, #0d1b2a 0%, #1a2a38 50%, #14303c 100%)' }}>
        <Orb style={{ bottom: -80, right: -80, width: 500, height: 500 }} />
        <Orb style={{ top: -60, left: -60, width: 400, height: 400 }} />
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="mb-10">
            <p className="text-[#5fc4d4] text-xs tracking-[0.35em] uppercase font-semibold mb-4">We're Here</p>
            <h2 className="font-black text-white mb-5 leading-tight"
              style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
              Still Have Questions?
            </h2>
            <p className="text-white/65 text-lg leading-relaxed max-w-xl mx-auto">
              Can't find the answer you're looking for? Our team is ready to help you out.
            </p>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm text-white transition-all"
              style={{ background: '#5fc4d4' }}>
              <MessageCircle className="w-4 h-4" />
              Live Chat Support
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm border transition-all hover:bg-white hover:text-[#0d1b2a]"
              style={{ borderColor: 'rgba(255,255,255,0.25)', color: '#fff' }}>
              Schedule a Call
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* ── QUICK CONTACT ── */}
      <section data-nav="light" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="rounded-3xl p-12 border text-center"
            style={{ background: 'linear-gradient(135deg, rgba(95,196,212,0.05) 0%, rgba(95,196,212,0.02) 100%)', borderColor: 'rgba(95,196,212,0.2)' }}>
            <p className="text-[#5fc4d4] text-xs tracking-[0.35em] uppercase font-semibold mb-3">Contact</p>
            <h3 className="font-black text-[#0d1b2a] mb-4"
              style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(1.8rem, 3.5vw, 2.4rem)' }}>
              Get in Touch
            </h3>
            <p className="text-[#4b5563] text-base leading-relaxed mb-12 max-w-2xl mx-auto">
              Ready to start your project or need more information? We're here to help.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: MessageCircle, title: 'Email Us', detail: 'brixotec@gamil.com' },
                { icon: Users, title: 'Call Us', detail: '03477722607' },
                { icon: HelpCircle, title: 'Office Hours', detail: 'Mon–Fri: 9AM–6PM EST' },
              ].map((item, i) => (
                <motion.div key={item.title}
                  variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i}
                  className="text-center group">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 transition-all group-hover:scale-110"
                    style={{ background: 'rgba(95,196,212,0.12)' }}>
                    <item.icon className="w-7 h-7" style={{ color: '#5fc4d4' }} />
                  </div>
                  <h4 className="font-bold text-[#0d1b2a] mb-2 text-base"
                    style={{ fontFamily: "'Syne', sans-serif" }}>
                    {item.title}
                  </h4>
                  <p className="text-[#6b7280] text-sm">{item.detail}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}