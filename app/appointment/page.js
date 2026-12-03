'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Calendar, Clock, MapPin, Phone, Mail, CheckCircle,
  ArrowRight, User, ChevronLeft, ChevronRight, Globe,
  Briefcase, DollarSign, Zap, Shield, Heart, Loader2
} from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
}

const Orb = ({ style }) => (
  <div className="absolute rounded-full pointer-events-none"
    style={{ background: 'radial-gradient(circle, rgba(95,196,212,0.12) 0%, transparent 70%)', ...style }} />
)

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

const TIME_SLOTS = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '1:00 PM', '1:30 PM',
  '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM',
  '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM',
]

// Fake unavailable slots for realism
const UNAVAILABLE = ['9:30 AM', '11:00 AM', '2:00 PM', '4:00 PM']

const PROJECT_TYPES = [
  { label: 'Web Development', icon: Globe },
  { label: 'Mobile App', icon: Zap },
  { label: 'UI/UX Design', icon: Heart },
  { label: 'E-commerce', icon: DollarSign },
  { label: 'Custom Software', icon: Shield },
  { label: 'Consulting', icon: Briefcase },
]

const BUDGETS = ['< $5K', '$5K–10K', '$10K–25K', '$25K–50K', '$50K+']
const MEETING_TYPES = [
  { id: 'video', label: 'Video Call', sub: 'Google Meet / Zoom', icon: '🎥' },
  { id: 'phone', label: 'Phone Call', sub: '+923253873907', icon: '📞' },
  { id: 'office', label: 'In-Person', sub: 'GM Abad Faisalabad', icon: '🏢' },
]

