import React from 'react'
import { projectsData, ProjectItem } from '../data/projects'
import { SignalLock } from '../lib/signalLock'
import { ExternalLink, Github, ArrowUpRight, Cpu, Database, ShieldCheck } from 'lucide-react'

function ProjectIllustration({ type }: { type: ProjectItem['diagramType'] }) {
  if (type === 'pipeline') {
    // PrepMind: Resume -> Gemini Flash 2.0 Parser -> Report Pipeline
    return (
      <div className="w-full h-44 rounded-lg bg-[#04060C]/80 border border-white/5 p-4 flex flex-col justify-between relative overflow-hidden font-mono text-[10px]">
        <div className="flex items-center justify-between text-[#8A97B0]">
          <span>ASYNC_PARSE_STREAM</span>
          <span className="text-[#38BDF8]">HTTP_200 OK</span>
        </div>
        <div className="flex items-center justify-between gap-2 relative z-10 my-auto">
          {/* Node 1 */}
          <div className="p-2.5 rounded bg-white/[0.04] border border-white/10 text-center flex-1">
            <div className="text-white font-medium">Candidate CV</div>
            <div className="text-[#8A97B0] text-[9px]">PDF / Text Stream</div>
          </div>
          {/* Arrow */}
          <div className="text-[#38BDF8] shrink-0 animate-pulse">➔</div>
          {/* Node 2 */}
          <div className="p-2.5 rounded bg-[#38BDF8]/10 border border-[#38BDF8]/30 text-center flex-1">
            <div className="text-[#38BDF8] font-medium flex items-center justify-center gap-1">
              <Cpu size={12} /> Gemini 2.0
            </div>
            <div className="text-[#8A97B0] text-[9px]">-35% Latency</div>
          </div>
          {/* Arrow */}
          <div className="text-[#38BDF8] shrink-0 animate-pulse">➔</div>
          {/* Node 3 */}
          <div className="p-2.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-center flex-1">
            <div className="text-emerald-400 font-medium">Action Report</div>
            <div className="text-[#8A97B0] text-[9px]">&lt;200ms Mongo</div>
          </div>
        </div>
        <div className="flex items-center justify-between text-[9px] text-[#8A97B0]">
          <span>AUTH: JWT HTTP-ONLY SECURE COOKIE</span>
          <span className="text-emerald-400">AWS + DOCKER (200+ USERS)</span>
        </div>
      </div>
    )
  }

  if (type === 'medallion') {
    // EDW: Bronze -> Silver -> Gold Medallion + Star Schema
    return (
      <div className="w-full h-44 rounded-lg bg-[#04060C]/80 border border-white/5 p-4 flex flex-col justify-between relative overflow-hidden font-mono text-[10px]">
        <div className="flex items-center justify-between text-[#8A97B0]">
          <span>SQL_SERVER_2022 // MEDALLION</span>
          <span className="text-[#F4B740]">STAR_SCHEMA</span>
        </div>
        <div className="grid grid-cols-3 gap-2 relative z-10 my-auto text-center">
          {/* Bronze Layer */}
          <div className="p-2 rounded bg-[#C98A5B]/10 border border-[#C98A5B]/30">
            <div className="text-[#C98A5B] font-medium">BRONZE</div>
            <div className="text-[9px] text-[#8A97B0]">Raw CRM / ERP</div>
            <div className="text-[8px] text-[#8A97B0]/60 mt-1">Audit Logger</div>
          </div>
          {/* Silver Layer */}
          <div className="p-2 rounded bg-[#B6C2D6]/10 border border-[#B6C2D6]/30">
            <div className="text-[#B6C2D6] font-medium">SILVER</div>
            <div className="text-[9px] text-[#8A97B0]">100% Validated</div>
            <div className="text-[8px] text-[#8A97B0]/60 mt-1">Null Handled</div>
          </div>
          {/* Gold Layer */}
          <div className="p-2 rounded bg-[#F4B740]/10 border border-[#F4B740]/30">
            <div className="text-[#F4B740] font-medium">GOLD</div>
            <div className="text-[9px] text-[#8A97B0]">Fact + Dimensions</div>
            <div className="text-[8px] text-[#8A97B0]/60 mt-1">Surrogate Keys</div>
          </div>
        </div>
        <div className="flex items-center justify-between text-[9px] text-[#8A97B0]">
          <span>ERROR ISOLATION: TRY...CATCH</span>
          <span className="text-[#F4B740]">TYPE 1 SCD DIMENSIONS</span>
        </div>
      </div>
    )
  }

  // Paryatak Suraksha: Radar Pulse + Safety Ping
  return (
    <div className="w-full h-44 rounded-lg bg-[#04060C]/80 border border-white/5 p-4 flex flex-col justify-between relative overflow-hidden font-mono text-[10px]">
      <div className="flex items-center justify-between text-[#8A97B0]">
        <span>CODESLAYER2K25 // TOP 60 PAN-INDIA</span>
        <span className="text-emerald-400">ACTIVE TELEMETRY</span>
      </div>
      <div className="flex items-center justify-center relative my-auto">
        <div className="relative w-24 h-24 rounded-full border border-white/10 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-[#38BDF8]/40 animate-ping opacity-40" />
          <div className="w-14 h-14 rounded-full border border-[#38BDF8]/20 flex items-center justify-center">
            <div className="w-4 h-4 rounded-full bg-[#38BDF8] flex items-center justify-center shadow-[0_0_12px_#38BDF8]">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
            </div>
          </div>
        </div>
        <div className="absolute right-4 text-right space-y-1">
          <div className="text-white font-medium flex items-center justify-end gap-1">
            <ShieldCheck size={12} className="text-emerald-400" /> Immutable Ledger
          </div>
          <div className="text-[9px] text-[#8A97B0]">Live Threat Rating</div>
          <div className="text-[9px] text-[#38BDF8]">&lt;1s Geo Broadcast</div>
        </div>
      </div>
      <div className="flex items-center justify-between text-[9px] text-[#8A97B0]">
        <span>INCIDENT DISPATCH MATRIX</span>
        <span className="text-[#38BDF8]">NODE.JS / EXPRESS / MONGO</span>
      </div>
    </div>
  )
}

