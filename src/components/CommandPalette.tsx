import React, { useState, useEffect, useRef } from 'react'
import { scrollToSection } from '../lib/scroll'
import { profileData } from '../data/profile'
import { 
  Terminal, 
  ArrowRight, 
  Copy, 
  ExternalLink, 
  FileText, 
  Check, 
  CornerDownLeft,
  X
} from 'lucide-react'

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandItem {
  id: string;
  category: 'Navigation' | 'Actions' | 'Links';
  label: string;
  detail: string;
  icon: React.ReactNode;
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)

  const commands: CommandItem[] = [
    {
      id: 'nav-work',
      category: 'Navigation',
      label: 'Jump to Work',
      detail: 'Selected engineering projects',
      icon: <ArrowRight size={14} className="text-[#38BDF8]" />,
      action: () => {
        scrollToSection('#work')
        onClose()
      }
    },
    {
      id: 'nav-experience',
      category: 'Navigation',
      label: 'Jump to Experience',
      detail: 'Frontend internship at Codtech',
      icon: <ArrowRight size={14} className="text-[#38BDF8]" />,
      action: () => {
        scrollToSection('#experience')
        onClose()
      }
    },
    {
      id: 'nav-skills',
      category: 'Navigation',
      label: 'Jump to Skills',
      detail: 'Foundations, Build, Ship stack',
      icon: <ArrowRight size={14} className="text-[#38BDF8]" />,
      action: () => {
        scrollToSection('#skills')
        onClose()
      }
    },
    {
      id: 'nav-about',
      category: 'Navigation',
      label: 'Jump to About',
      detail: 'Background & education at NIT Delhi',
      icon: <ArrowRight size={14} className="text-[#38BDF8]" />,
      action: () => {
        scrollToSection('#about')
        onClose()
      }
    },
    {
      id: 'nav-contact',
      category: 'Navigation',
      label: 'Jump to Contact',
      detail: 'Get in touch for opportunities',
      icon: <ArrowRight size={14} className="text-[#38BDF8]" />,
      action: () => {
        scrollToSection('#contact')
        onClose()
      }
    },
    {
      id: 'copy-email',
      category: 'Actions',
      label: 'Copy Email Address',
      detail: profileData.email,
      icon: copiedEmail ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} className="text-[#38BDF8]" />,
      action: () => {
        navigator.clipboard.writeText(profileData.email)
        setCopiedEmail(true)
        setTimeout(() => {
          setCopiedEmail(false)
          onClose()
        }, 800)
      }
    },
    {
      id: 'open-resume',
      category: 'Links',
      label: 'Open Résumé (PDF)',
      detail: 'Download full curriculum vitae',
      icon: <FileText size={14} className="text-[#F4B740]" />,
      action: () => {
        window.open(profileData.resumeUrl, '_blank')
        onClose()
      }
    },
    {
      id: 'open-github',
      category: 'Links',
      label: 'View GitHub Profile',
      detail: 'github.com/piyushmj0',
      icon: <ExternalLink size={14} className="text-[#8A97B0]" />,
      action: () => {
        window.open(profileData.githubUrl, '_blank')
        onClose()
      }
    },
    {
      id: 'open-linkedin',
      category: 'Links',
      label: 'View LinkedIn Profile',
      detail: 'lnk.ink/Pmj0044',
      icon: <ExternalLink size={14} className="text-[#8A97B0]" />,
      action: () => {
        window.open(profileData.linkedinUrl, '_blank')
        onClose()
      }
    },
    {
      id: 'open-leetcode',
      category: 'Links',
      label: 'View LeetCode Profile',
      detail: 'leetcode.com/u/xiaoyan2004',
      icon: <ExternalLink size={14} className="text-emerald-400" />,
      action: () => {
        window.open(profileData.leetcodeUrl, '_blank')
        onClose()
      }
    },
    {
      id: 'open-prepmind-demo',
      category: 'Links',
      label: 'PrepMind Live Demo',
      detail: 'prepmind2001.netlify.app',
      icon: <ExternalLink size={14} className="text-[#38BDF8]" />,
      action: () => {
        window.open('https://prepmind2001.netlify.app', '_blank')
        onClose()
      }
    },
    {
      id: 'open-paryatak-demo',
      category: 'Links',
      label: 'Paryatak Suraksha Live Demo',
      detail: 'paryatak-suraksha07.netlify.app',
      icon: <ExternalLink size={14} className="text-[#38BDF8]" />,
      action: () => {
        window.open('https://paryatak-suraksha07.netlify.app/', '_blank')
        onClose()
      }
    }
  ]

  const filtered = commands.filter(
    (c) =>
      c.label.toLowerCase().includes(query.toLowerCase()) ||
      c.detail.toLowerCase().includes(query.toLowerCase()) ||
      c.category.toLowerCase().includes(query.toLowerCase())
  )

  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [isOpen])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        if (isOpen) onClose()
        else {
          setQuery('')
          // trigger open handled by parent
        }
      }

      if (!isOpen) return

      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex((prev) => (prev + 1) % (filtered.length || 1))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex((prev) => (prev - 1 + filtered.length) % (filtered.length || 1))
      } else if (e.key === 'Enter') {
        e.preventDefault()
        if (filtered[selectedIndex]) {
          filtered[selectedIndex].action()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, selectedIndex, filtered, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-24 px-4 bg-[#04060C]/80 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
    >
      <div
        ref={dialogRef}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-xl border border-white/10 bg-[#0A0F1C] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150"
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.08] bg-[#04060C]/60 text-xs font-mono text-[#8A97B0]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            <span className="ml-2">terminal::signal_dispatch</span>
          </div>
          <button 
            onClick={onClose}
            className="text-[#8A97B0] hover:text-white transition-colors cursor-pointer"
            aria-label="Close command palette"
          >
            <X size={14} />
          </button>
        </div>

        {/* Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.06]">
          <Terminal size={18} className="text-[#38BDF8] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or jump to section..."
            className="w-full bg-transparent text-sm text-[#E8EEF9] placeholder-[#8A97B0]/60 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-xs font-mono text-[#8A97B0] hover:text-white"
            >
              CLEAR
            </button>
          )}
        </div>

        {/* Command List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs font-mono text-[#8A97B0]">
              No commands matching "{query}"
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === selectedIndex
              return (
                <button
                  key={item.id}
                  onClick={item.action}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-white/[0.08] text-white border border-white/10'
                      : 'text-[#8A97B0] hover:bg-white/[0.04] border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="shrink-0">{item.icon}</span>
                    <div>
                      <div className={`text-xs font-medium ${isSelected ? 'text-[#E8EEF9]' : 'text-[#8A97B0]'}`}>
                        {item.label}
                      </div>
                      <div className="text-[10px] font-mono text-[#8A97B0]/70">
                        {item.detail}
                      </div>
                    </div>
                  </div>
                  {isSelected && (
                    <CornerDownLeft size={13} className="text-[#38BDF8] shrink-0" />
                  )}
                </button>
              )
            })
          )}
        </div>

        {/* Footer shortcuts info */}
        <div className="flex items-center justify-between px-4 py-2 border-t border-white/[0.06] bg-[#04060C]/40 text-[10px] font-mono text-[#8A97B0]">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>ESC Close</span>
          </div>
          <span className="text-[#38BDF8]">SIGNAL_V2</span>
        </div>
      </div>
    </div>
  )
}

