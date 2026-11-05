import React from 'react'
import { profileData } from '../data/profile'
import { skillLayers } from '../data/skills'
import { GraduationCap, Layers, Cpu, Database, Cloud } from 'lucide-react'

export const AboutSkills: React.FC = () => {
  return (
    <section id="about" className="relative py-28 px-6 max-w-7xl mx-auto z-10" aria-label="About & Skills">
      {/* Stage marker */}
      <div className="flex items-center gap-3 mb-12">
        <span className="px-2.5 py-1 rounded text-[10px] font-mono-tabular tracking-widest uppercase bg-[#C98A5B]/15 text-[#C98A5B] border border-[#C98A5B]/30">
          STAGE 01 // FOUNDATIONS
        </span>
        <div className="h-px flex-1 bg-gradient-to-r from-[#C98A5B]/30 to-transparent" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
        {/* About column */}
        <div className="lg:col-span-7 space-y-6">
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#E8EEF9]">
            Finding structure inside{' '}
            <span className="accent-serif text-[#C98A5B] font-normal">noisy</span> data.
          </h2>
          <p className="text-base sm:text-lg text-[#8A97B0] leading-relaxed">
            {profileData.about}
          </p>

          {/* Education Card */}
          <div className="p-6 rounded-xl border border-white/10 bg-[#0A0F1C]/80 backdrop-blur-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#C98A5B]/5 rounded-full blur-2xl" />
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-[#C98A5B]/10 border border-[#C98A5B]/20 text-[#C98A5B] shrink-0">
                <GraduationCap size={22} />
              </div>
              <div className="space-y-1">
                <div className="text-xs font-mono uppercase tracking-widest text-[#C98A5B]">
                  Education // NIT Delhi
                </div>
                <h3 className="text-lg font-semibold text-[#E8EEF9]">
                  {profileData.education.institution}
                </h3>
                <p className="text-sm text-[#8A97B0]">
                  {profileData.education.degree}
                </p>
                <div className="flex items-center gap-4 pt-2 text-xs font-mono text-[#8A97B0]">
                  <span>{profileData.education.expectedYear}</span>
                  <span>•</span>
                  <span className="text-[#E8EEF9] font-medium">{profileData.education.cgpa}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Foundations callout */}
        <div className="lg:col-span-5 flex flex-col justify-between p-8 rounded-2xl border border-white/10 bg-gradient-to-br from-[#0A0F1C] to-[#04060C] relative">
          <div className="space-y-4">
            <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#38BDF8]">
              <Layers size={20} />
            </div>
            <h3 className="text-xl font-medium text-[#E8EEF9]">
              Engineering Discipline
            </h3>
            <p className="text-sm text-[#8A97B0] leading-relaxed">
              Every data system and web application is built on predictable invariants:
              formal algorithmic analysis, relational schema normalization, resilient error boundaries, and defensive API design.
            </p>
          </div>
          <div className="pt-8 border-t border-white/10 grid grid-cols-2 gap-4 text-xs font-mono text-[#8A97B0]">
            <div>
              <span className="text-white block font-semibold text-base mb-0.5">ECE</span>
              Signal processing & systems
            </div>
            <div>
              <span className="text-white block font-semibold text-base mb-0.5">SWE</span>
              Full-stack & data warehouses
            </div>
          </div>
        </div>
      </div>

      {/* Skills Section - 3 Layers */}
      <div id="skills" className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-mono text-[#8A97B0] uppercase tracking-widest mb-1">
              Architecture Hierarchy
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-[#E8EEF9]">
              The Three-Layer System
            </h2>
          </div>
          <p className="text-xs font-mono text-[#8A97B0] max-w-xs">
            Bronze Foundations → Silver Build → Gold Delivery
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillLayers.map((layer) => {
            const tintStyles = {
              bronze: {
                border: 'border-[#C98A5B]/25 hover:border-[#C98A5B]/60',
                header: 'text-[#C98A5B]',
                badge: 'bg-[#C98A5B]/10 text-[#C98A5B] border-[#C98A5B]/20',
                chip: 'bg-[#C98A5B]/5 border-[#C98A5B]/20 hover:border-[#C98A5B]/40',
                icon: <Cpu size={18} />
              },
              silver: {
                border: 'border-[#B6C2D6]/25 hover:border-[#B6C2D6]/60',
                header: 'text-[#B6C2D6]',
                badge: 'bg-[#B6C2D6]/10 text-[#B6C2D6] border-[#B6C2D6]/20',
                chip: 'bg-[#B6C2D6]/5 border-[#B6C2D6]/20 hover:border-[#B6C2D6]/40',
                icon: <Database size={18} />
              },
              gold: {
                border: 'border-[#F4B740]/25 hover:border-[#F4B740]/60',
                header: 'text-[#F4B740]',
                badge: 'bg-[#F4B740]/10 text-[#F4B740] border-[#F4B740]/20',
                chip: 'bg-[#F4B740]/5 border-[#F4B740]/20 hover:border-[#F4B740]/40',
                icon: <Cloud size={18} />
              }
            }[layer.badgeTint]

            return (
              <div
                key={layer.layer}
                className={`p-6 rounded-xl border bg-[#0A0F1C]/70 backdrop-blur-sm transition-all duration-300 flex flex-col justify-between ${tintStyles.border}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`p-2 rounded-lg ${tintStyles.badge}`}>
                      {tintStyles.icon}
                    </span>
                    <span className={`text-[10px] font-mono tracking-widest uppercase px-2 py-0.5 rounded border ${tintStyles.badge}`}>
                      {layer.badgeTint.toUpperCase()} LAYER
                    </span>
                  </div>

                  <h3 className={`text-lg font-semibold mb-1 ${tintStyles.header}`}>
                    {layer.layerTitle}
                  </h3>
                  <p className="text-xs font-mono text-[#8A97B0] mb-6">
                    {layer.stageMeaning}
                  </p>

                  <div className="space-y-4">
                    {layer.items.map((item, idx) => (
                      <div key={idx} className="space-y-2">
                        <div className="text-xs font-mono uppercase text-[#8A97B0]/80">
                          {item.category}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {item.skills.map((skill, sIdx) => (
                            <span
                              key={sIdx}
                              className={`px-2.5 py-1 rounded text-xs text-[#E8EEF9] border transition-colors ${tintStyles.chip}`}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

