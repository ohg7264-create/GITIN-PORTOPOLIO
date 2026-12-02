import { ArrowDownRight, ArrowUpRight, Compass, Layers } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SplitHeading } from './SplitHeading';

interface HeroSectionProps {
  onNavigate: (targetId: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative z-10 pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-44 lg:pb-28 px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typographic Anchor */}
          <div className="lg:col-span-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#111111] text-[#FFF8F2] px-4 py-1.5 text-xs sm:text-sm font-medium tracking-wide mb-7 shadow-[0_10px_24px_-10px_rgba(17,17,17,0.5)]">
                <Compass className="w-3.5 h-3.5 text-[#FF5500]" aria-hidden="true" />
                <span>{PROFILE.availabilityBadge}</span>
              </div>

              <SplitHeading
                as="h1"
                immediate
                text={PROFILE.heroHeadline}
                highlightWords={['Gitin', 'Arifysa', 'Fadilah']}
                highlightClassName="text-[#FFF8F2]"
                className="font-display font-extrabold text-[clamp(2.25rem,4.6vw,4.15rem)] leading-[1.06] tracking-tight text-[#111111]"
              />

              <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#111111]/90 font-medium">
                {PROFILE.heroSubheadline}
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('karya')}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#111111] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#FFF8F2] hover:bg-[#FFF8F2] hover:text-[#111111] transition-colors duration-200 shadow-[0_14px_32px_-12px_rgba(17,17,17,0.55)] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF8F2]"
              >
                <span>Lihat Karya</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('tentang')}
                className="inline-flex items-center gap-2 rounded-full border border-[#111111]/35 bg-[#FFF8F2]/25 backdrop-blur-sm px-7 py-3.5 text-sm sm:text-base font-semibold text-[#111111] hover:bg-[#FFF8F2] hover:border-[#FFF8F2] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
              >
                <span>Tentang Saya</span>
              </button>
            </div>
          </div>

          {/* Right Editorial Identity Card */}
          <div className="lg:col-span-4 flex">
            <div className="w-full rounded-3xl bg-[#111111] text-[#FFF8F2] p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-[0_24px_60px_-18px_rgba(17,17,17,0.45)] border border-[#FFF8F2]/10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-mono text-[#FFF8F2]/60">PROFIL RINGKAS</p>
                  <p className="mt-1 font-display font-bold text-xl text-[#FFF8F2]">
                    {PROFILE.fullName}
                  </p>
                  <p className="mt-1 text-xs text-[#FFF8F2]/65">
                    Creative Frontend &amp; UI/UX Enthusiast
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#FF5500] text-[#111111] flex items-center justify-center shrink-0">
                  <Layers className="w-5 h-5" aria-hidden="true" />
                </div>
              </div>

              <div className="py-5 border-y border-[#FFF8F2]/12 space-y-4">
                <div>
                  <p className="text-xs text-[#FFF8F2]/55">Afiliasi Akademik</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#FFF8F2]">
                    Universitas Komputama Cilacap
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#FFF8F2]/55">Domisili</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#FFF8F2]">
                    {PROFILE.location}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#FFF8F2]/55">Fokus Utama</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#FFF8F2]">
                    Frontend Engineering · UI/UX Design · Motion Web
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('kontak')}
                className="group inline-flex items-center justify-between w-full rounded-2xl bg-[#FFF8F2]/10 hover:bg-[#FF5500] px-4 py-3 text-sm font-semibold text-[#FFF8F2] hover:text-[#111111] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500]"
              >
                <span>Diskusi Proyek Baru</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
