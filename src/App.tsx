import { Navbar } from '@/components/layout/Navbar'
import { Hero } from '@/components/Hero'
import { About } from '@/components/About'
import { Experience } from '@/components/sections/Experience'
import { Projects } from '@/components/Projects'
import { Skills } from '@/components/Skills'
import { Achievements } from '@/components/sections/Achievements'
import { Research } from '@/components/sections/Research'
import { GitHubActivity } from '@/components/sections/GitHubActivity'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/layout/Footer'
import { SmoothScrollProvider } from '@/components/motion/SmoothScrollProvider'
import { ScrollScrubVideo } from '@/components/motion/ScrollScrubVideo'

function App() {
  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen bg-transparent text-primary selection:bg-accent-secondary selection:text-background">
        <ScrollScrubVideo />

        <div className="relative z-10">
          <Navbar />
          <main id="main-content">
            <Hero />
            <Projects />
            <About />
            <Skills />
            <Experience />
            <Achievements />
            <Research />
            <GitHubActivity />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>
    </SmoothScrollProvider>
  )
}

export default App
