import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  PORTFOLIO_PROJECTS,
  PROJECT_CATEGORIES,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/portfolioData';
import {
  filterProjectsByCategory,
  formatProjectCountLabel,
} from '../utils/portfolioHelpers';
import { SplitHeading } from './SplitHeading';
import { ProjectArtwork } from './ProjectArtwork';

gsap.registerPlugin(ScrollTrigger);

interface WorksSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

export function WorksSection({ onSelectProject }: WorksSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Semua');

  useEffect(() => {
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => window.clearTimeout(id);
  }, [activeCategory]);

  const filteredProjects = filterProjectsByCategory(
    PORTFOLIO_PROJECTS,
    activeCategory
  );

  return (
    <section id="karya" className="relative z-10 py-20 sm:py-24 px-4 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        {/* Section Header & Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#111111]/15">
          <div>
            <p className="text-xs font-mono tracking-wider text-[#111111]/75 mb-3">
              01 · PORTOFOLIO TERKURASI
            </p>
            <SplitHeading
              as="h2"
              text="Karya Pilihan Terbaik"
              highlightWords={['Terbaik']}
              highlightClassName="text-[#FFF8F2]"
              className="font-display font-extrabold text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.08] tracking-tight text-[#111111]"
            />
            <p className="mt-3 text-sm font-medium text-[#111111]/80" data-testid="project-count">
              {formatProjectCountLabel(filteredProjects.length, activeCategory)}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori karya"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl bg-[#111111]/10 p-1.5 self-start md:self-auto"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
                    isActive
                      ? 'bg-[#111111] text-[#FFF8F2] shadow-sm'
                      : 'text-[#111111]/80 hover:text-[#111111] hover:bg-[#FFF8F2]/35'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4 Interactive Motion Project Cards */}
        <div
          data-testid="projects-grid"
          className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              data-testid={`project-card-${project.id}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{
                y: -10,
                scale: 1.02,
                transition: { type: 'spring', stiffness: 320, damping: 24 },
              }}
              className="group relative rounded-3xl bg-[#FFF8F2] border border-[#111111]/12 shadow-[0_14px_34px_-16px_rgba(17,17,17,0.28)] hover:shadow-[0_28px_60px_-18px_rgba(17,17,17,0.42)] transition-shadow duration-300 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                aria-label={`Buka detail proyek ${project.title}`}
                className="w-full h-full text-left flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF5500]"
              >
                {/* Thumbnail Preview with Zoom on Hover */}
                <div className="relative w-full aspect-[16/10] overflow-hidden border-b border-[#111111]/10">
                  <div className="w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]">
                    <ProjectArtwork
                      variant={project.artworkVariant}
                      title={project.title}
                    />
                  </div>
                </div>

                {/* Card Copy & Metadata */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2 text-xs font-medium text-[#111111]/65">
                        <span className="font-mono tabular-nums text-[#D94300] font-semibold">
                          {project.indexNumber}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-[#111111]">{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.year}</span>
                      </div>

                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#111111]/6 text-[#111111] group-hover:bg-[#FF5500] group-hover:text-[#FFF8F2] transition-colors duration-200 shrink-0">
                        <ArrowUpRight
                          className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>

                    <h3 className="mt-3 font-display font-bold text-xl sm:text-2xl text-[#111111] tracking-tight">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#111111]/78">
                      {project.summary}
                    </p>
                  </div>

                  {/* Clean Tech Stack Metadata Row */}
                  <div className="mt-6 pt-4 border-t border-[#111111]/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#111111]/65">
                    <span className="font-medium text-[#111111]/80">
                      {project.techStack.join(' · ')}
                    </span>
                    <span className="font-semibold text-[#D94300] group-hover:underline">
                      Lihat Studi Kasus
                    </span>
                  </div>
                </div>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
