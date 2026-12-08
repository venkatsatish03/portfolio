import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { skills, certifications } from '@/data/portfolioData'

interface CapabilityRow {
  readonly id: string
  readonly index: string
  readonly title: string
  readonly description: string
  readonly techStack: readonly string[]
}

const capabilitiesData: readonly CapabilityRow[] = [
  {
    id: 'blockchain',
    index: '01',
    title: 'Blockchain & Decentralized Architecture',
    description:
      'Designing tamper-resistant distributed ledger applications, smart contract protocols, consensus integrity, and privacy-preserving off-chain encrypted medical/credential records.',
    techStack: [
      'Solidity',
      'Algorand',
      'Smart Contracts',
      'Cryptography',
      'SHA-256',
    ],
  },
  {
    id: 'fullstack',
    index: '02',
    title: 'Full-Stack Systems & API Engineering',
    description:
      'Building performant, component-driven web applications and resilient backend microservices with transactional database optimization, real-time telemetry, and secure auth flows.',
    techStack: [
      'React.js',
      'TypeScript',
      'Node.js',
      'FastAPI',
      'Spring Boot',
      'PostgreSQL',
    ],
  },
  {
    id: 'ai-cv',
    index: '03',
    title: 'Applied AI & Computer Vision Pipelines',
    description:
      'Training and deploying custom computer vision detectors (YOLOv8), super-resolution enhancement (Real-ESRGAN), and predictive machine learning models with NLP sentiment analysis.',
    techStack: [
      'YOLOv8',
      'EasyOCR',
      'Real-ESRGAN',
      'Scikit-learn',
      'NLP',
      'Python',
    ],
  },
  {
    id: 'security-cloud',
    index: '04',
    title: 'Cybersecurity & Cloud Infrastructure',
    description:
      'Applying defense-in-depth threat modeling, file integrity verification hooks, containerized microservice architectures, and automated CI/CD testing pipelines.',
    techStack: ['Docker', 'AWS', 'Azure', 'GitHub Actions', 'OWASP', 'Linux'],
  },
]