function MiniCalendar({ selectedDate, onSelect }) {
  const today = new Date()
  const [viewYear, setViewYear] = useState(today.getFullYear())
  const [viewMonth, setViewMonth] = useState(today.getMonth())

  const firstDay = new Date(viewYear, viewMonth, 1).getDay()
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1) }
    else setViewMonth(m => m - 1)
  }
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1) }
    else setViewMonth(m => m + 1)
  }

  const isToday = (d) => d === today.getDate() && viewMonth === today.getMonth() && viewYear === today.getFullYear()
  const isPast = (d) => new Date(viewYear, viewMonth, d) < new Date(today.getFullYear(), today.getMonth(), today.getDate())
  const isWeekend = (d) => { const day = new Date(viewYear, viewMonth, d).getDay(); return day === 0 || day === 6 }
  const isSelected = (d) => selectedDate && selectedDate.getDate() === d && selectedDate.getMonth() === viewMonth && selectedDate.getFullYear() === viewYear

  return (
    <div className="select-none p-4 sm:p-6 bg-white/5 border border-white/10 rounded-2xl">
      {/* Month nav */}
      <div className="flex items-center justify-between mb-6">
        <button onClick={prevMonth} type="button"
          className="w-8 h-8 rounded-full flex items-center justify-center transition-colors hover:bg-white/10 text-white/50 hover:text-white">
          <ChevronLeft className="w-4 h-4" />
        </button>
        <span className="font-bold text-white text-base tracking-wide" style={{ fontFamily: "'Syne', sans-serif" }}>
          {MONTHS[viewMonth]} {viewYear}
        </span>
        <button onClick={nextMonth} type="button"
          className="w-8 h-8 rounded-full flex items-center justify-center transition-colors hover:bg-white/10 text-white/50 hover:text-white">
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 mb-3">
        {DAYS.map(d => (
          <div key={d} className="text-center text-[10px] font-bold tracking-widest text-white/40 uppercase">{d}</div>
        ))}
      </div>

      {/* Date grid */}
      <div className="grid grid-cols-7 gap-1.5">
        {Array.from({ length: firstDay }).map((_, i) => <div key={`e${i}`} />)}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const d = i + 1
          const past = isPast(d)
          const wknd = isWeekend(d)
          const sel = isSelected(d)
          const tod = isToday(d)
          const disabled = past || wknd

          return (
            <button key={d} type="button"
              disabled={disabled}
              onClick={() => !disabled && onSelect(new Date(viewYear, viewMonth, d))}
              className="relative flex items-center justify-center aspect-square w-full rounded-xl text-sm font-semibold transition-all duration-200"
              style={{
                color: disabled ? 'rgba(255,255,255,0.15)' : sel ? '#fff' : tod ? '#5fc4d4' : 'rgba(255,255,255,0.8)',
                background: sel ? '#5fc4d4' : tod && !sel ? 'rgba(95,196,212,0.1)' : 'transparent',
                cursor: disabled ? 'not-allowed' : 'pointer',
                boxShadow: sel ? '0 8px 20px rgba(95,196,212,0.3)' : 'none',
              }}
              onMouseEnter={e => { if (!disabled && !sel) e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
              onMouseLeave={e => { if (!disabled && !sel) e.currentTarget.style.background = 'transparent' }}
            >
              {d}
              {tod && !sel && <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#5fc4d4]" />}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default function Appointment() {
  const [step, setStep] = useState(1) // 1=service, 2=datetime, 3=details, 4=confirm
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedTime, setSelectedTime] = useState(null)
  const [selectedProject, setSelectedProject] = useState(null)
  const [selectedBudget, setSelectedBudget] = useState(null)
  const [selectedMeeting, setSelectedMeeting] = useState('video')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', company: '', message: '' })

  const handleInput = (e) => setFormData(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async () => {
    setIsSubmitting(true)
    setErrorMsg('')

    // Generate unique event ID for deduplication between Pixel and Conversions API
    const eventId = typeof crypto !== 'undefined' && crypto.randomUUID 
      ? crypto.randomUUID() 
      : 'lead_' + Date.now() + '_' + Math.random().toString(36).substring(2, 9);

    try {
      const response = await fetch('/api/appointment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          service: selectedProject?.label,
          budget: selectedBudget,
          date: selectedDate,
          time: selectedTime,
          meetingType: selectedMeeting,
          eventId
        })
      })

      const result = await response.json()

      if (response.ok) {
        // Trigger Meta Pixel client-side event tracking
        if (typeof window !== 'undefined' && window.fbq) {
          window.fbq('track', 'Lead', {
            content_name: selectedProject?.label || 'Consultation',
            value: 0.00,
            currency: 'USD'
          }, { eventID: eventId });
        }
        setSubmitted(true)
      } else {
        setErrorMsg(result.error || 'Failed to send appointment request.')
      }
    } catch (err) {
      setErrorMsg('A network error occurred. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const canNext = () => {
    if (step === 1) return !!selectedProject
    if (step === 2) return selectedDate && selectedTime
    if (step === 3) return formData.name && formData.email
    return true
  }

  const stepLabels = ['Service', 'Date & Time', 'Your Details', 'Confirm']

  return (
    <div className="text-[#0d1b2a]">
      {/* ── HERO ── */}
      <section data-nav="dark" className="relative overflow-hidden flex items-end" style={{ minHeight: '68vh' }}>
        {/* Unsplash background */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1600&q=85&fit=crop"
            alt="Booking Background"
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
            <motion.p variants={fadeUp} initial="hidden" animate="show"
              className="text-[#5fc4d4] text-xs tracking-[0.45em] uppercase font-semibold mb-5 flex items-center gap-3"
              style={{ fontFamily: "'Syne',sans-serif" }}
            >
              <span className="inline-block w-8 h-px bg-[#5fc4d4]" />
              Let's Build Together
            </motion.p>

            <motion.h1 variants={fadeUp} initial="hidden" animate="show" custom={1}
              className="font-black text-white leading-none mb-6 exp-shimmer-text"
              style={{ fontFamily: "'Syne',sans-serif", fontSize: 'clamp(2.8rem,7vw,5.5rem)' }}
            >
              Book a Free<br />Consultation
            </motion.h1>

            <motion.p variants={fadeUp} initial="hidden" animate="show" custom={2}
              className="text-white/60 text-base md:text-lg leading-relaxed max-w-xl mb-10"
              style={{ fontWeight: 300 }}
            >
              30 minutes. No pressure. Just a real conversation about your project and how we can help you grow.
            </motion.p>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px]" style={{ background: 'linear-gradient(90deg,#5fc4d4,transparent 50%)' }} />
      </section>

      {/* ── CONTACT STRIP ── */}
      <section data-nav="light" className="py-10 px-6 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8">
          {[
            { icon: Phone, title: 'Call Us', detail: '+923253873907', sub: 'Mon–Fri 9AM–6PM EST' },
            { icon: Mail, title: 'Email Us', detail: 'brixotec@gmail.com', sub: '24/7 response time' },
            { icon: MapPin, title: 'Visit Us', detail: 'G.M Abad Faisalabad', sub: 'Pakistan' },
          ].map((item, i) => (
            <motion.div key={item.title}
              variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i}
              className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(95,196,212,0.1)' }}>
                <item.icon className="w-6 h-6 text-[#5fc4d4]" />
              </div>
              <div>
                <p className="text-xs font-bold tracking-widest uppercase text-[#94a3b8] mb-1">{item.title}</p>
                <p className="text-base font-bold text-[#1a2332] leading-tight">{item.detail}</p>
                <p className="text-xs font-medium text-[#64748b] mt-1">{item.sub}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── BOOKING FORM ── */}
      <section data-nav="dark" className="py-12 md:py-24 lg:py-32 px-4 sm:px-6 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0d1b2a 0%, #1a2a38 50%, #14303c 100%)' }}>
        <Orb style={{ top: '10%', right: '-10%', width: 600, height: 600 }} />
        <Orb style={{ bottom: '-10%', left: '-10%', width: 500, height: 500 }} />

        <div className="max-w-5xl mx-auto relative z-10">

          {/* Step progress - MOBILE OPTIMIZED */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="mb-10 md:mb-16 overflow-hidden">
            <div className="flex items-center justify-between px-2 sm:px-4">
              {stepLabels.map((label, idx) => {
                const num = idx + 1
                const isActive = num === step
                const isPast = num < step
                return (
                  <div key={label} className="flex items-center flex-1">
                    <div className="flex flex-col items-center relative w-full">
                      {/* Circle */}
                      <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold transition-all duration-300 ${isActive ? 'bg-[#5fc4d4] text-white shadow-[0_0_20px_rgba(95,196,212,0.4)]' : isPast ? 'bg-[#5fc4d4]/20 text-[#5fc4d4]' : 'bg-white/5 text-white/40 border border-white/10'}`}>
                        {isPast ? <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5" /> : num}
                      </div>

                      {/* Label - Hidden on mobile for space */}
                      <span className={`hidden sm:block absolute top-12 whitespace-nowrap text-[10px] sm:text-xs font-bold uppercase tracking-widest ${isActive ? 'text-[#5fc4d4]' : 'text-white/30'}`}>
                        {label}
                      </span>

                      {/* Mobile label - Show only active step */}
                      {isActive && (
                        <span className="block sm:hidden absolute top-10 whitespace-nowrap text-[10px] font-bold uppercase tracking-widest text-[#5fc4d4]">
                          {label}
                        </span>
                      )}
                    </div>

                    {/* Connector line */}
                    {num < 4 && (
                      <div className={`h-[2px] flex-1 mx-1 sm:mx-2 transition-colors duration-300 ${isPast ? 'bg-[#5fc4d4]/40' : 'bg-white/10'}`} />
                    )}
                  </div>
                )
              })}
            </div>
          </motion.div>

          <div className="bg-[#0f1e2e]/80 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12 shadow-2xl relative overflow-hidden">
            {/* Glossy top highlight */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12 sm:py-20">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#5fc4d4]/20 flex items-center justify-center mx-auto mb-6 sm:mb-8 relative">
                  <div className="absolute inset-0 bg-[#5fc4d4]/20 rounded-full animate-ping" />
                  <CheckCircle className="w-10 h-10 sm:w-12 sm:h-12 text-[#5fc4d4] relative z-10" />
                </div>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-4" style={{ fontFamily: "'Syne', sans-serif" }}>Booking Confirmed!</h3>
                <p className="text-white/60 text-base sm:text-lg leading-relaxed max-w-md mx-auto mb-8 sm:mb-10 px-4">
                  Thank you, <strong className="text-white">{formData.name}</strong>. We've sent a calendar invite to <strong className="text-white">{formData.email}</strong>. We look forward to speaking with you!
                </p>
                <button onClick={() => window.location.reload()}
                  className="px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-sm text-white border border-white/20 hover:bg-white/5 transition-all">
                  Book Another Session
                </button>
              </motion.div>
            ) : (
              <div className="min-h-[400px]">
                <AnimatePresence mode="wait">

                  {/* ── STEP 1: SERVICE ── */}
                  {step === 1 && (
                    <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                      <h3 className="text-xl sm:text-2xl font-black text-white mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>What can we help you with?</h3>
                      <p className="text-white/50 text-sm mb-6 sm:mb-8">Select the primary focus of your project.</p>

                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 mb-8 sm:mb-10">
                        {PROJECT_TYPES.map(pt => (
                          <button key={pt.label} onClick={() => setSelectedProject(pt)}
                            className={`p-4 sm:p-6 rounded-xl sm:rounded-2xl border text-left transition-all duration-200 group ${selectedProject?.label === pt.label ? 'border-[#5fc4d4] bg-[#5fc4d4]/10 shadow-[0_0_20px_rgba(95,196,212,0.15)]' : 'border-white/10 bg-white/5 hover:bg-white/10'}`}>
                            <pt.icon className={`w-6 h-6 sm:w-8 sm:h-8 mb-3 sm:mb-4 transition-colors ${selectedProject?.label === pt.label ? 'text-[#5fc4d4]' : 'text-white/40 group-hover:text-white/70'}`} />
                            <div className={`font-bold text-xs sm:text-sm ${selectedProject?.label === pt.label ? 'text-white' : 'text-white/70'}`}>{pt.label}</div>
                          </button>
                        ))}
                      </div>

                      <h3 className="text-base sm:text-lg font-bold text-white mb-3 sm:mb-4">Estimated Budget (Optional)</h3>
                      <div className="flex flex-wrap gap-2 sm:gap-3">
                        {BUDGETS.map(b => (
                          <button key={b} onClick={() => setSelectedBudget(b)}
                            className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-all ${selectedBudget === b ? 'border-[#5fc4d4] bg-[#5fc4d4] text-white shadow-lg' : 'border-white/10 bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'}`}>
                            {b}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* ── STEP 2: DATE & TIME ── */}
                  {step === 2 && (
                    <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                      <h3 className="text-xl sm:text-2xl font-black text-white mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>Choose a Time</h3>
                      <p className="text-white/50 text-sm mb-6 sm:mb-8">All times are in Eastern Standard Time (EST).</p>

                      <div className="grid md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4">Select Date</p>
                          <MiniCalendar selectedDate={selectedDate} onSelect={setSelectedDate} />
                        </div>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4">Select Time</p>
                          {selectedDate ? (
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 max-h-[300px] overflow-y-auto pr-2 custom-scroll">
                              {TIME_SLOTS.map(t => {
                                const unv = UNAVAILABLE.includes(t) && selectedDate.getDate() % 2 === 0
                                const sel = selectedTime === t
                                return (
                                  <button key={t} disabled={unv} onClick={() => setSelectedTime(t)}
                                    className={`py-2.5 sm:py-3 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-bold transition-all ${unv ? 'bg-white/5 text-white/20 cursor-not-allowed border border-transparent' : sel ? 'bg-[#5fc4d4] text-white border border-[#5fc4d4] shadow-[0_0_15px_rgba(95,196,212,0.4)]' : 'bg-white/5 text-white/70 border border-white/10 hover:border-[#5fc4d4]/50 hover:text-white'}`}>
                                    {t}
                                  </button>
                                )
                              })}
                            </div>
                          ) : (
                            <div className="h-full flex flex-col items-center justify-center text-center p-6 sm:p-8 bg-white/5 rounded-2xl border border-white/5 border-dashed">
                              <Calendar className="w-8 h-8 sm:w-10 sm:h-10 text-white/20 mb-3 sm:mb-4" />
                              <p className="text-xs sm:text-sm font-medium text-white/40">Please select a date first to view available time slots.</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* ── STEP 3: DETAILS ── */}
                  {step === 3 && (
                    <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                      <h3 className="text-xl sm:text-2xl font-black text-white mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>Your Details</h3>
                      <p className="text-white/50 text-sm mb-6 sm:mb-8">Tell us a bit about yourself and your company.</p>

                      <div className="grid md:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-widest text-white/50 mb-2">Full Name *</label>
                          <input type="text" name="name" value={formData.name} onChange={handleInput} placeholder="Jane Doe"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 sm:px-5 py-3 sm:py-4 text-sm sm:text-base text-white placeholder-white/20 focus:outline-none focus:border-[#5fc4d4] focus:ring-1 focus:ring-[#5fc4d4] transition-all" />
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-widest text-white/50 mb-2">Work Email *</label>
                          <input type="email" name="email" value={formData.email} onChange={handleInput} placeholder="jane@company.com"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 sm:px-5 py-3 sm:py-4 text-sm sm:text-base text-white placeholder-white/20 focus:outline-none focus:border-[#5fc4d4] focus:ring-1 focus:ring-[#5fc4d4] transition-all" />
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-widest text-white/50 mb-2">Phone Number</label>
                          <input type="tel" name="phone" value={formData.phone} onChange={handleInput} placeholder="+1 (555) 000-0000"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 sm:px-5 py-3 sm:py-4 text-sm sm:text-base text-white placeholder-white/20 focus:outline-none focus:border-[#5fc4d4] focus:ring-1 focus:ring-[#5fc4d4] transition-all" />
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-widest text-white/50 mb-2">Company Name</label>
                          <input type="text" name="company" value={formData.company} onChange={handleInput} placeholder="Acme Corp"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 sm:px-5 py-3 sm:py-4 text-sm sm:text-base text-white placeholder-white/20 focus:outline-none focus:border-[#5fc4d4] focus:ring-1 focus:ring-[#5fc4d4] transition-all" />
                        </div>
                      </div>

                      <div className="mb-6 sm:mb-8">
                        <label className="block text-xs font-bold uppercase tracking-widest text-white/50 mb-2">Meeting Preference</label>
                        <div className="grid sm:grid-cols-3 gap-3 sm:gap-4">
                          {MEETING_TYPES.map(m => (
                            <button key={m.id} onClick={() => setSelectedMeeting(m.id)}
                              className={`flex items-start gap-2 sm:gap-3 p-3 sm:p-4 rounded-xl border transition-all text-left ${selectedMeeting === m.id ? 'border-[#5fc4d4] bg-[#5fc4d4]/10' : 'border-white/10 bg-white/5 hover:border-white/30'}`}>
                              <span className="text-lg sm:text-xl">{m.icon}</span>
                              <div className="min-w-0">
                                <div className={`text-xs sm:text-sm font-bold truncate ${selectedMeeting === m.id ? 'text-white' : 'text-white/70'}`}>{m.label}</div>
                                <div className="text-[9px] sm:text-[10px] text-white/40 mt-0.5 truncate">{m.sub}</div>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-white/50 mb-2">Anything else we should know?</label>
                        <textarea name="message" value={formData.message} onChange={handleInput} rows={3} placeholder="Brief details about your project or specific topics you'd like to cover..."
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 sm:px-5 py-3 sm:py-4 text-sm sm:text-base text-white placeholder-white/20 focus:outline-none focus:border-[#5fc4d4] focus:ring-1 focus:ring-[#5fc4d4] transition-all resize-none" />
                      </div>
                    </motion.div>
                  )}

                  {/* ── STEP 4: CONFIRM ── */}
                  {step === 4 && (
                    <motion.div key="s4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                      <h3 className="text-xl sm:text-2xl font-black text-white mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>Review & Confirm</h3>
                      <p className="text-white/50 text-sm mb-6 sm:mb-8">Please double check your details before submitting.</p>

                      <div className="bg-white/5 border border-white/10 rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 mb-6 sm:mb-8 space-y-5 sm:space-y-6">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pb-5 sm:pb-6 border-b border-white/10">
                          <div>
                            <p className="text-xs font-bold tracking-widest uppercase text-white/40 mb-1">Service Requested</p>
                            <p className="text-base sm:text-lg font-bold text-[#5fc4d4]">{selectedProject?.label}</p>
                          </div>
                          {selectedBudget && (
                            <div className="sm:text-right">
                              <p className="text-xs font-bold tracking-widest uppercase text-white/40 mb-1">Est. Budget</p>
                              <p className="text-sm sm:text-base font-semibold text-white">{selectedBudget}</p>
                            </div>
                          )}
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-12 pb-5 sm:pb-6 border-b border-white/10">
                          <div>
                            <p className="text-xs font-bold tracking-widest uppercase text-white/40 mb-2">When</p>
                            <p className="text-sm sm:text-base text-white font-medium flex items-center gap-2"><Calendar className="w-4 h-4 text-[#5fc4d4] flex-shrink-0" /> <span className="truncate">{selectedDate?.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span></p>
                            <p className="text-sm sm:text-base text-white font-medium flex items-center gap-2 mt-2"><Clock className="w-4 h-4 text-[#5fc4d4] flex-shrink-0" /> {selectedTime} EST</p>
                          </div>
                          <div>
                            <p className="text-xs font-bold tracking-widest uppercase text-white/40 mb-2">How</p>
                            <p className="text-sm sm:text-base text-white font-medium flex items-center gap-2">
                              <span>{MEETING_TYPES.find(m => m.id === selectedMeeting)?.icon}</span> <span className="truncate">{MEETING_TYPES.find(m => m.id === selectedMeeting)?.label}</span>
                            </p>
                          </div>
                        </div>

                        <div>
                          <p className="text-xs font-bold tracking-widest uppercase text-white/40 mb-2">Your Details</p>
                          <div className="grid sm:grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm">
                            <p className="text-white truncate"><span className="text-white/40">Name:</span> {formData.name}</p>
                            <p className="text-white truncate"><span className="text-white/40">Email:</span> {formData.email}</p>
                            {formData.company && <p className="text-white truncate"><span className="text-white/40">Company:</span> {formData.company}</p>}
                            {formData.phone && <p className="text-white truncate"><span className="text-white/40">Phone:</span> {formData.phone}</p>}
                          </div>
                        </div>
                      </div>

                      {errorMsg && (
                        <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-semibold flex items-center gap-2">
                          <Shield className="w-4 h-4 flex-shrink-0" /> <span>{errorMsg}</span>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {/* Navigation buttons */}
            {!submitted && (
              <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-white/10 flex items-center justify-between gap-3">
                <button
                  onClick={() => setStep(s => Math.max(1, s - 1))}
                  className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold transition-colors ${step === 1 ? 'opacity-0 pointer-events-none' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
                >
                  <ChevronLeft className="w-4 h-4" /> <span className="hidden sm:inline">Back</span>
                </button>

                {step < 4 ? (
                  <button
                    onClick={() => setStep(s => Math.min(4, s + 1))}
                    disabled={!canNext()}
                    className={`flex items-center gap-2 px-5 sm:px-8 py-2.5 sm:py-3.5 rounded-full text-xs sm:text-sm font-bold transition-all ${canNext() ? 'bg-[#5fc4d4] text-white hover:scale-105 shadow-[0_5px_20px_rgba(95,196,212,0.3)]' : 'bg-white/5 text-white/30 cursor-not-allowed'}`}
                  >
                    Next <span className="hidden sm:inline">Step</span> <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="flex items-center gap-2 px-5 sm:px-8 py-2.5 sm:py-3.5 rounded-full text-xs sm:text-sm font-bold bg-[#5fc4d4] text-white hover:scale-105 shadow-[0_5px_20px_rgba(95,196,212,0.3)] disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-wait transition-all"
                  >
                    {isSubmitting ? (
                      <><Loader2 className="w-4 h-4 animate-spin" /> <span className="hidden sm:inline">Confirming...</span></>
                    ) : (
                      <><CheckCircle className="w-4 h-4" /> <span className="hidden sm:inline">Confirm</span> <span className="sm:hidden">Book</span></>
                    )}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── WHAT TO EXPECT ── */}
      <section data-nav="light" className="py-16 md:py-24 lg:py-32 px-6 bg-[#f8fafc] border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16">
            <p className="text-[#5fc4d4] text-xs tracking-[0.45em] uppercase font-semibold mb-3 flex items-center justify-center gap-3" style={{ fontFamily: "'Syne',sans-serif" }}>
              <span className="w-8 h-px bg-[#5fc4d4]" />
              The Process
              <span className="w-8 h-px bg-[#5fc4d4]" />
            </p>
            <h2 className="font-black text-[#1a2332] leading-tight px-4" style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
              What Happens Next
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
            {[
              { n: '01', icon: User, title: 'Discovery Call', body: 'A relaxed 30-minute conversation where we learn about your goals, challenges, and ideas — no sales pitch, just listening.' },
              { n: '02', icon: Calendar, title: 'Custom Proposal', body: 'Within 48 hours we send a detailed plan with scope, timeline, and transparent pricing tailored to your project.' },
              { n: '03', icon: CheckCircle, title: 'Project Kickoff', body: 'Once you\'re happy, we hit the ground running — daily standups, weekly demos, and full access to our project board.' },
            ].map((item, i) => (
              <motion.div key={item.n}
                variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i}
                className="rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 bg-white border border-gray-100 shadow-sm relative overflow-hidden group hover:shadow-xl transition-shadow">
                <div className="absolute top-0 right-0 w-32 h-32 rounded-full pointer-events-none transition-transform duration-500 group-hover:scale-150"
                  style={{ background: 'radial-gradient(circle, rgba(95,196,212,0.05) 0%, transparent 70%)', transform: 'translate(40%, -40%)' }} />

                <span className="absolute top-4 sm:top-6 right-6 sm:right-8 font-black text-5xl sm:text-6xl text-gray-50/50 select-none group-hover:text-[#5fc4d4]/5 transition-colors"
                  style={{ fontFamily: "'Syne', sans-serif" }}>{item.n}</span>
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center mb-5 sm:mb-6 relative z-10"
                  style={{ background: 'rgba(95,196,212,0.1)' }}>
                  <item.icon className="w-6 h-6 sm:w-7 sm:h-7 text-[#5fc4d4]" />
                </div>
                <h3 className="font-bold text-[#1a2332] text-lg sm:text-xl mb-3 sm:mb-4 relative z-10" style={{ fontFamily: "'Syne', sans-serif" }}>{item.title}</h3>
                <p className="text-[#64748b] text-sm leading-relaxed relative z-10">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <style jsx>{`
        .custom-scroll::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scroll::-webkit-scrollbar-track {
          background: rgba(255,255,255,0.05);
          border-radius: 10px;
        }
        .custom-scroll::-webkit-scrollbar-thumb {
          background: rgba(95,196,212,0.3);
          border-radius: 10px;
        }
        .custom-scroll::-webkit-scrollbar-thumb:hover {
          background: rgba(95,196,212,0.5);
        }
      `}</style>
    </div>
  )
}