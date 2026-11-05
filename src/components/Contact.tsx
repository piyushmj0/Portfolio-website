import React, { useState, useEffect } from 'react'
import { profileData } from '../data/profile'
import { Copy, Check, Github, Linkedin, FileText, ArrowUpRight, Clock, Code2 } from 'lucide-react'

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false)
  const [istTime, setIstTime] = useState('')

  useEffect(() => {
    const updateTime = () => {
      // Format current time in Asia/Kolkata (IST)
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      }
      const formatter = new Intl.DateTimeFormat('en-IN', options)
      setIstTime(formatter.format(new Date()))
    }

    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  const copyEmail = () => {
    navigator.clipboard.writeText(profileData.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <footer id="contact" className="relative pt-28 pb-16 px-6 max-w-7xl mx-auto z-10" aria-label="Contact and Footer">
      {/* Contact Banner */}
      <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#0A0F1C] to-[#04060C] p-10 sm:p-16 text-center relative overflow-hidden mb-20 shadow-2xl">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-[#38BDF8]/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-2xl mx-auto space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>AVAILABLE FOR SDE ROLES</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-semibold tracking-[-0.03em] text-[#E8EEF9]">
            Let's build something{' '}
            <span className="accent-serif text-[#38BDF8] text-5xl sm:text-7xl block sm:inline">
              reliable
            </span>
            .
          </h2>

          <p className="text-base sm:text-lg text-[#8A97B0] leading-relaxed">
            Interested in full-stack engineering, scalable backend systems, or data infrastructure? 
            My inbox is always open.
          </p>

          {/* Copy Email & Actions */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={copyEmail}
              className="flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold bg-[#38BDF8] text-[#04060C] hover:bg-[#7DD3FC] transition-all cursor-pointer shadow-[0_0_25px_rgba(56,189,248,0.35)] hover:scale-105 active:scale-95"
            >
              {copied ? (
                <>
                  <Check size={16} />
                  <span>Email Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={16} />
                  <span>Copy: {profileData.email}</span>
                </>
              )}
            </button>

            <a
              href={`mailto:${profileData.email}`}
              className="flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-medium border border-white/15 bg-white/[0.04] text-[#E8EEF9] hover:bg-white/[0.08] hover:border-white/30 transition-all cursor-pointer hover:scale-105 active:scale-95"
            >
              <span>Direct Mail</span>
              <ArrowUpRight size={16} />
            </a>
          </div>

          {/* Social Profiles */}
          <div className="flex items-center justify-center gap-6 pt-6 text-sm font-mono text-[#8A97B0]">
            <a
              href={profileData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Github size={16} />
              <span>GitHub</span>
            </a>
            <span>•</span>
            <a
              href={profileData.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
            >
              <Linkedin size={16} />
              <span>LinkedIn</span>
            </a>
            <span>•</span>
            <a
              href={profileData.leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
            >
              <Code2 size={16} />
              <span>LeetCode</span>
            </a>
            <span>•</span>
            <a
              href={profileData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[#F4B740] transition-colors"
            >
              <FileText size={16} />
              <span>Résumé</span>
            </a>
          </div>
        </div>
      </div>

      {/* Footer bar */}
      <div className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#8A97B0]">
        <div>
          © 2026 Piyush Majhi. Designed & built with precision.
        </div>

        {/* Live IST Clock */}
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.02] border border-white/5">
          <Clock size={13} className="text-[#38BDF8]" />
          <span>{istTime || '12:00:00 PM'} IST (UTC+5:30)</span>
        </div>
      </div>
    </footer>
  )
}

