import type { PortfolioProject } from '../data/portfolioData';

interface ProjectArtworkProps {
  variant: PortfolioProject['artworkVariant'];
  title: string;
}

export function ProjectArtwork({ variant, title }: ProjectArtworkProps) {
  if (variant === 'portal') {
    return (
      <div
        role="img"
        aria-label={`Pratinjau visual ${title}`}
        className="relative w-full h-full overflow-hidden bg-gradient-to-br from-[#111111] via-[#1C1816] to-[#3A190B] p-5 sm:p-6 flex flex-col justify-between"
      >
        <div
          className="absolute -top-10 -right-10 w-44 h-44 rounded-full opacity-60"
          style={{
            background: 'radial-gradient(circle, #FF5500 0%, rgba(255,85,0,0) 70%)',
          }}
        />
        <div className="relative z-10 flex items-center justify-between text-[#FFF8F2]/70 text-xs font-mono">
          <span>SIAKAD · 2026</span>
          <span>KRS AKTIF</span>
        </div>

        {/* Clean UI Dashboard Wireframe SVG */}
        <svg
          viewBox="0 0 360 190"
          className="relative z-10 w-full h-auto drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)]"
          fill="none"
        >
          <rect
            x="4"
            y="8"
            width="352"
            height="174"
            rx="14"
            fill="#FFF8F2"
            fillOpacity="0.96"
          />
          <rect x="20" y="26" width="96" height="14" rx="4" fill="#111111" />
          <rect x="20" y="48" width="146" height="8" rx="4" fill="#111111" fillOpacity="0.22" />
          <rect x="276" y="26" width="62" height="22" rx="11" fill="#FF5500" />
          <rect x="20" y="74" width="152" height="88" rx="10" fill="#111111" fillOpacity="0.06" />
          <rect x="34" y="90" width="70" height="10" rx="3" fill="#FF5500" />
          <rect x="34" y="108" width="118" height="8" rx="3" fill="#111111" fillOpacity="0.45" />
          <rect x="34" y="124" width="96" height="8" rx="3" fill="#111111" fillOpacity="0.25" />
          <rect x="34" y="140" width="108" height="8" rx="3" fill="#111111" fillOpacity="0.25" />
          <rect x="184" y="74" width="154" height="40" rx="10" fill="#111111" />
          <circle cx="206" cy="94" r="10" fill="#FF5500" />
          <rect x="226" y="88" width="84" height="6" rx="3" fill="#FFF8F2" />
          <rect x="226" y="99" width="52" height="5" rx="2.5" fill="#FFF8F2" fillOpacity="0.55" />
          <rect x="184" y="122" width="154" height="40" rx="10" fill="#D94300" fillOpacity="0.14" />
          <rect x="198" y="135" width="90" height="6" rx="3" fill="#111111" />
          <rect x="198" y="146" width="62" height="5" rx="2.5" fill="#111111" fillOpacity="0.4" />
        </svg>
      </div>
    );
  }

  if (variant === 'commerce') {
    return (
      <div
        role="img"
        aria-label={`Pratinjau visual ${title}`}
        className="relative w-full h-full overflow-hidden bg-gradient-to-br from-[#FFF8F2] via-[#FFE6D6] to-[#FFC8A6] p-5 sm:p-6 flex flex-col justify-between"
      >
        <div className="flex items-center justify-between text-[#111111]/65 text-xs font-mono">
          <span>KOLEKTIF KRIYA</span>
          <span>ETALASE WEB</span>
        </div>

        <svg
          viewBox="0 0 360 190"
          className="w-full max-h-[82%] drop-shadow-[0_14px_24px_rgba(17,17,17,0.14)]"
          fill="none"
        >
          <rect x="6" y="10" width="166" height="170" rx="14" fill="#111111" />
          <circle cx="89" cy="82" r="42" fill="#FF5500" />
          <path
            d="M66 112C74 96 104 96 112 112"
            stroke="#FFF8F2"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="89" cy="70" r="14" fill="#FFF8F2" />
          <rect x="24" y="142" width="84" height="8" rx="4" fill="#FFF8F2" />
          <rect x="24" y="156" width="52" height="6" rx="3" fill="#FFF8F2" fillOpacity="0.5" />

          <rect x="184" y="10" width="170" height="78" rx="14" fill="#FF5500" />
          <rect x="200" y="28" width="88" height="10" rx="4" fill="#111111" />
          <rect x="200" y="46" width="128" height="7" rx="3.5" fill="#FFF8F2" />
          <rect x="200" y="59" width="96" height="7" rx="3.5" fill="#FFF8F2" fillOpacity="0.8" />

          <rect x="184" y="100" width="170" height="80" rx="14" fill="#FFF8F2" stroke="#111111" strokeOpacity="0.14" />
          <rect x="202" y="118" width="42" height="44" rx="8" fill="#D94300" />
          <rect x="256" y="122" width="76" height="9" rx="4" fill="#111111" />
          <rect x="256" y="138" width="54" height="7" rx="3.5" fill="#111111" fillOpacity="0.45" />
          <rect x="256" y="153" width="66" height="7" rx="3.5" fill="#FF5500" />
        </svg>
      </div>
    );
  }

  if (variant === 'festival') {
    return (
      <div
        role="img"
        aria-label={`Pratinjau visual ${title}`}
        className="relative w-full h-full overflow-hidden bg-gradient-to-br from-[#D94300] via-[#FF5500] to-[#111111] p-5 sm:p-6 flex flex-col justify-between"
      >
        <div className="flex items-center justify-between text-[#FFF8F2]/80 text-xs font-mono">
          <span>KARSA FEST</span>
          <span>IDENTITAS VISUAL</span>
        </div>

        <svg
          viewBox="0 0 360 190"
          className="w-full max-h-[82%]"
          fill="none"
        >
          <rect x="10" y="12" width="340" height="166" rx="14" fill="#111111" />
          <path
            d="M36 144L108 38L164 114L224 44L324 144H36Z"
            fill="#FF5500"
            fillOpacity="0.92"
          />
          <circle cx="272" cy="58" r="24" fill="#FFF8F2" />
          <rect x="34" y="34" width="92" height="12" rx="3" fill="#FFF8F2" />
          <rect x="34" y="54" width="64" height="8" rx="3" fill="#FFF8F2" fillOpacity="0.55" />
          <rect x="34" y="152" width="144" height="8" rx="4" fill="#FFF8F2" fillOpacity="0.85" />
          <rect x="242" y="150" width="84" height="12" rx="6" fill="#D94300" />
        </svg>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`Pratinjau visual ${title}`}
      className="relative w-full h-full overflow-hidden bg-gradient-to-br from-[#191716] via-[#111111] to-[#2B1206] p-5 sm:p-6 flex flex-col justify-between"
    >
      <div className="flex items-center justify-between text-[#FFF8F2]/75 text-xs font-mono">
        <span>RITME STUDI</span>
        <span>BLOK WAKTU</span>
      </div>

      <svg viewBox="0 0 360 190" className="w-full max-h-[82%]" fill="none">
        <rect x="8" y="12" width="344" height="166" rx="14" fill="#FFF8F2" />
        <rect x="24" y="28" width="110" height="134" rx="10" fill="#111111" />
        <circle cx="79" cy="84" r="32" stroke="#FF5500" strokeWidth="8" />
        <path
          d="M79 52A32 32 0 0 1 111 84"
          stroke="#FFF8F2"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <rect x="44" y="134" width="70" height="8" rx="4" fill="#FFF8F2" />

        <rect x="150" y="28" width="184" height="36" rx="9" fill="#FF5500" />
        <rect x="166" y="42" width="96" height="8" rx="4" fill="#111111" />

        <rect x="150" y="76" width="184" height="38" rx="9" fill="#111111" fillOpacity="0.08" />
        <rect x="166" y="91" width="124" height="8" rx="4" fill="#111111" fillOpacity="0.6" />

        <rect x="150" y="126" width="184" height="36" rx="9" fill="#111111" fillOpacity="0.08" />
        <rect x="166" y="140" width="84" height="8" rx="4" fill="#D94300" />
      </svg>
    </div>
  );
}