export function Skills() {
  const [expandedRow, setExpandedRow] = useState<string | null>(null)
  const [showFullMatrix, setShowFullMatrix] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const toggleRow = (id: string) => {
    setExpandedRow((curr) => (curr === id ? null : id))
  }

  const filteredCategories = skills.filter((cat) => {
    if (!searchQuery.trim()) return true
    const q = searchQuery.toLowerCase()
    return (
      cat.category.toLowerCase().includes(q) ||
      cat.items.some((item) => item.toLowerCase().includes(q))
    )
  })

  return (
    <section
      className="portfolio-section border-t border-border/70"
      id="skills"
    >
      <div className="portfolio-container">
        {/* Section Header matching image */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-16 gap-4">
          <div className="editorial-tag">03 / CAPABILITIES</div>
          <h2 className="editorial-section-title font-extrabold text-primary text-left md:text-right">
            What I can help with.
          </h2>
        </div>

        {/* Editorial Horizontal Rows matching reference image */}
        <div className="rounded-3xl glass-panel divide-y divide-border/70 px-4 sm:px-8 overflow-hidden">
          {capabilitiesData.map((item) => {
            const isExpanded = expandedRow === item.id

            return (
              <motion.div
                aria-expanded={isExpanded}
                className={`group cursor-pointer py-6 sm:py-10 transition-colors -mx-4 sm:-mx-8 px-4 sm:px-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent ${
                  isExpanded
                    ? 'bg-white/30 dark:bg-white/[0.06]'
                    : 'hover:bg-white/20 dark:hover:bg-white/[0.03]'
                }`}
                initial={{ opacity: 0, y: 16 }}
                key={item.id}
                onClick={() => toggleRow(item.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    toggleRow(item.id)
                  }
                }}
                role="button"
                tabIndex={0}
                viewport={{ once: true }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 md:gap-8 items-baseline">
                  {/* Column 1: Index Number */}
                  <div className="md:col-span-1 font-mono text-xs sm:text-sm font-semibold text-accent">
                    {item.index}
                  </div>

                  {/* Column 2: Title */}
                  <div className="min-w-0 md:col-span-4">
                    <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-primary tracking-tight group-hover:text-accent transition-colors">
                      {item.title}
                    </h3>
                  </div>

                  {/* Column 3: Description */}
                  <div className="min-w-0 md:col-span-6">
                    <p className="text-sm sm:text-base leading-relaxed text-secondary font-normal">
                      {item.description}
                    </p>

                    {/* Tech stack chips */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.techStack.map((tech) => (
                        <span
                          className="rounded-md glass-badge px-2.5 py-1 font-mono text-[11px] text-secondary"
                          key={tech}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Column 4: Animated Diagonal Arrow */}
                  <div className="hidden md:flex md:col-span-1 md:justify-end text-xl text-muted group-hover:text-accent transition-all duration-200 group-hover:translate-x-1 group-hover:-translate-y-1">
                    ↗
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Matrix Toggle Button */}
        <div className="mt-10 sm:mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
          <button
            className="inline-flex items-center justify-center gap-2 rounded-full glass-card px-5 sm:px-6 py-3 text-xs font-bold uppercase tracking-wider text-primary hover:text-accent transition-all duration-200 max-w-full text-center whitespace-normal leading-snug"
            onClick={() => setShowFullMatrix(!showFullMatrix)}
            type="button"
          >
            <span>
              {showFullMatrix
                ? 'Hide Granular Skill Matrix'
                : 'Browse Full Technical Skill Matrix & Certifications'}
            </span>
            <span className="shrink-0">{showFullMatrix ? '↑' : '↓'}</span>
          </button>

          <span className="text-xs font-mono text-muted text-center sm:text-right">
            9 CATEGORIES · 5 INDUSTRY CERTIFICATIONS
          </span>
        </div>

        {/* Comprehensive Technical Skills Drawer */}
        <AnimatePresence>
          {showFullMatrix && (
            <motion.div
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-10 overflow-hidden pt-6 border-t border-border/60"
              exit={{ opacity: 0, height: 0 }}
              initial={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35 }}
            >
              {/* Search filter */}
              <div className="mb-8 max-w-md">
                <input
                  aria-label="Filter technical skills"
                  className="w-full rounded-xl border border-border bg-surface/60 backdrop-blur-md px-4 py-2.5 text-xs font-mono text-primary placeholder:text-muted focus:border-accent focus:outline-none"
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter skills (e.g., Python, Solidity, Docker)..."
                  type="text"
                  value={searchQuery}
                />
              </div>

              {/* Categorized Skills Grid */}
              <div className="fluid-grid-cards">
                {filteredCategories.map((cat) => (
                  <div
                    className="rounded-2xl glass-card p-5"
                    key={cat.category}
                  >
                    <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-accent mb-3">
                      {cat.category}
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {cat.items.map((item) => (
                        <span
                          className="rounded-lg glass-badge px-2.5 py-1 text-xs text-secondary"
                          key={item}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Certifications Row */}
              <div className="mt-8 rounded-2xl glass-panel p-5 sm:p-6">
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-accent mb-4">
                  Verified Certifications
                </h4>
                <div className="fluid-grid-compact">
                  {certifications.map((cert) => (
                    <div
                      className="flex items-center gap-2.5 rounded-xl border border-border/60 bg-white/30 dark:bg-white/[0.04] backdrop-blur-sm p-3 text-xs text-secondary"
                      key={cert.id}
                    >
                      <span className="h-2 w-2 rounded-full bg-accent shrink-0" />
                      <div>
                        <p className="font-semibold text-primary">
                          {cert.name}
                        </p>
                        <p className="text-[11px] font-mono text-muted">
                          {cert.date}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