export const Work: React.FC = () => {
  return (
    <section id="work" className="relative py-28 px-6 max-w-7xl mx-auto z-10" aria-label="Selected Work">
      {/* Stage marker */}
      <div className="flex items-center gap-3 mb-12">
        <span className="px-2.5 py-1 rounded text-[10px] font-mono-tabular tracking-widest uppercase bg-[#B6C2D6]/15 text-[#B6C2D6] border border-[#B6C2D6]/30">
          STAGE 02 // BUILD & SYSTEMS
        </span>
        <div className="h-px flex-1 bg-gradient-to-r from-[#B6C2D6]/30 to-transparent" />
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div>
          <div className="text-xs font-mono text-[#8A97B0] uppercase tracking-widest mb-1">
            Engineered Products
          </div>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#E8EEF9]">
            Selected Systems & Work
          </h2>
        </div>
        <p className="text-sm text-[#8A97B0] max-w-md">
          Sticky-stacked architecture cards engineered for high throughput, verified data consistency, and low-latency delivery.
        </p>
      </div>

      {/* Sticky-stacked Cards */}
      <div className="space-y-16">
        {projectsData.map((project, idx) => (
          <div
            key={project.id}
            data-cursor="view"
            className="sticky top-24 rounded-2xl border border-white/10 bg-[#0A0F1C]/95 backdrop-blur-xl p-8 sm:p-10 shadow-2xl transition-all duration-300 hover:border-[#38BDF8]/40 group"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Metadata & Details */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono tracking-widest text-[#38BDF8]">
                    {project.index}
                  </span>
                  <div className="flex items-center gap-3">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-white/5 border border-white/10 text-[#8A97B0] hover:text-white hover:border-white/30 transition-all cursor-pointer"
                        aria-label={`View ${project.title} on GitHub`}
                      >
                        <Github size={16} />
                      </a>
                    ) : (
                      <span className="text-[10px] font-mono text-[#8A97B0]/60 px-2 py-1 rounded bg-white/[0.02] border border-white/5">
                        Internal / On-Prem
                      </span>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/30 hover:bg-[#38BDF8] hover:text-[#04060C] transition-all cursor-pointer"
                      >
                        <span>Live demo</span>
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-[#E8EEF9] mb-2 group-hover:text-[#38BDF8] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm font-mono text-[#8A97B0]">
                    {project.tagline}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-[#8A97B0] leading-relaxed">
                  {project.description}
                </p>

                {/* 3 Count-up Metrics with Signal Lock */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  {project.metrics.map((metric, mIdx) => (
                    <div
                      key={mIdx}
                      className="p-3 rounded-lg bg-white/[0.02] border border-white/5"
                    >
                      <div className="text-lg font-semibold text-[#38BDF8] mb-0.5">
                        <SignalLock value={metric.value} delayMs={mIdx * 120} />
                      </div>
                      <div className="text-[10px] font-mono text-[#8A97B0] leading-tight">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Technical Architecture Highlight */}
                <div className="p-3.5 rounded-lg bg-[#38BDF8]/5 border border-[#38BDF8]/15 text-xs text-[#8A97B0] leading-relaxed">
                  <span className="text-[#38BDF8] font-mono font-medium block mb-0.5">
                    RELIABILITY & RESILIENCE:
                  </span>
                  {project.technicalDetail}
                </div>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded text-xs font-mono text-[#E8EEF9] bg-white/[0.04] border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Column: Custom Architecture Diagram */}
              <div className="lg:col-span-5 flex flex-col justify-center">
                <div className="text-xs font-mono text-[#8A97B0] mb-2 flex items-center justify-between">
                  <span>ARCHITECTURE_TOPOLOGY</span>
                  <span className="text-[#38BDF8]">VERIFIED</span>
                </div>
                <ProjectIllustration type={project.diagramType} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

