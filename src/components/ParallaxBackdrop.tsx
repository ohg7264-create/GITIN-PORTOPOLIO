import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function ParallaxBackdrop() {
  const backdropRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = backdropRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const layers = el.querySelectorAll<HTMLElement>('[data-parallax-speed]');
      layers.forEach((layer) => {
        const speed = Number(layer.dataset.parallaxSpeed ?? '-20');
        gsap.to(layer, {
          yPercent: speed,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        });
      });
    }, backdropRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={backdropRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
    >
      {/* Subtle full-page burnt-orange atmospheric gradient base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 82% 14%, rgba(255, 138, 61, 0.45) 0%, rgba(255, 85, 0, 0) 46%), radial-gradient(circle at 12% 78%, rgba(217, 67, 0, 0.82) 0%, rgba(255, 85, 0, 0) 55%)',
        }}
      />

      {/* Layer 1: Slow deep burnt-orange geometric gradient orbs */}
      <div
        data-parallax-speed="-18"
        className="absolute -inset-y-24 inset-x-0 will-change-transform"
      >
        <div
          className="absolute top-[6%] -right-[8%] w-[36rem] h-[36rem] rounded-full opacity-80"
          style={{
            background:
              'radial-gradient(circle at 35% 35%, #FF6B1A 0%, #D94300 68%, rgba(217, 67, 0, 0) 100%)',
          }}
        />
        <div
          className="absolute top-[52%] -left-[10%] w-[42rem] h-[42rem] rounded-full opacity-75"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, #D94300 0%, rgba(190, 52, 0, 0.45) 60%, rgba(217, 67, 0, 0) 100%)',
          }}
        />
        <div
          className="absolute top-[86%] right-[12%] w-[26rem] h-[26rem] rounded-full border border-[#FFF8F2]/15 bg-[#D94300]/35 backdrop-blur-3xl"
        />
      </div>

      {/* Layer 2: Medium-speed oversized subtle watermark typography */}
      <div
        data-parallax-speed="-34"
        className="absolute -inset-y-32 inset-x-0 flex flex-col justify-between select-none will-change-transform"
      >
        <div className="pt-[18vh] pl-[4vw] font-display font-extrabold text-[15vw] leading-none tracking-tighter text-[#D94300]/55">
          KREATIF
        </div>
        <div className="self-end pr-[3vw] font-display font-extrabold text-[14vw] leading-none tracking-tighter text-[#D94300]/50">
          KOMPUTAMA
        </div>
        <div className="pb-[8vh] pl-[8vw] font-display font-extrabold text-[13vw] leading-none tracking-tighter text-[#D94300]/45">
          PORTOFOLIO
        </div>
      </div>

      {/* Layer 3: Faster floating grid accents & geometric glass rings */}
      <div
        data-parallax-speed="-52"
        className="absolute -inset-y-36 inset-x-0 will-change-transform"
      >
        {/* Subtle vertical architectural guide lines */}
        <div className="absolute inset-y-0 left-[8%] w-px bg-[#111111]/[0.07]" />
        <div className="absolute inset-y-0 left-1/2 w-px bg-[#111111]/[0.05]" />
        <div className="absolute inset-y-0 right-[8%] w-px bg-[#111111]/[0.07]" />

        {/* Floating frosted geometric orb + crosshair accents */}
        <div className="hidden md:block absolute top-[22%] right-[14%] w-28 h-28 rounded-2xl border border-[#FFF8F2]/25 bg-[#FFF8F2]/[0.06] rotate-12" />
        <div className="hidden md:block absolute top-[60%] left-[11%] w-20 h-20 rounded-full border border-[#111111]/15" />

        <svg
          className="absolute top-[36%] left-[6%] w-8 h-8 text-[#111111]/20"
          viewBox="0 0 32 32"
          fill="none"
        >
          <path d="M16 2V30M2 16H30" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <svg
          className="absolute top-[74%] right-[9%] w-10 h-10 text-[#FFF8F2]/25"
          viewBox="0 0 32 32"
          fill="none"
        >
          <path d="M16 2V30M2 16H30" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="16" cy="16" r="6" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      </div>

      {/* Tactile film grain / noise texture overlay */}
      <div className="absolute inset-0 noise-overlay opacity-[0.06] mix-blend-multiply" />
    </div>
  );
}
