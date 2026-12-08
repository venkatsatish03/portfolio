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
      className="relative min-h-[100dvh] flex flex-col justify-between pt-[clamp(5.25rem,11vh,9.5rem)] pb-[clamp(1.5rem,4vh,3rem)]"
      id="hero"
    >
      <div className="portfolio-container flex-1 flex flex-col justify-center">
        <motion.div
          className="grid items-center gap-8 lg:grid-cols-12"
          initial="hidden"
          variants={containerVariants}
          viewport={{ once: true }}
          whileInView="visible"
        >
          {/* Left Column: Editorial Headline & Copy */}
          <div className="min-w-0 lg:col-span-7">
            {/* Kicker tag */}
            <motion.div
              className="editorial-tag text-accent font-mono mb-4 inline-flex max-w-full items-center gap-2 rounded-full px-3.5 py-1.5 glass-badge"
              variants={itemVariants}
            >
              <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent animate-pulse" />
              <span className="truncate sm:whitespace-normal">
                INDEPENDENT ENGINEER &amp; RESEARCHER
              </span>
            </motion.div>

            {/* Giant Editorial Headline */}
            <motion.h1
              className="editorial-hero-title font-extrabold text-primary"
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
              className="mt-5 sm:mt-7 max-w-xl text-[clamp(0.95rem,0.88rem+0.4vw,1.15rem)] leading-relaxed text-secondary font-normal"
              variants={itemVariants}
            >
              I help ambitious teams build resilient, production-ready systems
              across cybersecurity, blockchain, and applied ML. KL University CS
              '27 · Patent Co-Inventor.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="mt-7 sm:mt-9 flex flex-wrap items-center gap-x-5 gap-y-3"
              variants={itemVariants}
            >
              <a
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-6 sm:px-7 text-xs font-bold uppercase tracking-wider text-background transition-all duration-200 hover:bg-accent hover:text-white hover:scale-[1.02] active:scale-[0.98] shadow-sm"
                href="#projects"
                onClick={(e) => handleScrollToSection('projects', e)}
              >
                <span>VIEW SELECTED WORK</span>
              </a>

              <a
                className="group inline-flex min-h-11 items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary border-b-2 border-primary pb-0.5 transition-all hover:text-accent hover:border-accent"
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
                className="inline-flex min-h-11 items-center gap-1.5 text-xs font-mono text-muted hover:text-primary transition-colors underline decoration-dotted underline-offset-4 cursor-pointer"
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
      <div className="portfolio-container mt-10 sm:mt-14 pt-5 border-t border-border/70">
        <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] sm:text-xs font-mono uppercase tracking-wider text-muted">
          <div className="flex items-center gap-2 min-w-0">
            <span className="h-2 w-2 shrink-0 rounded-full bg-technical" />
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
