import { useState, type MouseEvent } from 'react'
import { motion, type Variants } from 'framer-motion'
import {
  personal,
  education,
  competitiveProgramming,
} from '@/data/portfolioData'
import { HackerDossier } from '@/components/common/HackerDossier'
import {
  useSmoothScroll,
  type SmoothScrollTarget,
} from '@/context/smoothScrollContext'

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

export function Hero() {
  const [showDossier, setShowDossier] = useState(false)
  const { scrollTo } = useSmoothScroll()

  const handleScrollToSection = (
    sectionId: string,
    event: MouseEvent<HTMLAnchorElement>,
  ) => {
    const target: SmoothScrollTarget = `#${sectionId}`
    if (document.getElementById(sectionId)) {
      event.preventDefault()
      scrollTo(target)
    }
  }

  const dossierCode = `const engineer = {
  name: "${personal.fullName}",
  degree: "B.Tech CSE (${education.specialization})",
  institution: "${education.university}",
  gpa: "${education.gpa}",
  patent: "OjasRaksha (Co-Inventor)",
  internship: "TSAROLABS (AI & Cyber)",
  leadership: "Chair, Algorand Club",
  competitiveCoding: "${competitiveProgramming.totalProblems} Solved",
  status: "Available for Software Engineering & Security Roles"
};`

  return (
    <section
      className="relative min-h-[92vh] flex flex-col justify-between pt-32 pb-8 sm:pt-40 sm:pb-12"
      id="hero"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 w-full flex-1 flex flex-col justify-center">
        <motion.div
          className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8"
          initial="hidden"
          variants={containerVariants}
          viewport={{ once: true }}
          whileInView="visible"
        >
          {/* Left Column: Editorial Headline & Copy */}
          <div className="lg:col-span-7">
            {/* Kicker tag */}
            <motion.div
              className="editorial-tag text-xs tracking-widest text-accent font-mono mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 glass-badge"
              variants={itemVariants}
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              <span>INDEPENDENT ENGINEER &amp; RESEARCHER</span>
            </motion.div>

            {/* Giant Editorial Headline */}
            <motion.h1
              className="editorial-title text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-extrabold text-primary tracking-tight leading-[0.98]"
              variants={itemVariants}
            >
              I build digital{' '}
              <span className="text-accent italic font-medium inline-block pr-1">
                experiences
              </span>{' '}
              with intent.
            </motion.h1>

            {/* Sub-paragraph */}
            <motion.p
              className="mt-7 max-w-xl text-base sm:text-lg leading-relaxed text-secondary font-normal"
              variants={itemVariants}
            >
              I help ambitious teams build resilient, production-ready systems
              across cybersecurity, blockchain, and applied ML. KL University CS
              '27 · Patent Co-Inventor.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="mt-9 flex flex-wrap items-center gap-4 sm:gap-6"
              variants={itemVariants}
            >
              <a
                className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-7 text-xs font-bold uppercase tracking-wider text-background transition-all duration-200 hover:bg-accent hover:text-white hover:scale-[1.02] active:scale-[0.98] shadow-sm"
                href="#projects"
                onClick={(e) => handleScrollToSection('projects', e)}
              >
                <span>VIEW SELECTED WORK</span>
              </a>

              <a
                className="group inline-flex h-12 items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary border-b-2 border-primary pb-0.5 transition-all hover:text-accent hover:border-accent"
                href="#about"
                onClick={(e) => handleScrollToSection('about', e)}
              >
                <span>READ ABOUT ME</span>
                <span className="transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </a>

              <button
                aria-label="Toggle developer dossier terminal"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-muted hover:text-primary transition-colors underline decoration-dotted underline-offset-4 cursor-pointer"
                onClick={() => setShowDossier(!showDossier)}
                type="button"
              >
                <span className="text-emerald-500 font-bold">&gt;_</span>
                <span>
                  {showDossier ? 'Hide Code Dossier' : 'View Code Dossier'}
                </span>
              </button>
            </motion.div>

            {/* Expandable Hacker Dossier Terminal */}
            {showDossier && (
              <HackerDossier code={dossierCode} fileName="satish_dossier.ts" />
            )}
          </div>

          {/* Right columns intentionally open to showcase the workspace video scene */}
          <div aria-hidden="true" className="hidden lg:block lg:col-span-5" />
        </motion.div>
      </div>

      {/* Bottom Hero Divider & Ticker matching reference */}
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 w-full mt-16 pt-6 border-t border-border/70">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono uppercase tracking-wider text-muted">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-technical" />
            <span>BASED IN HYDERABAD, INDIA · AVAILABLE FOR WORK</span>
          </div>

          <a
            className="flex items-center gap-1.5 text-secondary hover:text-primary transition-colors"
            href="#projects"
            onClick={(e) => handleScrollToSection('projects', e)}
          >
            <span>SCROLL TO EXPLORE</span>
            <span className="animate-bounce">↓</span>
          </a>
        </div>
      </div>
    </section>
  )
}
