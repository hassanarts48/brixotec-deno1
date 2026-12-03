'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Calendar, Clock, ArrowRight, User } from 'lucide-react'

const blogPosts = [
  {
    id: 1,
    title: 'Building Scalable SaaS Applications with Next.js',
    excerpt: 'Learn how to architect enterprise-grade SaaS applications using Next.js 14, focusing on performance, security, and user experience.',
    author: 'Sarah Mitchell',
    date: 'March 15, 2024',
    readTime: '8 min read',
    category: 'Development',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&q=80&fit=crop',
    featured: true,
  },
  {
    id: 2,
    title: 'The Future of AI in Web Development',
    excerpt: 'Explore how artificial intelligence is transforming the web development landscape and what it means for developers and businesses.',
    author: 'David Chen',
    date: 'March 10, 2024',
    readTime: '6 min read',
    category: 'AI & ML',
    image: 'https://images.unsplash.com/photo-1677442136039-217806adcc33?w=600&q=80&fit=crop',
  },
  {
    id: 3,
    title: 'Optimizing React Performance: Advanced Techniques',
    excerpt: 'Deep dive into React performance optimization strategies that can significantly improve your application\'s speed and user experience.',
    author: 'Emily Rodriguez',
    date: 'March 5, 2024',
    readTime: '10 min read',
    category: 'Performance',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab0c?w=600&q=80&fit=crop',
  },
  {
    id: 4,
    title: 'Mobile-First Design: Best Practices for 2024',
    excerpt: 'Essential mobile-first design principles and techniques to create responsive, user-friendly websites and applications.',
    author: 'Michael Thompson',
    date: 'February 28, 2024',
    readTime: '7 min read',
    category: 'Design',
    image: 'https://images.unsplash.com/photo-1559028012-72e75b5c1e4e?w=600&q=80&fit=crop',
  },
  {
    id: 5,
    title: 'Cloud Architecture Patterns for Modern Applications',
    excerpt: 'Understanding cloud architecture patterns that enable scalability, reliability, and cost-effectiveness in modern applications.',
    author: 'Alex Kumar',
    date: 'February 20, 2024',
    readTime: '12 min read',
    category: 'Cloud',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80&fit=crop',
  },
  {
    id: 6,
    title: 'Security Best Practices for Web Applications',
    excerpt: 'Comprehensive guide to implementing security measures that protect your web applications from common vulnerabilities.',
    author: 'Lisa Wang',
    date: 'February 15, 2024',
    readTime: '9 min read',
    category: 'Security',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&q=80&fit=crop',
  },
]

const categories = ['All', 'Development', 'AI & ML', 'Design', 'Performance', 'Cloud', 'Security']

function BlogCard({ post, index, isGrid = false }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`relative overflow-hidden rounded-2xl transition-all duration-300 hover:scale-[1.02] ${
        post.featured && !isGrid ? 'lg:col-span-2 lg:row-span-2' : ''
      }`}
      style={{
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.1)',
        backdropFilter: 'blur(8px)',
      }}
    >
      {/* Image */}
      <div className="relative h-48 lg:h-56 overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        
        {/* Category badge */}
        <div className="absolute top-4 left-4">
          <span
            className="px-3 py-1 rounded-full text-xs font-bold"
            style={{
              background: 'rgba(95,196,212,0.9)',
              color: '#1a2332',
              backdropFilter: 'blur(4px)',
            }}
          >
            {post.category}
          </span>
        </div>

        {/* Featured badge */}
        {post.featured && !isGrid && (
          <div className="absolute top-4 right-4">
            <span
              className="px-3 py-1 rounded-full text-xs font-bold"
              style={{
                background: 'linear-gradient(135deg, #1a2332 0%, #1e3a45 100%)',
                color: '#5fc4d4',
                border: '1px solid rgba(95,196,212,0.3)',
              }}
            >
              Featured
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4" style={{ color: '#5fc4d4' }} />
            <span className="text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>
              {post.author}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" style={{ color: '#5fc4d4' }} />
            <span className="text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>
              {post.readTime}
            </span>
          </div>
        </div>

        <h3
          className="font-bold text-white mb-3 leading-tight line-clamp-2"
          style={{ fontSize: isGrid ? '1.1rem' : '1.25rem' }}
        >
          {post.title}
        </h3>

        <p
          className="text-sm leading-relaxed mb-6 line-clamp-3"
          style={{ color: 'rgba(255,255,255,0.6)' }}
        >
          {post.excerpt}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" style={{ color: '#5fc4d4' }} />
            <span className="text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>
              {post.date}
            </span>
          </div>

          <motion.a
            href={`/blog/${post.id}`}
            className="inline-flex items-center gap-2 text-sm font-bold transition-colors duration-200"
            style={{ color: '#5fc4d4' }}
            whileHover={{ x: 3 }}
          >
            Read More
            <ArrowRight className="w-4 h-4" />
          </motion.a>
        </div>
      </div>
    </motion.article>
  )
}

