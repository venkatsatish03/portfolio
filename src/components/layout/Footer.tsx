import { motion } from 'framer-motion'
import { personal } from '@/data/portfolioData'
import { useSmoothScroll } from '@/context/smoothScrollContext'

export function Footer() {
  const { scrollTo } = useSmoothScroll()

  const scrollToTop = () => {
    scrollTo(0)
  }

  return (
    <footer className="border-t border-white/12 bg-[#0E0E0E]/68 backdrop-blur-lg text-[#B4B4C0] py-6">
      <div className="portfolio-container flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-center sm:text-left">
        <p className="text-[#B4B4C0]">
          © {new Date().getFullYear()} {personal.fullName}. All rights reserved.
        </p>

        <motion.button
          aria-label="Back to top"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs text-white hover:border-white hover:text-white transition-colors"
          onClick={scrollToTop}
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span>Back to Top</span>
          <span>↑</span>
        </motion.button>
      </div>
    </footer>
  )
}
