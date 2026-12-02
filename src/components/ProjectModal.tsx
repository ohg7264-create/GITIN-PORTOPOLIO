import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, X } from 'lucide-react';
import type { PortfolioProject } from '../data/portfolioData';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onContact: () => void;
}

export function ProjectModal({ project, onClose, onContact }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111111]/75 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FFF8F2] text-[#111111] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.65)] border border-[#111111]/15"
          >
            {/* Header Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 bg-[#FFF8F2]/95 backdrop-blur-md px-6 py-4 border-b border-[#111111]/10">
              <div className="flex items-center gap-2 text-xs font-medium text-[#111111]/70">
                <span className="font-mono font-semibold text-[#D94300]">
                  {project.indexNumber}
                </span>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{project.year}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup detail proyek"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#111111] text-[#FFF8F2] hover:bg-[#FF5500] hover:text-[#111111] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Artwork Showcase */}
            <div className="w-full h-52 sm:h-64 border-b border-[#111111]/10 overflow-hidden">
              <ProjectArtwork variant={project.artworkVariant} title={project.title} />
            </div>

            {/* Case Study Details */}
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h3
                  id="modal-project-title"
                  className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-[#111111]"
                >
                  {project.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#111111]/80">
                  {project.summary}
                </p>
              </div>

              {/* Project Meta Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-[#111111]/12 text-sm">
                <div>
                  <p className="text-xs text-[#111111]/55">Klien / Konteks</p>
                  <p className="mt-1 font-semibold text-[#111111]">{project.client}</p>
                </div>
                <div>
                  <p className="text-xs text-[#111111]/55">Peran</p>
                  <p className="mt-1 font-semibold text-[#111111]">{project.role}</p>
                </div>
                <div>
                  <p className="text-xs text-[#111111]/55">Hasil Utama</p>
                  <p className="mt-1 font-semibold text-[#D94300]">{project.impactMetric}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-display font-bold text-base text-[#111111]">
                    Tantangan
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#111111]/78">
                    {project.challenge}
                  </p>
                </div>
                <div>
                  <h4 className="font-display font-bold text-base text-[#111111]">
                    Pendekatan Solusi
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#111111]/78">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Deliverables & Tech */}
              <div className="rounded-2xl bg-[#111111]/[0.04] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="text-xs font-mono text-[#111111]/60">
                    CAKUPAN PEKERJAAN & TEKNOLOGI
                  </p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm font-medium text-[#111111]">
                    {project.deliverables.map((item) => (
                      <span key={item} className="inline-flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#D94300]" aria-hidden="true" />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-[#111111]/65 pt-1">
                    Teknologi: {project.techStack.join(' · ')}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onContact();
                  }}
                  className="rounded-full bg-[#111111] px-5 py-2.5 text-sm font-semibold text-[#FFF8F2] hover:bg-[#FF5500] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Diskusikan Proyek Serupa
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
