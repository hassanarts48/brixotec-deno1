'use client'

import { motion } from 'framer-motion'
import { Calendar, Clock, User, ArrowRight, Heart, MessageCircle, Share2, Facebook, Twitter, Linkedin } from 'lucide-react'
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

export default function ArticlePage({ params }) {
  const [likedPosts, setLikedPosts] = useState(new Set())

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
      content: `
React hooks have revolutionized how we write React components. In this comprehensive guide, we'll explore the most essential hooks that every developer should have in their toolkit.

## useState Hook

The useState hook is the foundation of state management in functional components. It allows you to add state to functional components without converting them to class components.

\`\`\`javascript
const [count, setCount] = useState(0);
\`\`\`

## useEffect Hook

The useEffect hook lets you perform side effects in functional components. It's similar to componentDidMount and componentDidUpdate in class components.

\`\`\`javascript
useEffect(() => {
  // Side effect logic here
}, [dependencies]);
\`\`\`

## useContext Hook

The useContext hook lets you consume context values without prop drilling. It's perfect for sharing global state across your application.

## Custom Hooks

You can create custom hooks to extract and reuse stateful logic between components. This promotes code reusability and cleaner component architecture.

## Best Practices

- Always call hooks at the top level of your component
- Only call hooks from React functions
- Use the ESLint plugin for hooks to catch common mistakes
- Consider using useCallback and useMemo for performance optimization

Mastering these hooks will make you a more efficient React developer.
      `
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
      content: `
Building scalable Node.js applications requires careful planning and the right architecture. In this article, we'll explore the key principles and best practices.

## Architecture Patterns

### Microservices vs Monolith

Understanding when to use microservices versus a monolithic architecture is crucial for scalability.

**Microservices:**
- Independent services
- Easier to scale individual components
- More complex to manage initially

**Monolith:**
- Simpler to develop initially
- Harder to scale individual features
- Better for small to medium applications

### Event-Driven Architecture

Using event-driven patterns can help decouple your services and improve responsiveness:

\`\`\`javascript
// Event-driven example
const eventEmitter = new EventEmitter();

eventEmitter.on('user:registered', (user) => {
  // Handle user registration
});
\`\`\`

## Performance Optimization

### Database Connection Pooling

Always use connection pooling to manage database connections efficiently:

\`\`\`javascript
const pool = mysql.createPool({
  connectionLimit: 10,
  host: 'localhost',
  user: 'root',
  password: 'password',
  database: 'myapp'
});
\`\`\`

### Caching Strategies

Implement multi-level caching:
- In-memory cache for frequently accessed data
- Redis for distributed caching
- CDN for static assets

## Monitoring and Scaling

Set up proper monitoring to track performance metrics and automatically scale based on load.

By following these practices, your Node.js applications will be ready for enterprise-level traffic.
      `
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
      content: `
The world of UI/UX design is constantly evolving. Let's explore the trends that are defining 2024 and beyond.

## AI-Powered Design Tools

Artificial intelligence is revolutionizing how designers work:

- **Figma AI plugins** for automated layouts
- **Adobe Firefly** for generative design
- **Midjourney** for concept visualization

These tools are not replacing designers but augmenting their capabilities.

## Immersive Experiences

### WebXR and Spatial Computing

Extended Reality (XR) is becoming mainstream:

- **AR filters** for social media
- **VR shopping experiences**
- **3D product visualization**

### Voice User Interfaces

Voice-first design is gaining traction:
- **Voice commands** for accessibility
- **Conversational interfaces** for natural interaction

## Design Systems 2.0

Modern design systems are evolving:

- **Component-driven development**
- **Design tokens** for consistency
- **Automated documentation**

## Sustainability in Design

Eco-conscious design is becoming a priority:
- **Dark mode** for energy efficiency
- **Optimized assets** for faster loading
- **Sustainable color palettes**

## What's Next?

The future of UI/UX design is exciting and full of possibilities. Stay curious and keep learning!

By embracing these trends, you'll create experiences that users love and remember.
      `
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
      content: `
Cybersecurity is not just for large enterprises. Small businesses are increasingly becoming targets, making security essential.

## Risk Assessment

Start by understanding your specific risks:

### Common Threats
- **Phishing attacks** - 90% of data breaches start with phishing
- **Ransomware** - Can lock you out of your own systems
- **Insider threats** - Often overlooked but dangerous
- **Supply chain attacks** - Compromise through third-party vendors

### Vulnerability Scanning

Regular security assessments are crucial:

\`\`\`bash
# Basic security scan
nmap -sV target.com
nikto -h target.com
\`\`\`

## Essential Security Measures

### Multi-Factor Authentication

Never rely on passwords alone:

\`\`\`javascript
// 2FA implementation example
const speakeasy = require('speakeasy');
const secret = speakeasy.generateSecret();
\`\`\`

### Regular Updates

Keep all systems updated:
- Operating systems
- Software applications
- Security patches
- Firmware on devices

### Employee Training

Your team is your first line of defense:
- Security awareness training
- Phishing simulation exercises
- Clear security policies
- Incident response procedures

## Data Protection

### Encryption

Encrypt sensitive data both at rest and in transit:

\`\`\`javascript
// Example encryption
const crypto = require('crypto');
const algorithm = 'aes-256-cbc';
\`\`\`

### Backup Strategy

3-2-1 backup rule:
- **3** copies of important data
- **2** different storage media
- **1** off-site backup

## Incident Response

Have a clear plan:
- **Detection** - Monitor and identify breaches
- **Containment** - Isolate affected systems
- **Eradication** - Remove threats
- **Recovery** - Restore from backups
- **Lessons** - Document and improve

Security is an ongoing process, not a one-time setup. Regular reviews and updates are essential.
      `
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
      content: `
Cloud computing has transformed how businesses operate. Let's explore what the future holds.

## Current Trends

### Multi-Cloud Strategy

Companies are avoiding vendor lock-in by using multiple cloud providers:

- **AWS** for compute and storage
- **Azure** for enterprise integration
- **Google Cloud** for AI/ML workloads
- **Specialized providers** for specific needs

### Serverless Architecture

Serverless is becoming the default:

\`\`\`javascript
// Serverless function example
exports.handler = async (event) => {
  // Business logic here
  return {
    statusCode: 200,
    body: JSON.stringify({ message: 'Success' })
  };
};
\`\`\`

### Edge Computing

Processing data closer to users:
- **Reduced latency** for better user experience
- **Bandwidth optimization** for cost savings
- **Offline capabilities** for reliability

## Emerging Technologies

### Quantum Computing

While still emerging, quantum computing promises:
- **Exponential speedup** for specific problems
- **Enhanced cryptography** for security
- **Complex simulations** for research

### AI Integration

AI is becoming a core cloud service:
- **Machine learning platforms**
- **Automated resource management**
- **Predictive scaling**
- **Intelligent monitoring**

## Best Practices

### Cost Optimization

- **Right-sizing** instances
- **Auto-scaling** policies
- **Reserved instances** for steady workloads
- **Spot instances** for flexible workloads

### Security in the Cloud

- **Zero-trust architecture**
- **Encryption everywhere**
- **Identity and access management**
- **Compliance automation**

The future of cloud is about flexibility, intelligence, and efficiency. Stay ahead of these trends.
      `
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
      content: `
Mobile-first development is no longer optional—it's essential. Let's explore why and how to implement it.

## Why Mobile-First?

### User Behavior
- **80%** of users browse primarily on mobile
- **Mobile conversion rates** are typically higher
- **Google's mobile-first indexing** affects SEO

### Performance Benefits
- **Faster loading** on mobile networks
- **Better battery life** on mobile devices
- **Improved user experience** across all devices

## Implementation Strategy

### Progressive Enhancement

Start with basic functionality, then enhance:

\`\`\`css
/* Mobile-first CSS */
.mobile-only {
  display: block;
}

.desktop-only {
  display: none;
}

/* Progressive enhancement */
@media (min-width: 768px) {
  .mobile-only {
    display: none;
  }
  
  .desktop-only {
    display: block;
  }
}
\`\`\`

### Touch vs Click

Design for touch interactions:

\`\`\`javascript
// Touch-friendly interactions
const handleTouch = (e) => {
  // Larger tap targets
  // Swipe gestures
  // Touch feedback
};
\`\`\`

## Technical Considerations

### Responsive Images

\`\`\`html
<!-- Responsive images -->
<img 
  src="image-small.jpg" 
  srcset="image-medium.jpg 768w, image-large.jpg 1200w"
  sizes="(max-width: 768px) 100vw, 50vw"
  alt="Responsive image"
  loading="lazy"
/>
\`\`\`

### Performance Optimization

- **Critical CSS** for above-the-fold content
- **Lazy loading** for images and components
- **Service workers** for offline functionality
- **Minified assets** for faster loading

## Testing Strategy

### Device Testing
Test on actual devices, not just emulators:
- **iOS devices** (iPhone, iPad)
- **Android devices** (various manufacturers)
- **Screen readers** for accessibility

### Network Simulation
Test under different network conditions:
- **3G/4G** for mobile networks
- **WiFi** for desktop
- **Offline scenarios** for reliability

Mobile-first development ensures your application works perfectly for the majority of your users, regardless of device.
      `
    }
  ]

  const toggleLike = useCallback((id) => {
    setLikedPosts(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }, [])

  // Find the article based on slug OR id (supports both /blog/my-title and /blog/1)
  const article = blogPosts.find(post => 
    post.id.toString() === params.slug || 
    post.title.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, '-') === params.slug
  )

  if (!article) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center text-[#0d1b2a]">
        <div className="text-center">
          <h1 className="text-2xl font-black mb-4" style={{ fontFamily: "'Syne', sans-serif" }}>Article Not Found</h1>
          <p className="text-[#64748b] mb-8">The article you're looking for doesn't exist.</p>
          <Link href="/blog" className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white text-sm font-semibold transition-all hover:scale-105" style={{ background: '#5fc4d4' }}>
            ← Back to Blog
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="text-[#1a2332]">
      
      {/* ── HERO ── */}
      <section data-nav="dark" className="relative overflow-hidden flex items-end" style={{ minHeight: '68vh' }}>
        {/* Unsplash background */}
        <div className="absolute inset-0">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.25) saturate(1.2)' }}
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,rgba(13,27,42,0.3) 0%,rgba(13,27,42,0.65) 45%,rgba(13,27,42,0.97) 100%)' }} />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 60% at 20% 60%,rgba(95,196,212,0.15) 0%,transparent 55%)' }} />
        </div>

        {/* Grid texture */}
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(95,196,212,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(95,196,212,0.05) 1px,transparent 1px)', backgroundSize: '72px 72px' }} />

        {/* Decorative circles */}
        <div className="absolute right-[8%] top-[20%] w-40 h-40 rounded-full border border-[#5fc4d4]/15 exp-float exp-spin-slow hidden lg:block" />
        <div className="absolute right-[18%] top-[38%] w-20 h-20 rounded-full border border-[#5fc4d4]/08 exp-float hidden lg:block" style={{ animationDelay: '1.5s' }} />

        {/* Content */}
        <div className="relative z-10 w-full max-w-4xl mx-auto px-6 sm:px-10 lg:px-16 pb-14 pt-28 lg:pt-32 text-center">
          <motion.div variants={fadeUp} initial="hidden" animate="show" className="flex items-center justify-center gap-3 mb-6">
            <span className="inline-block w-8 h-px bg-[#5fc4d4]" />
            <span className="text-[#5fc4d4] text-xs tracking-[0.45em] uppercase font-semibold">
              {article.category}
            </span>
            <span className="inline-block w-8 h-px bg-[#5fc4d4]" />
          </motion.div>

          <motion.h1 variants={fadeUp} initial="hidden" animate="show" custom={1}
            className="font-black text-white leading-tight mb-6 exp-shimmer-text"
            style={{ fontFamily: "'Syne',sans-serif", fontSize: 'clamp(2.2rem, 5vw, 4rem)' }}
          >
            {article.title}
          </motion.h1>

          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={2}
            className="text-white/70 text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-10"
            style={{ fontWeight: 300 }}
          >
            {article.excerpt}
          </motion.p>
          
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={3}
            className="flex flex-wrap items-center justify-center gap-6 text-sm text-white/60"
          >
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold bg-[#5fc4d4]/20 text-[#5fc4d4]">
                {article.author.split(' ').map(n => n[0]).join('')}
              </div>
              <span className="font-semibold text-white/90">{article.author}</span>
            </div>
            <span className="w-1 h-1 rounded-full bg-white/30" />
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {new Date(article.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </div>
            <span className="w-1 h-1 rounded-full bg-white/30" />
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {article.readTime}
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px]" style={{ background: 'linear-gradient(90deg,transparent 20%, #5fc4d4 50%, transparent 80%)' }} />
      </section>

      {/* ── ARTICLE CONTENT ── */}
      <section data-nav="light" className="py-20 md:py-28 px-6 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle,rgba(95,196,212,0.06) 0%,transparent 70%)', transform: 'translate(40%,-40%)' }} />

        <div className="max-w-3xl mx-auto relative z-10">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="mb-12 flex flex-col sm:flex-row gap-6 items-center justify-between border-b border-gray-100 pb-6"
          >
            <Link href="/blog" className="inline-flex items-center gap-2 text-[#5fc4d4] font-semibold text-sm hover:text-[#41a2b0] transition-colors">
              ← Back to Blog
            </Link>
            
            <div className="flex items-center gap-4">
              <button
                onClick={() => toggleLike(article.id)}
                className="flex items-center gap-1.5 text-sm font-semibold transition-colors"
                style={{ color: likedPosts.has(article.id) ? '#e05252' : '#94a3b8' }}
              >
                <Heart className="w-4 h-4" fill={likedPosts.has(article.id) ? 'currentColor' : 'none'} />
                {article.likes + (likedPosts.has(article.id) ? 1 : 0)}
              </button>
              <span className="flex items-center gap-1.5 text-sm font-semibold text-[#94a3b8]">
                <MessageCircle className="w-4 h-4" />
                {article.comments}
              </span>
              <div className="flex items-center gap-2 ml-2">
                <button className="w-8 h-8 rounded-full flex items-center justify-center bg-gray-50 text-gray-400 hover:bg-[#5fc4d4]/10 hover:text-[#5fc4d4] transition-colors">
                  <Twitter className="w-3.5 h-3.5" />
                </button>
                <button className="w-8 h-8 rounded-full flex items-center justify-center bg-gray-50 text-gray-400 hover:bg-[#5fc4d4]/10 hover:text-[#5fc4d4] transition-colors">
                  <Linkedin className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={1}
            className="prose prose-lg max-w-none prose-headings:font-black prose-headings:text-[#1a2332] prose-headings:font-syne prose-p:text-[#475569] prose-p:leading-[1.8] prose-a:text-[#5fc4d4] prose-a:no-underline hover:prose-a:underline prose-code:text-[#5fc4d4] prose-code:bg-[#5fc4d4]/10 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:font-medium prose-pre:bg-[#0f172a] prose-pre:text-gray-100 prose-pre:rounded-xl prose-pre:shadow-lg prose-strong:text-[#1a2332] prose-li:text-[#475569]">
            {article.content.split('\n').map((paragraph, index) => {
              if (paragraph.trim().startsWith('## ')) {
                return <h2 key={index} className="text-3xl mt-12 mb-6" style={{ fontFamily: "'Syne', sans-serif" }}>{paragraph.replace('##', '').trim()}</h2>
              } else if (paragraph.trim().startsWith('### ')) {
                return <h3 key={index} className="text-2xl mt-8 mb-4" style={{ fontFamily: "'Syne', sans-serif" }}>{paragraph.replace('###', '').trim()}</h3>
              } else if (paragraph.trim().startsWith('```')) {
                return null
              } else if (paragraph.trim().startsWith('- ')) {
                return <li key={index} className="ml-4 mb-2 flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5fc4d4] mt-2.5 flex-shrink-0" />
                  <span>{paragraph.replace('-', '').trim()}</span>
                </li>
              } else if (paragraph.trim()) {
                return <p key={index} className="mb-6">{paragraph}</p>
              }
              return null
            })}
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={2}
            className="mt-12 pt-8 border-t border-gray-100"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm font-bold text-[#1a2332] mr-2">Tags:</span>
              {article.tags.map(tag => (
                <span key={tag} className="px-3.5 py-1.5 rounded-full text-xs font-semibold"
                  style={{ background: 'rgba(95,196,212,0.1)', color: '#3a9aaa', border: '1px solid rgba(95,196,212,0.2)' }}>
                  #{tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── RELATED ARTICLES ── */}
      <section data-nav="light" className="py-20 md:py-28 px-6 bg-[#f8fafc] border-t border-gray-100 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle,rgba(95,196,212,0.07) 0%,transparent 70%)', transform: 'translate(-40%,40%)' }} />

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-[#5fc4d4] text-xs tracking-[0.45em] uppercase font-semibold mb-3" style={{ fontFamily: "'Syne',sans-serif" }}>Keep Reading</p>
            <h2 className="font-black text-[#1a2332] leading-tight" style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(1.8rem, 4vw, 2.8rem)' }}>
              Related Articles
            </h2>
          </motion.div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts
              .filter(post => post.id !== article.id && post.category === article.category)
              .slice(0, 3)
              .map((post, i) => (
                <motion.article
                  key={post.id}
                  variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i}
                  className="group relative rounded-2xl overflow-hidden bg-white border cursor-pointer hover:shadow-xl transition-all duration-400"
                  style={{ border: '1px solid rgba(26,35,50,0.06)' }}
                >
                  <Link href={`/blog/${post.title.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, '-')}`}>
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <LazyImage
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                      />
                      <div
                        className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                        style={{ background: post.accent }}
                      />
                      <span
                        className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-black tracking-wide uppercase shadow-sm"
                        style={{ background: '#fff', color: post.accent }}
                      >
                        {post.category}
                      </span>
                    </div>

                    <div className="p-6">
                      <h3 className="text-lg font-black text-[#1a2332] mb-3 group-hover:text-[#5fc4d4] transition-colors leading-tight" style={{ fontFamily: "'Syne', sans-serif" }}>
                        {post.title}
                      </h3>
                      
                      <p className="text-sm text-[#64748b] mb-5 line-clamp-2 leading-relaxed">
                        {post.excerpt}
                      </p>

                      <div className="flex items-center justify-between pt-5 border-t border-gray-100">
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#64748b]">
                          <Calendar className="w-3.5 h-3.5 text-[#5fc4d4]" />
                          <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#5fc4d4] group-hover:translate-x-1 transition-transform">
                          Read <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
          </div>
        </div>
      </section>
    </div>
  )
}