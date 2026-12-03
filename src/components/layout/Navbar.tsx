import { type MouseEvent, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { personal } from '@/data/portfolioData'
import { useSmoothScroll } from '@/context/smoothScrollContext'
import { navLinks, type NavLinkId } from './navData'

function MenuIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24">
      {isOpen ? (
        <path
          d="M6 6l12 12M18 6 6 18"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="2"
        />
      ) : (
        <path
          d="M4 7h16M4 12h16M4 17h16"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="2"
        />
      )}
    </svg>
  )
}

export function Navbar() {
  const [activeLink, setActiveLink] = useState<NavLinkId | null>(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { scrollTo } = useSmoothScroll()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
      if (window.scrollY < 160) {
        setActiveLink(null)
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((section): section is HTMLElement => section !== null)

    if (sections.length === 0) return

    const heroSection = document.getElementById('hero')
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting)
        if (visibleEntry?.target.id === 'hero') {
          setActiveLink(null)
        } else if (visibleEntry?.target.id) {
          setActiveLink(visibleEntry.target.id as NavLinkId)
        }
      },
      {
        rootMargin: '-30% 0px -60% 0px',
        threshold: 0,
      },
    )

    if (heroSection) observer.observe(heroSection)
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const handleNavClick = (
    id: NavLinkId,
    event: MouseEvent<HTMLAnchorElement>,
  ) => {
    const targetSection = document.getElementById(id)
    setActiveLink(id)
    setIsMobileMenuOpen(false)

    if (targetSection) {
      event.preventDefault()
      scrollTo(targetSection)
    }
  }

  const renderNavLink = (id: NavLinkId, label: string) => {
    const isActive = activeLink === id

    return (
      <a
        className={`relative px-4 py-1.5 text-xs font-semibold tracking-wider uppercase transition-colors duration-200 ${
          isActive
            ? 'text-primary font-bold'
            : 'text-secondary hover:text-primary'
        }`}
        href={`#${id}`}
        onClick={(event) => handleNavClick(id, event)}
      >
        {label}
        {isActive && (
          <motion.span
            className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-accent"
            layoutId="activeNavIndicator"
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          />
        )}
      </a>
    )
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-transparent transition-all duration-300 ${
        isScrolled ? 'py-3.5' : 'py-6'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between bg-transparent px-6 sm:px-8 lg:px-12 transition-all duration-300 [text-shadow:0_2px_12px_rgba(0,0,0,0.8)]"
      >
        {/* Brand / Logo */}
        <a
          className="group flex items-center gap-2 font-display text-xl sm:text-2xl font-extrabold tracking-tighter text-primary transition-colors"
          href="#hero"
          onClick={(event) => {
            const heroSection = document.getElementById('hero')
            if (heroSection) {
              event.preventDefault()
              scrollTo(0)
            }
          }}
        >
          <span>VS</span>
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden items-center gap-2 md:flex">
          {navLinks.map(({ id, label }) => (
            <span key={id}>{renderNavLink(id, label)}</span>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-4 md:flex">
          <a
            aria-label="Download Venkat Satish's Resume (PDF)"
            className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-secondary hover:text-primary transition-colors"
            download="Venkat_Satish_Resume.pdf"
            href={personal.resume}
            rel="noreferrer"
            target="_blank"
          >
            <span>Resume</span>
            <span className="text-accent">↗</span>
          </a>
          <a
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-bold tracking-wide uppercase text-background transition-all hover:bg-accent hover:text-white [text-shadow:none]"
            href="#contact"
            onClick={(event) => handleNavClick('contact', event)}
          >
            <span>Let's Talk</span>
            <span className="text-xs">↗</span>
          </a>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex items-center md:hidden">
          <button
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl glass-badge text-secondary shadow-soft hover:border-accent-secondary hover:text-accent-secondary focus-visible:ring-2 focus-visible:ring-accent-secondary"
            onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
            type="button"
          >
            <MenuIcon isOpen={isMobileMenuOpen} />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            aria-label="Mobile navigation drawer"
            className="overflow-hidden mx-4 mt-2 rounded-2xl glass-panel px-6 py-6 shadow-2xl md:hidden"
            exit={{ opacity: 0, y: -10, height: 0 }}
            initial={{ opacity: 0, y: -10, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            <div className="flex flex-col gap-2">
              {navLinks.map(({ id, label }) => (
                <a
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    activeLink === id
                      ? 'bg-accent-secondary/15 text-accent-secondary font-semibold'
                      : 'text-secondary hover:bg-surface hover:text-primary'
                  }`}
                  href={`#${id}`}
                  key={id}
                  onClick={(event) => handleNavClick(id, event)}
                >
                  <span>{label}</span>
                  {activeLink === id && (
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-secondary" />
                  )}
                </a>
              ))}
            </div>

            <div className="mt-5 border-t border-border pt-4 flex flex-col gap-3">
              <div className="flex items-center justify-between text-xs text-secondary px-2">
                <span>Status</span>
                <span className="inline-flex items-center gap-1.5 text-technical font-medium">
                  <span className="h-2 w-2 rounded-full bg-technical animate-pulse" />
                  Open to Opportunities
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <a
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-accent-secondary/50 bg-accent-secondary/10 px-4 py-2.5 text-xs font-semibold text-accent-secondary shadow-soft transition-colors hover:bg-accent-secondary hover:text-background text-center"
                  download="Venkat_Satish_Resume.pdf"
                  href={personal.resume}
                  rel="noreferrer"
                  target="_blank"
                >
                  <svg
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Resume</span>
                </a>
                <a
                  className="inline-flex items-center justify-center rounded-xl bg-accent px-4 py-2.5 text-xs font-semibold text-background shadow-soft transition-colors hover:bg-accent-secondary text-center"
                  href="#contact"
                  onClick={(e) => handleNavClick('contact', e)}
                >
                  Get In Touch
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
