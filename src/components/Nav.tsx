import React, { useState, useEffect } from 'react'
import { scrollToSection } from '../lib/scroll'
import { profileData } from '../data/profile'
import { FileText, Menu, X, Terminal } from 'lucide-react'

interface NavProps {
  onOpenCommandPalette: () => void;
  activeSection: string;
}

export const Nav: React.FC<NavProps> = ({ onOpenCommandPalette, activeSection }) => {
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      if (currentScrollY > 100) {
        if (currentScrollY > lastScrollY && currentScrollY - lastScrollY > 10) {
          setIsVisible(false) // Scrolling down
        } else if (lastScrollY - currentScrollY > 10) {
          setIsVisible(true) // Scrolling up
        }
      } else {
        setIsVisible(true)
      }
      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  const navLinks = [
    { label: 'Work', href: '#work', id: 'work' },
    { label: 'Experience', href: '#experience', id: 'experience' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ]

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false)
    scrollToSection(href)
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ${
          isVisible ? 'translate-y-0' : '-translate-y-full'
        } backdrop-blur-md bg-[#04060C]/75 border-b border-white/[0.06]`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* PM Monogram Logo */}
          <button
            onClick={() => scrollToSection('#hero')}
            className="flex items-center gap-2 group cursor-pointer focus-visible:outline-none"
            aria-label="Piyush Majhi — Home"
          >
            <svg
              width="36"
              height="22"
              viewBox="0 0 45 28"
              xmlns="http://www.w3.org/2000/svg"
              className="transition-transform duration-300 group-hover:scale-105"
            >
              <title>PM Monogram</title>
              <path d="M0 0 V28 H7 V14 H18 V0 H0Z" fill="#E8EEF9" />
              <path d="M25 28 V0 H31 L38 14 L45 0 V28 H39 L38 8 L32 28 H25 Z" fill="#38BDF8" />
            </svg>
            <span className="text-xs font-mono tracking-widest text-[#8A97B0] group-hover:text-white transition-colors">
              SIGNAL//01
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.href)}
                  className={`text-sm font-medium transition-colors cursor-pointer relative py-1 ${
                    isActive ? 'text-[#38BDF8]' : 'text-[#8A97B0] hover:text-[#E8EEF9]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#38BDF8] rounded-full animate-pulse" />
                  )}
                </button>
              )
            })}

            {/* Command Palette Trigger */}
            <button
              onClick={onOpenCommandPalette}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] hover:border-white/20 transition-all text-xs font-mono text-[#8A97B0] hover:text-white cursor-pointer"
              title="Open Command Palette (Cmd/Ctrl + K)"
            >
              <Terminal size={13} className="text-[#38BDF8]" />
              <span>⌘K</span>
            </button>

            {/* Resume Pill */}
            <a
              href={profileData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/30 hover:bg-[#38BDF8] hover:text-[#04060C] transition-all cursor-pointer shadow-[0_0_15px_rgba(56,189,248,0.15)]"
            >
              <FileText size={13} />
              <span>RÉSUMÉ</span>
            </a>
          </nav>

          {/* Mobile Hamburger Button */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={onOpenCommandPalette}
              className="p-2 text-[#8A97B0] hover:text-white"
              aria-label="Open Command Palette"
            >
              <Terminal size={18} />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#8A97B0] hover:text-white"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#04060C]/95 backdrop-blur-xl flex flex-col justify-center px-8 md:hidden">
          <nav className="flex flex-col gap-6 text-2xl font-medium">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.href)}
                className="text-left text-[#8A97B0] hover:text-[#38BDF8] transition-colors py-2 border-b border-white/5"
              >
                {link.label}
              </button>
            ))}
            <a
              href={profileData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[#38BDF8] py-2 mt-4"
            >
              <FileText size={20} />
              <span>Download Résumé (PDF)</span>
            </a>
          </nav>
        </div>
      )}

      {/* Right-edge Scroll Progress Rail */}
      <aside 
        className="fixed right-4 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col items-center gap-4 py-4 px-2 rounded-full backdrop-blur-md bg-[#04060C]/40 border border-white/5"
        aria-label="Section navigation rail"
      >
        {navLinks.map((link) => {
          const isActive = activeSection === link.id
          return (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.href)}
              className="group relative flex items-center justify-end cursor-pointer"
              aria-label={`Jump to ${link.label}`}
            >
              {/* Tooltip on hover */}
              <span className="absolute right-6 px-2 py-0.5 rounded text-[10px] font-mono tracking-widest uppercase bg-[#0A0F1C] border border-white/10 text-[#8A97B0] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                {link.label}
              </span>
              <span
                className={`w-1.5 transition-all duration-300 rounded-full ${
                  isActive
                    ? 'h-6 bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]'
                    : 'h-1.5 bg-white/20 group-hover:bg-white/60'
                }`}
              />
            </button>
          )
        })}
      </aside>
    </>
  )
}

