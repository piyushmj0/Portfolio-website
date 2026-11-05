import React, { useState, useEffect } from 'react'
import { profileData } from '../data/profile'
import { scrollToSection } from '../lib/scroll'
import { SignalLock } from '../lib/signalLock'
import { ArrowDown, FileText, ChevronRight } from 'lucide-react'

export const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0)
  const [isReducedMotion, setIsReducedMotion] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setIsReducedMotion(reduced)

    if (reduced) return

    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profileData.rotatorRoles.length)
    }, 2800)

    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-24 pb-16 text-center overflow-hidden z-10"
      aria-label="Introduction"
    >
      {/* Designed SVG Waveform & Ambient Gradient for instant First Contentful Paint */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center -z-10 overflow-hidden">
        <div className="absolute w-[600px] h-[350px] bg-sky-500/10 rounded-full blur-[130px] -top-20" />
        <div className="absolute w-[500px] h-[300px] bg-indigo-600/10 rounded-full blur-[120px] bottom-10" />
        
        {/* Inline CSS Animated Sine Waveform */}
        <svg
          className="w-full max-w-5xl h-48 opacity-25"
          viewBox="0 0 1000 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 100 Q 125 10, 250 100 T 500 100 T 750 100 T 1000 100"
            stroke="#38BDF8"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          <path
            d="M0 100 Q 125 180, 250 100 T 500 100 T 750 100 T 1000 100"
            stroke="rgba(255, 255, 255, 0.15)"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto flex flex-col items-center">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-sm mb-6 animate-in fade-in duration-700">
          <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-ping" />
          <span className="text-[11px] font-mono-tabular tracking-[0.14em] text-[#8A97B0] uppercase">
            {profileData.eyebrow}
          </span>
        </div>

        {/* H1 — Primary LCP element with negative display tracking */}
        <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-semibold tracking-[-0.04em] text-[#E8EEF9] mb-6 leading-[0.95]">
          {profileData.name}
        </h1>

        {/* Tagline with Instrument Serif accent */}
        <p className="text-2xl sm:text-3xl md:text-4xl text-[#E8EEF9] font-normal mb-6 tracking-tight">
          {profileData.tagline.prefix}
          <span className="accent-serif text-[#38BDF8] text-3xl sm:text-4xl md:text-5xl px-1">
            {profileData.tagline.accent}
          </span>
          {profileData.tagline.suffix}
        </p>

        {/* Rotating Roles line */}
        <div className="h-8 flex items-center justify-center gap-2 text-sm sm:text-base font-mono text-[#8A97B0] mb-10">
          <span>I build</span>
          <span className="text-[#38BDF8] font-semibold transition-all duration-300 min-w-[200px] text-left">
            {isReducedMotion
              ? profileData.rotatorRoles[0]
              : profileData.rotatorRoles[roleIndex]}
          </span>
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          <button
            onClick={() => scrollToSection('#work')}
            className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium bg-[#38BDF8] text-[#04060C] hover:bg-[#7DD3FC] transition-all cursor-pointer shadow-[0_0_25px_rgba(56,189,248,0.3)] hover:scale-105 active:scale-95"
          >
            <span>View selected work</span>
            <ArrowDown size={15} />
          </button>

          <a
            href={profileData.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-[#E8EEF9] border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] hover:border-white/30 transition-all cursor-pointer hover:scale-105 active:scale-95"
          >
            <FileText size={15} className="text-[#38BDF8]" />
            <span>Download résumé</span>
          </a>
        </div>

        {/* Proof Strip with Signal Lock reveal */}
        <div className="w-full pt-8 border-t border-white/[0.08]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
            {profileData.proofStrip.map((item, idx) => (
              <div
                key={idx}
                className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.06] hover:border-[#38BDF8]/30 transition-colors"
              >
                <SignalLock
                  value={item}
                  delayMs={idx * 150}
                  className="text-[10px] sm:text-[11px] text-[#8A97B0] leading-tight block"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

