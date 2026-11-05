import React, { useState, useEffect, Suspense, lazy } from 'react'
import { initSmoothScroll, destroySmoothScroll } from './lib/scroll'
import { sceneState } from './scene/state'
import { Nav } from './components/Nav'
import { Cursor } from './components/Cursor'
import { CommandPalette } from './components/CommandPalette'
import { Hero } from './components/Hero'
import { AboutSkills } from './components/AboutSkills'
import { Work } from './components/Work'
import { Experience } from './components/Experience'
import { AchievementsCertificates } from './components/AchievementsCertificates'
import { Contact } from './components/Contact'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Lazy import 3D canvas chunk as requested in brief §4
const SignalScene = lazy(() => import('./scene/SignalScene'))

export default function App() {
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const [load3D, setLoad3D] = useState(false)

  // Start 3D chunk during idle time without blocking LCP
  useEffect(() => {
    if ('requestIdleCallback' in window) {
      const handle = (window as unknown as { requestIdleCallback: (cb: () => void, opts: { timeout: number }) => number })
        .requestIdleCallback(() => setLoad3D(true), { timeout: 1500 })
      return () => {
        if ('cancelIdleCallback' in window) {
          (window as unknown as { cancelIdleCallback: (id: number) => void }).cancelIdleCallback(handle)
        }
      }
    } else {
      const timer = setTimeout(() => setLoad3D(true), 800)
      return () => clearTimeout(timer)
    }
  }, [])

  // Smooth scroll & GSAP ScrollTrigger stage sync
  useEffect(() => {
    const lenis = initSmoothScroll()

    // ScrollTrigger to scrub 3D stage (0 -> 1 -> 2 -> 3)
    const ctx = gsap.context(() => {
      // Stage 0 -> 1 transition (Hero to About/Skills)
      ScrollTrigger.create({
        trigger: '#about',
        start: 'top 80%',
        end: 'top 20%',
        onEnter: () => {
          sceneState.targetStage = 1.0
          setActiveSection('about')
        },
        onLeaveBack: () => {
          sceneState.targetStage = 0.0
          setActiveSection('hero')
        }
      })

      // Skills section active tracker
      ScrollTrigger.create({
        trigger: '#skills',
        start: 'top 60%',
        end: 'bottom 40%',
        onEnter: () => setActiveSection('skills'),
        onLeaveBack: () => setActiveSection('about')
      })

      // Stage 1 -> 2 transition (About/Skills to Work)
      ScrollTrigger.create({
        trigger: '#work',
        start: 'top 70%',
        end: 'top 20%',
        onEnter: () => {
          sceneState.targetStage = 2.0
          setActiveSection('work')
        },
        onLeaveBack: () => {
          sceneState.targetStage = 1.0
          setActiveSection('skills')
        }
      })

      // Experience section active tracker
      ScrollTrigger.create({
        trigger: '#experience',
        start: 'top 60%',
        end: 'bottom 40%',
        onEnter: () => {
          sceneState.targetStage = 2.4
          setActiveSection('experience')
        },
        onLeaveBack: () => {
          sceneState.targetStage = 2.0
          setActiveSection('work')
        }
      })

      // Stage 2 -> 3 transition (Experience to Achievements/Contact)
      ScrollTrigger.create({
        trigger: '#achievements',
        start: 'top 70%',
        end: 'top 20%',
        onEnter: () => {
          sceneState.targetStage = 3.0
          setActiveSection('achievements')
        },
        onLeaveBack: () => {
          sceneState.targetStage = 2.4
          setActiveSection('experience')
        }
      })

      // Contact section active tracker
      ScrollTrigger.create({
        trigger: '#contact',
        start: 'top 80%',
        onEnter: () => {
          sceneState.targetStage = 3.0
          setActiveSection('contact')
        },
        onLeaveBack: () => setActiveSection('achievements')
      })
    })

    return () => {
      ctx.revert()
      destroySmoothScroll()
    }
  }, [])

  return (
    <div className="relative min-h-screen bg-[#04060C] text-[#E8EEF9] selection:bg-[#38BDF8]/30">
      {/* Film grain and vignette overlays */}
      <div className="grain-overlay" aria-hidden="true" />
      <div className="vignette-overlay" aria-hidden="true" />

      {/* Decorative 3D Canvas loaded asynchronously */}
      {load3D && (
        <Suspense fallback={null}>
          <SignalScene />
        </Suspense>
      )}

      {/* Interactive custom cursor */}
      <Cursor />

      {/* Global Navigation */}
      <Nav
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        activeSection={activeSection}
      />

      {/* Command Palette Modal */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
      />

      {/* Main Content Sections */}
      <main id="main-content" className="relative z-10 focus:outline-none">
        <Hero />
        <AboutSkills />
        <Work />
        <Experience />
        <AchievementsCertificates />
        <Contact />
      </main>
    </div>
  )
}