export default function Blog() {
  const headingRef = useRef(null)
  const headingInView = useInView(headingRef, { once: true, amount: 0.4 })
  
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [viewMode, setViewMode] = useState('grid') // 'grid' or 'list'

  const filteredPosts = selectedCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory)

  return (
    <section
      id="blog"
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1a2332 0%, #1e3a45 40%, #1d5a5a 100%)',
        padding: 'clamp(5rem, 10vw, 9rem) 0',
      }}
    >
      {/* Subtle noise texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E")`,
          opacity: 0.4,
        }}
      />

      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{ background: 'linear-gradient(90deg, #1a2332, #5fc4d4, #1a2332)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* ── Heading block ── */}
        <div ref={headingRef} className="mb-16 lg:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold tracking-[0.3em] uppercase mb-4"
            style={{ color: '#5fc4d4' }}
          >
            Insights & Resources
          </motion.p>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-black uppercase leading-none"
              style={{
                fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                color: '#ffffff',
              }}
            >
              BLOG
              <br />
              <span style={{ color: '#5fc4d4' }}>ARTICLES</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-500 max-w-sm text-sm leading-relaxed lg:text-right"
            >
              Stay updated with the latest trends, tutorials, and insights from our expert team.
            </motion.p>
          </div>

          {/* Horizontal rule */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={headingInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 h-px origin-left"
            style={{ background: 'linear-gradient(90deg, #1a2332 0%, #5fc4d4 50%, transparent 100%)' }}
          />
        </div>

        {/* ── Category tabs ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-12"
        >
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className="px-6 py-2 rounded-full text-sm font-bold transition-all duration-200"
                style={{
                  background: selectedCategory === category 
                    ? 'linear-gradient(135deg, #1a2332 0%, #1e3a45 100%)'
                    : 'rgba(255,255,255,0.06)',
                  border: selectedCategory === category 
                    ? '1px solid #5fc4d4'
                    : '1px solid rgba(255,255,255,0.1)',
                  color: selectedCategory === category 
                    ? '#5fc4d4'
                    : 'rgba(255,255,255,0.6)',
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* ── Featured post (masonry layout) ── */}
        <div className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 auto-rows-auto">
            {filteredPosts.map((post, index) => (
              <BlogCard 
                key={post.id} 
                post={post} 
                index={index}
                isGrid={true}
              />
            ))}
          </div>
        </div>

        {/* ── Load more button ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
        >
          <motion.button
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-bold text-sm text-white transition-all duration-300"
            style={{
              background: 'linear-gradient(135deg, #1a2332 0%, #1e3a45 100%)',
              border: '1px solid rgba(95,196,212,0.3)',
            }}
            whileHover={{ 
              scale: 1.05,
              background: 'linear-gradient(135deg, #1e3a45 0%, #1d5a5a 100%)',
            }}
            whileTap={{ scale: 0.95 }}
          >
            Load More Articles
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </motion.div>

      </div>
    </section>
  )
}
