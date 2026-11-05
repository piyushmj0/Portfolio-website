import React from 'react'
import { experiencesData } from '../data/experience'
import { SignalLock } from '../lib/signalLock'
import { Briefcase, Calendar, MapPin, GitBranch, Gauge, Zap } from 'lucide-react'

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="relative py-28 px-6 max-w-7xl mx-auto z-10" aria-label="Experience">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div>
          <div className="text-xs font-mono text-[#8A97B0] uppercase tracking-widest mb-1">
            Industry Trajectory
          </div>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#E8EEF9]">
            Work Experience
          </h2>
        </div>
        <p className="text-sm text-[#8A97B0] max-w-md">
          Measurable production impact delivered through systematic performance audits, composable frontend architecture, and automated testing workflows.
        </p>
      </div>

      <div className="space-y-12">
        {experiencesData.map((exp, idx) => (
          <div
            key={idx}
            className="p-8 sm:p-10 rounded-2xl border border-white/10 bg-[#0A0F1C]/80 backdrop-blur-md relative overflow-hidden"
          >
            {/* Ambient subtle glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#38BDF8]/5 rounded-full blur-3xl pointer-events-none" />

            {/* Header info */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/[0.08] mb-8">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#38BDF8] uppercase tracking-wider mb-1">
                  <Briefcase size={14} />
                  <span>{exp.company}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-semibold text-[#E8EEF9]">
                  {exp.role}
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#8A97B0]">
                <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/10">
                  <Calendar size={13} className="text-[#38BDF8]" />
                  {exp.period}
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/10">
                  <MapPin size={13} />
                  {exp.location}
                </span>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#8A97B0] max-w-3xl mb-8 leading-relaxed">
              {exp.overview}
            </p>

            {/* Instrument-Panel Metric Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {exp.metrics.map((metric, mIdx) => (
                <div
                  key={mIdx}
                  className="p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-[#38BDF8]/30 transition-colors flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xl sm:text-2xl font-bold text-[#E8EEF9]">
                      <SignalLock value={metric.stat} delayMs={mIdx * 100} />
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/20">
                      {metric.impact}
                    </span>
                  </div>
                  <p className="text-xs text-[#8A97B0] leading-relaxed">
                    {metric.context}
                  </p>
                </div>
              ))}
            </div>

            {/* Stack chips */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="text-xs font-mono text-[#8A97B0] mr-2">TECH_STACK //</span>
              {exp.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded text-xs font-mono text-[#E8EEF9] bg-white/[0.04] border border-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

