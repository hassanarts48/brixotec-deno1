'use client'

import { motion } from 'framer-motion'
import { Calendar, Clock, User, ArrowRight, Heart, MessageCircle, Share2, BookOpen, Mail } from 'lucide-react'
import { useState, useCallback } from 'react'
import Link from 'next/link'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
}

const Orb = ({ style }) => (
  <div
    className="absolute rounded-full pointer-events-none"
    style={{ background: 'radial-gradient(circle, rgba(95,196,212,0.13) 0%, transparent 70%)', ...style }}
  />
)

function LazyImage({ src, alt, className = '' }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {!loaded && (
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, rgba(95,196,212,0.15), rgba(13,27,42,0.4))' }}
        />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        className="w-full h-full object-cover transition-opacity duration-700"
        style={{ opacity: loaded ? 1 : 0 }}
      />
    </div>
  )
}

export default function Blog() {
  const [likedPosts, setLikedPosts] = useState(new Set())

  const toggleLike = useCallback((id) => {
    setLikedPosts(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }, [])

  const blogPosts = [
    {
      id: 1,
      title: '10 Essential React Hooks Every Developer Should Know',
      excerpt: 'Discover the most important React hooks that will streamline your development process and improve code quality.',
      author: 'John Smith',
      date: '2024-01-15',
      readTime: '8 min read',
      category: 'Development',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=70&fit=crop',
      tags: ['React', 'JavaScript', 'Hooks'],
      featured: true,
      likes: 142,
      comments: 28,
      accent: '#5fc4d4',
    },
    {
      id: 2,
      title: 'Building Scalable Node.js Applications',
      excerpt: 'Learn best practices for creating Node.js applications that can handle enterprise-level traffic and data.',
      author: 'Sarah Johnson',
      date: '2024-01-10',
      readTime: '12 min read',
      category: 'Backend',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=70&fit=crop',
      tags: ['Node.js', 'Backend', 'Scalability'],
      likes: 98,
      comments: 15,
      accent: '#7c6af7',
    },
    {
      id: 3,
      title: 'UI/UX Trends Shaping the Web in 2024',
      excerpt: 'Explore the latest design trends that are reshaping user interfaces and user experiences this year.',
      author: 'Emily Chen',
      date: '2024-01-05',
      readTime: '6 min read',
      category: 'Design',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=70&fit=crop',
      tags: ['UI/UX', 'Design', 'Trends'],
      likes: 215,
      comments: 42,
      accent: '#f79c42',
    },
    {
      id: 4,
      title: 'Cybersecurity Best Practices for Small Businesses',
      excerpt: 'Essential security measures every small business should implement to protect their digital assets.',
      author: 'Michael Brown',
      date: '2023-12-28',
      readTime: '10 min read',
      category: 'Security',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=70&fit=crop',
      tags: ['Security', 'Best Practices', 'SMB'],
      likes: 176,
      comments: 31,
      accent: '#4cd97b',
    },
    {
      id: 5,
      title: 'The Future of Cloud Computing',
      excerpt: 'How cloud technologies are evolving and what it means for businesses in the coming years.',
      author: 'David Lee',
      date: '2023-12-20',
      readTime: '15 min read',
      category: 'Cloud',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=70&fit=crop',
      tags: ['Cloud', 'AWS', 'Future Tech'],
      likes: 189,
      comments: 23,
      accent: '#5fc4d4',
    },
    {
      id: 6,
      title: 'Mobile-First Development Strategies',
      excerpt: 'Why mobile-first approach is crucial for modern web development and how to implement it effectively.',
      author: 'Lisa Wang',
      date: '2023-12-15',
      readTime: '7 min read',
      category: 'Mobile',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=70&fit=crop',
      tags: ['Mobile', 'Responsive', 'Strategy'],
      likes: 134,
      comments: 19,
      accent: '#7c6af7',
    },
  ]

  const filtered = blogPosts
  const featured = filtered.find(p => p.featured)
  const rest = filtered.filter(p => !p.featured)

  return (
    <div className="text-[#1a2332]">
      <style>{`
        .card-lift { transition: transform 0.35s cubic-bezier(0.22,1,0.36,1), box-shadow 0.35s ease; }
        .card-lift:hover { transform: translateY(-8px); box-shadow: 0 24px 60px rgba(0,0,0,0.15); }
      `}</style>

      {/*
        ╔══════════════════════════════════════════════════════════╗
        ║  SIDE-NAV COLOUR MAP                                    ║
        ║  §0  HERO              dark bg   data-nav="dark"        ║
        ║  §1  FEATURED ARTICLE  white bg  data-nav="light"       ║
        ║  §2  ARTICLE GRID      dark bg   data-nav="dark"        ║
        ║  §3  NEWSLETTER        white bg  data-nav="light"       ║
        ║  §4  CTA               dark bg   data-nav="dark"        ║
        ╚══════════════════════════════════════════════════════════╝
      */}

      {/* ══════════════════════════════════════════════════════
          §0 — HERO  ·  dark  →  nav WHITE
      ══════════════════════════════════════════════════════ */}
      <section data-nav="dark" className="relative overflow-hidden flex items-end" style={{ minHeight: '68vh' }}>

        {/* Unsplash background */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1600&q=85&fit=crop"
            alt="Blog background"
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
              Knowledge Hub
            </motion.p>

            <motion.h1 variants={fadeUp} initial="hidden" animate="show" custom={1}
              className="font-black text-white leading-none mb-6 exp-shimmer-text"
              style={{ fontFamily: "'Syne',sans-serif", fontSize: 'clamp(2.8rem,7vw,5.5rem)' }}
            >
              Stories That Spark Ideas
            </motion.h1>
            <motion.p variants={fadeUp} initial="hidden" animate="show" custom={2}
              className="text-white/60 text-base md:text-lg leading-relaxed max-w-xl mb-10"
              style={{ fontWeight: 300 }}
            >
              Insights, deep-dives and tutorials from the minds at Brixotec — written for builders, by builders.
            </motion.p>

            {/* Stats */}
            <motion.div variants={fadeUp} initial="hidden" animate="show" custom={3}
              className="flex flex-wrap gap-8"
            >
              {[['6+','Articles'],['5+','Topics'],['Weekly','Updates']].map(([v, l]) => (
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

      {/* ══════════════════════════════════════════════════════
          §1 — FEATURED ARTICLE  ·  white  →  nav NAVY
      ══════════════════════════════════════════════════════ */}
      {featured && (
        <section data-nav="light" className="bg-white py-24 md:py-32 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.p
              variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
              className="text-[#5fc4d4] text-xs tracking-[0.35em] uppercase font-semibold mb-4 text-center"
            >
              Editor's Pick
            </motion.p>
            <motion.h2
              variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={1}
              className="font-black text-[#0d1b2a] mb-12 text-center"
              style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(2rem, 4vw, 2.8rem)' }}
            >
              Featured Article
            </motion.h2>

            <motion.div
              variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={2}
              className="rounded-3xl overflow-hidden border shadow-2xl grid lg:grid-cols-2"
              style={{ borderColor: '#e8edf2' }}
            >
              <div className="relative min-h-[280px] lg:min-h-[420px]">
                <LazyImage src={featured.image} alt={featured.title} className="absolute inset-0 w-full h-full" />
                <span
                  className="absolute top-5 left-5 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase"
                  style={{ background: '#5fc4d4', color: '#fff' }}
                >
                  Featured
                </span>
              </div>

              <div className="p-10 lg:p-14 flex flex-col justify-center bg-white">
                <span
                  className="self-start mb-4 px-3 py-1 rounded-full text-xs font-semibold"
                  style={{ background: 'rgba(95,196,212,0.1)', color: '#3a9aaa' }}
                >
                  {featured.category}
                </span>
                <h3
                  className="font-black text-[#0d1b2a] text-2xl lg:text-3xl mb-4 leading-tight"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  {featured.title}
                </h3>
                <p className="text-[#718096] leading-relaxed mb-6">{featured.excerpt}</p>
                <div className="flex flex-wrap gap-4 mb-6 text-xs text-[#a0aec0]">
                  <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5" />{featured.author}</span>
                  <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />
                    {new Date(featured.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                  <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{featured.readTime}</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-8">
                  {featured.tags.map(t => (
                    <span key={t} className="px-2.5 py-1 rounded-full text-[11px] font-medium"
                      style={{ background: 'rgba(95,196,212,0.1)', color: '#3a9aaa' }}>
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-4">
                  <Link
                    href={`/blog/${featured.title.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, '-')}`}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm text-white transition-all hover:scale-105"
                    style={{ background: '#5fc4d4' }}
                  >
                    Read Article <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button
                    onClick={() => toggleLike(featured.id)}
                    className="flex items-center gap-1.5 text-sm font-medium transition-colors"
                    style={{ color: likedPosts.has(featured.id) ? '#e05252' : '#a0aec0' }}
                  >
                    <Heart className="w-4 h-4" fill={likedPosts.has(featured.id) ? 'currentColor' : 'none'} />
                    {featured.likes + (likedPosts.has(featured.id) ? 1 : 0)}
                  </button>
                  <span className="flex items-center gap-1.5 text-sm text-[#a0aec0]">
                    <MessageCircle className="w-4 h-4" />{featured.comments}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* ══════════════════════════════════════════════════════
          §2 — ARTICLE GRID  ·  dark  →  nav WHITE
      ══════════════════════════════════════════════════════ */}
      <section
        data-nav="dark"
        className="relative overflow-hidden py-24 md:py-32 px-6"
        style={{ background: 'linear-gradient(135deg, #0d1b2a 0%, #1a2a38 50%, #14303c 100%)' }}
      >
        <Orb style={{ top: 0, left: '50%', transform: 'translateX(-50%)', width: 600, height: 300 }} />
        <Orb style={{ bottom: -60, right: -80, width: 380, height: 380 }} />

        <div className="relative z-10 max-w-6xl mx-auto">
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-[#5fc4d4] text-xs tracking-[0.35em] uppercase font-semibold mb-4">Latest Posts</p>
            <h2
              className="font-black text-white mb-4"
              style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(2rem, 4vw, 2.8rem)' }}
            >
              Recent Articles
            </h2>
            <p className="text-white/50">
              {rest.length} article{rest.length !== 1 ? 's' : ''} found
            </p>
          </motion.div>

          {rest.length === 0 ? (
            <motion.div
              variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
              className="text-center py-20"
            >
              <Search className="w-14 h-14 mx-auto mb-4" style={{ color: 'rgba(255,255,255,0.2)' }} />
              <p className="text-white/40 text-lg">No articles match your search.</p>
            </motion.div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {rest.map((post, i) => (
                <Link href={`/blog/${post.title.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, '-')}`}>
                  <motion.article
                    key={post.id}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    custom={i}
                    className="card-lift rounded-2xl overflow-hidden cursor-pointer group"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
                  >
                    <div className="relative aspect-video overflow-hidden">
                      <LazyImage
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                        style={{ background: post.accent }}
                      />
                      <span
                        className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-[10px] font-bold tracking-wide uppercase"
                        style={{ background: `${post.accent}25`, color: post.accent, backdropFilter: 'blur(8px)' }}
                      >
                        {post.category}
                      </span>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-3 text-xs text-white/35">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </span>
                        <span>·</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime}</span>
                      </div>

                      <h3
                        className="font-bold text-white text-lg mb-3 leading-snug group-hover:text-[#5fc4d4] transition-colors duration-300 line-clamp-2"
                        style={{ fontFamily: "'Syne', sans-serif" }}
                      >
                        {post.title}
                      </h3>

                      <p className="text-white/45 text-sm leading-relaxed mb-5 line-clamp-2">{post.excerpt}</p>

                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {post.tags.map(t => (
                          <span key={t} className="px-2 py-0.5 rounded-full text-[10px] font-medium"
                            style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.45)' }}>
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                        <div className="flex items-center gap-2 text-xs text-white/35">
                          <div
                            className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold flex-shrink-0"
                            style={{ background: `${post.accent}22`, color: post.accent }}
                          >
                            {post.author.split(' ').map(n => n[0]).join('')}
                          </div>
                          <span>{post.author.split(' ')[0]}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <button
                            onClick={e => { e.stopPropagation(); toggleLike(post.id) }}
                            className="flex items-center gap-1 text-xs transition-colors"
                            style={{ color: likedPosts.has(post.id) ? '#e05252' : 'rgba(255,255,255,0.35)' }}
                          >
                            <Heart className="w-3.5 h-3.5" fill={likedPosts.has(post.id) ? 'currentColor' : 'none'} />
                            {post.likes + (likedPosts.has(post.id) ? 1 : 0)}
                          </button>
                          <span className="flex items-center gap-1 text-xs text-white/35">
                            <MessageCircle className="w-3.5 h-3.5" />{post.comments}
                          </span>
                          <button
                            onClick={e => e.stopPropagation()}
                            className="text-white/30 hover:text-[#5fc4d4] transition-colors"
                          >
                            <Share2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          §3 — NEWSLETTER  ·  white  →  nav NAVY
      ══════════════════════════════════════════════════════ */}
      <section data-nav="light" className="bg-white py-24 md:py-32 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <p className="text-[#5fc4d4] text-xs tracking-[0.35em] uppercase font-semibold mb-4">Stay in the Loop</p>
            <h2
              className="font-black text-[#0d1b2a] mb-6 leading-tight"
              style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(2rem, 4vw, 3rem)' }}
            >
              Get Fresh Insights
              <br />
              <span style={{ color: '#5fc4d4' }}>Every Week</span>
            </h2>
            <p className="text-[#4a5568] leading-relaxed mb-8">
              Join over <strong>4,000 developers and designers</strong> who receive our handcrafted
              newsletter — no spam, only the good stuff.
            </p>
            <ul className="space-y-3">
              {[
                'Weekly curated articles & tutorials',
                'Early access to new content',
                'Exclusive tips from our team',
                'Zero spam. Unsubscribe anytime.',
              ].map((item, i) => (
                <motion.li
                  key={i}
                  variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i * 0.5}
                  className="flex items-center gap-3 text-[#4a5568] text-sm"
                >
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(95,196,212,0.15)' }}
                  >
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#5fc4d4' }} />
                  </div>
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={1}>
            <div
              className="rounded-3xl p-10 shadow-2xl"
              style={{ background: 'linear-gradient(135deg, #0d1b2a 0%, #1a2a38 100%)' }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                style={{ background: 'rgba(95,196,212,0.15)' }}
              >
                <Mail className="w-7 h-7" style={{ color: '#5fc4d4' }} />
              </div>
              <h3 className="font-bold text-white text-xl mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>
                Subscribe to our Newsletter
              </h3>
              <p className="text-white/50 text-sm mb-6">No noise — only high-signal content, straight to your inbox.</p>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full px-5 py-3.5 rounded-xl text-white text-sm placeholder-white/30 focus:outline-none transition-all"
                  style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}
                  onFocus={e => e.target.style.borderColor = '#5fc4d4'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                />
                <input
                  type="email"
                  placeholder="Email address"
                  className="w-full px-5 py-3.5 rounded-xl text-white text-sm placeholder-white/30 focus:outline-none transition-all"
                  style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}
                  onFocus={e => e.target.style.borderColor = '#5fc4d4'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                />
                <button
                  className="w-full py-4 rounded-xl font-semibold text-sm text-white flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
                  style={{ background: '#5fc4d4' }}
                >
                  <BookOpen className="w-4 h-4" /> Subscribe Now
                </button>
              </div>
              <p className="text-white/25 text-xs text-center mt-4">We respect your privacy. Unsubscribe at any time.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          §4 — CTA  ·  dark  →  nav WHITE
      ══════════════════════════════════════════════════════ */}
      <section
        data-nav="dark"
        className="relative overflow-hidden py-24 md:py-32 px-6 text-white text-center"
        style={{ background: 'linear-gradient(135deg, #0d1b2a 0%, #1a2a38 50%, #14303c 100%)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(95,196,212,0.1) 0%, transparent 70%)' }}
        />
        <motion.div
          variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
          className="relative z-10 max-w-3xl mx-auto"
        >
          <p className="text-[#5fc4d4] text-xs tracking-[0.35em] uppercase font-semibold mb-6">Let's Work Together</p>
          <h2
            className="font-black leading-tight mb-6"
            style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            Ready to Build Something
            <br />Extraordinary?
          </h2>
          <p className="text-white/65 text-lg mb-12 max-w-xl mx-auto">
            Let's discuss how we can turn your vision into a digital product people love.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/appointment"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm tracking-wide transition-all duration-300 hover:scale-105"
              style={{ background: '#5fc4d4', color: '#fff' }}
            >
              Start a Project <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/appointment"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm tracking-wide border transition-all duration-300 hover:bg-white hover:text-[#1a2332]"
              style={{ borderColor: 'rgba(255,255,255,0.25)', color: '#fff' }}
            >
              Schedule a Call
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  )
}