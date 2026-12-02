import { useState } from 'react';
import { ArrowRight, GraduationCap } from 'lucide-react';
import { EXPERTISE_ITEMS, PROFILE } from '../data/portfolioData';
import { SplitHeading } from './SplitHeading';

export function AboutSection() {
  const [activeSkillId, setActiveSkillId] = useState<string>(EXPERTISE_ITEMS[0].id);

  const activeSkill =
    EXPERTISE_ITEMS.find((item) => item.id === activeSkillId) ?? EXPERTISE_ITEMS[0];

  return (
    <section
      id="tentang"
      className="relative z-10 py-20 sm:py-24 px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="rounded-[2rem] bg-[#111111] text-[#FFF8F2] p-7 sm:p-10 lg:p-14 shadow-[0_28px_70px_-20px_rgba(17,17,17,0.5)] border border-[#FFF8F2]/10">
          <div className="pb-10 border-b border-[#FFF8F2]/12">
            <p className="text-xs font-mono tracking-wider text-[#FF5500] mb-3">
              02 · TENTANG & KEAHLIAN
            </p>
            <SplitHeading
              as="h2"
              text="Membangun Produk Digital dengan Presisi & Karakter"
              highlightWords={['Presisi', 'Karakter']}
              highlightClassName="text-[#FF5500]"
              className="font-display font-extrabold text-[clamp(1.9rem,3.6vw,3.1rem)] leading-[1.1] tracking-tight text-[#FFF8F2] max-w-3xl"
            />
          </div>

          <div
            id="keahlian"
            className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
          >
            {/* Left Side: Bio & Academic Context */}
            <div className="lg:col-span-5 space-y-5">
              <p className="text-base leading-relaxed text-[#FFF8F2]/90">
                {PROFILE.aboutBioPrimary}
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-[#FFF8F2]/70">
                {PROFILE.aboutBioSecondary}
              </p>

              <div className="pt-4 border-t border-[#FFF8F2]/12 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#FF5500]/18 text-[#FF5500] flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#FFF8F2]">
                    Universitas Komputama Cilacap
                  </p>
                  <p className="text-xs text-[#FFF8F2]/60 mt-0.5">
                    Mahasiswa Aktif · Pengembangan Web & Desain Produk Digital
                  </p>
                </div>
              </div>
            </div>

            {/* Right Side: Interactive Skill & Service Selector */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-mono text-[#FFF8F2]/55 mb-3">
                  PILIH BIDANG KEAHLIAN UNTUK MELIHAT DETAIL
                </p>
                <div
                  role="tablist"
                  aria-label="Daftar keahlian dan layanan"
                  className="flex flex-wrap gap-2.5"
                >
                  {EXPERTISE_ITEMS.map((skill) => {
                    const isActive = skill.id === activeSkill.id;
                    return (
                      <button
                        key={skill.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveSkillId(skill.id)}
                        className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500] ${
                          isActive
                            ? 'bg-[#FF5500] text-[#111111] shadow-[0_8px_22px_-6px_rgba(255,85,0,0.65)]'
                            : 'bg-[#FFF8F2]/8 text-[#FFF8F2]/85 hover:bg-[#FFF8F2]/16 hover:text-[#FFF8F2]'
                        }`}
                      >
                        <span className="font-mono text-[11px] opacity-75">
                          {skill.number}
                        </span>
                        <span>{skill.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Expertise Detail Card */}
              <div
                role="tabpanel"
                data-testid="active-expertise-panel"
                className="rounded-2xl bg-[#FFF8F2]/[0.06] border border-[#FFF8F2]/12 p-6 sm:p-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-mono text-[#FF5500]">
                    LAYANAN {activeSkill.number}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#FFF8F2]/45" aria-hidden="true" />
                </div>

                <h3 className="mt-2 font-display font-bold text-xl sm:text-2xl text-[#FFF8F2]">
                  {activeSkill.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#FFF8F2]/80">
                  {activeSkill.description}
                </p>

                <div className="mt-5 pt-4 border-t border-[#FFF8F2]/10 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#FFF8F2]/65">
                  <span className="font-semibold text-[#FFF8F2]">Perangkat Utama:</span>
                  <span>{activeSkill.tools.join(' · ')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
