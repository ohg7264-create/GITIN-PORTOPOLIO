import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { splitHeadingWords } from '../utils/portfolioHelpers';

gsap.registerPlugin(ScrollTrigger);

interface SplitHeadingProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  immediate?: boolean;
  delay?: number;
  highlightWords?: string[];
  highlightClassName?: string;
}

export function SplitHeading({
  text,
  as: Tag = 'h2',
  className = '',
  immediate = false,
  delay = 0,
  highlightWords = [],
  highlightClassName = 'text-[#FFF8F2]',
}: SplitHeadingProps) {
  const containerRef = useRef<HTMLHeadingElement | null>(null);
  const words = splitHeadingWords(text);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      const wordNodes = el.querySelectorAll<HTMLElement>('[data-split-word]');
      if (!wordNodes.length) return;

      if (prefersReducedMotion) {
        gsap.set(wordNodes, { y: '0%', opacity: 1 });
        return;
      }

      if (immediate) {
        gsap.fromTo(
          wordNodes,
          { y: '110%', opacity: 0 },
          {
            y: '0%',
            opacity: 1,
            duration: 0.85,
            delay,
            stagger: 0.07,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      } else {
        gsap.fromTo(
          wordNodes,
          { y: '110%', opacity: 0 },
          {
            y: '0%',
            opacity: 1,
            duration: 0.85,
            stagger: 0.07,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [text, immediate, delay]);

  const highlightSet = new Set(highlightWords.map((w) => w.toLowerCase()));

  return (
    <Tag
      ref={containerRef}
      className={className}
      style={{ textWrap: 'balance' }}
      aria-label={text}
    >
      {words.map((word, index) => {
        const cleanWord = word.replace(/[.,!?—–-]/g, '').toLowerCase();
        const isHighlighted = highlightSet.has(cleanWord);
        return (
          <span
            key={`${word}-${index}`}
            aria-hidden="true"
            className="inline-block overflow-hidden align-top mr-[0.26em] last:mr-0 pb-[0.08em] -mb-[0.08em]"
          >
            <span
              data-split-word
              className={`inline-block will-change-transform ${
                isHighlighted ? highlightClassName : ''
              }`}
            >
              {word}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}
