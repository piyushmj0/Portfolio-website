import React, { useState, useEffect, useRef } from 'react'
import { achievementsData } from '../data/achievements'
import { certificatesData, CertificateItem } from '../data/certificates'
import { Trophy, Award, Medal, Code2, ExternalLink, X, Eye } from 'lucide-react'

export const AchievementsCertificates: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  // Keyboard accessibility for modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedCert) {
        setSelectedCert(null)
      }
    }

    if (selectedCert) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
      setTimeout(() => closeButtonRef.current?.focus(), 50)
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedCert])

  const achievementIcons: Record<string, React.ReactNode> = {
    codeslayer: <Trophy size={18} className="text-[#F4B740]" />,
    internit: <Medal size={18} className="text-[#38BDF8]" />,
    'mst-gold': <Award size={18} className="text-[#F4B740]" />,
    leetcode: <Code2 size={18} className="text-emerald-400" />
  }

  return (
    <section id="achievements" className="relative py-28 px-6 max-w-7xl mx-auto z-10" aria-label="Achievements & Certifications">
      {/* Stage marker */}
      <div className="flex items-center gap-3 mb-12">
        <span className="px-2.5 py-1 rounded text-[10px] font-mono-tabular tracking-widest uppercase bg-[#F4B740]/15 text-[#F4B740] border border-[#F4B740]/30">
          STAGE 03 // SHIP & VERIFICATION
        </span>
        <div className="h-px flex-1 bg-gradient-to-r from-[#F4B740]/30 to-transparent" />
      </div>

      {/* Grid: Achievements on Left, Certifications on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Achievements Column */}
        <div className="lg:col-span-6 space-y-8">
          <div>
            <div className="text-xs font-mono text-[#F4B740] uppercase tracking-widest mb-1">
              Honors & Milestones
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#E8EEF9]">
              Achievements
            </h2>
          </div>

          <div className="space-y-4">
            {achievementsData.map((item) => (
              <div
                key={item.id}
                className="p-5 rounded-xl border border-white/10 bg-[#0A0F1C]/70 backdrop-blur-sm hover:border-[#F4B740]/40 transition-colors flex items-start gap-4"
              >
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 shrink-0 mt-0.5">
                  {achievementIcons[item.id] || <Award size={18} />}
                </div>
                <div className="space-y-1 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-semibold text-[#E8EEF9]">
                      {item.url ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#F4B740] transition-colors inline-flex items-center gap-1.5"
                        >
                          <span>{item.title}</span>
                          <ExternalLink size={13} className="text-[#F4B740]" />
                        </a>
                      ) : (
                        item.title
                      )}
                    </h3>
                    {item.badge && (
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[#F4B740]/10 text-[#F4B740] border border-[#F4B740]/20 whitespace-nowrap">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#8A97B0] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications Column */}
        <div className="lg:col-span-6 space-y-8">
          <div>
            <div className="text-xs font-mono text-[#38BDF8] uppercase tracking-widest mb-1">
              Verified Learning
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#E8EEF9]">
              Certifications
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {certificatesData.map((cert) => (
              <div
                key={cert.id}
                className="group p-4 rounded-xl border border-white/10 bg-[#0A0F1C]/70 backdrop-blur-sm hover:border-[#38BDF8]/40 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Thumbnail */}
                  <div className="relative aspect-[16/10] rounded-lg overflow-hidden border border-white/10 mb-3 bg-[#04060C]">
                    <img
                      src={cert.imageUrl}
                      alt={cert.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-80 group-hover:opacity-100"
                    />
                    <button
                      onClick={() => setSelectedCert(cert)}
                      className="absolute inset-0 bg-[#04060C]/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-xs font-mono text-white cursor-pointer"
                      aria-label={`Preview certificate for ${cert.title}`}
                    >
                      <Eye size={14} />
                      <span>Preview</span>
                    </button>
                  </div>

                  <h3 className="text-sm font-semibold text-[#E8EEF9] mb-1 group-hover:text-[#38BDF8] transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-[#8A97B0] mb-2">{cert.issuer}</p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/5 text-[10px] font-mono text-[#8A97B0]">
                  <span>{cert.date}</span>
                  <button
                    onClick={() => setSelectedCert(cert)}
                    className="text-[#38BDF8] hover:underline cursor-pointer"
                  >
                    View credential ↗
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Accessible, Focus-Trapped Certificate Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-[#04060C]/85 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedCert(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Certificate: ${selectedCert.title}`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl rounded-2xl border border-white/15 bg-[#0A0F1C] shadow-2xl overflow-hidden relative animate-in zoom-in-95 duration-200"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/10 bg-[#04060C]/60">
              <div>
                <h3 className="text-base font-semibold text-[#E8EEF9]">
                  {selectedCert.title}
                </h3>
                <p className="text-xs font-mono text-[#8A97B0]">
                  {selectedCert.issuer} • {selectedCert.date}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                onClick={() => setSelectedCert(null)}
                className="p-2 rounded-full text-[#8A97B0] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Image */}
            <div className="p-4 bg-[#04060C] flex items-center justify-center max-h-[75vh] overflow-auto">
              <img
                src={selectedCert.imageUrl}
                alt={selectedCert.title}
                className="max-h-[68vh] w-auto object-contain rounded-lg border border-white/10"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

