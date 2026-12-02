import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolioData';
import { SplitHeading } from './SplitHeading';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 3200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(PROFILE.email);
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
  };

  return (
    <footer
      id="kontak"
      className="relative z-10 pt-16 pb-12 sm:pt-20 sm:pb-16 px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="rounded-[2rem] bg-[#FFF8F2] text-[#111111] p-8 sm:p-12 lg:p-16 shadow-[0_26px_70px_-20px_rgba(17,17,17,0.32)] border border-[#111111]/10">
          <p className="text-xs font-mono tracking-wider text-[#D94300] mb-4">
            03 · KONTAK & KOLABORASI
          </p>

          <SplitHeading
            as="h2"
            text="Punya Ide Menarik? Mari Wujudkan Bersama."
            highlightWords={['Wujudkan', 'Bersama']}
            highlightClassName="text-[#FF5500]"
            className="font-display font-extrabold text-[clamp(2rem,4.4vw,3.75rem)] leading-[1.06] tracking-tight text-[#111111] max-w-3xl"
          />

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#111111]/75">
            Terbuka untuk proyek pengembangan web, kolaborasi desain produk, maupun diskusi kreatif seputar teknologi digital.
          </p>

          {/* Primary Email Copy & Direct Mail Action */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={`Salin alamat email ${PROFILE.email}`}
              className={`group inline-flex items-center gap-3 rounded-full px-7 py-4 text-sm sm:text-base font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 shadow-[0_14px_30px_-12px_rgba(17,17,17,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500] ${
                copied
                  ? 'bg-[#111111] text-[#FFF8F2]'
                  : 'bg-[#111111] text-[#FFF8F2] hover:bg-[#FF5500] hover:text-[#111111]'
              }`}
            >
              {copied ? (
                <Check className="w-4 h-4 text-[#FF5500]" aria-hidden="true" />
              ) : (
                <Copy className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{copied ? 'Email Tersalin!' : 'Salin Email'}</span>
              <span className="font-mono text-xs sm:text-sm opacity-75">
                {PROFILE.email}
              </span>
            </button>

            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#111111]/25 px-6 py-4 text-sm font-semibold text-[#111111] hover:bg-[#111111] hover:text-[#FFF8F2] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Kirim Email Langsung</span>
            </a>
          </div>

          {/* Social Links Grid */}
          <div className="mt-12 pt-8 border-t border-[#111111]/12 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-[#111111]/10 bg-[#111111]/[0.03] hover:bg-[#111111] hover:text-[#FFF8F2] p-4 transition-colors duration-200 flex items-center justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500]"
              >
                <div className="min-w-0">
                  <p className="font-display font-bold text-sm truncate">
                    {social.name}
                  </p>
                  <p className="text-xs opacity-65 truncate mt-0.5">
                    {social.handle}
                  </p>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>

          {/* Footer Bottom Metadata */}
          <div className="mt-10 pt-6 border-t border-[#111111]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#111111]/65">
            <p>
              © 2026 {PROFILE.fullName} · {PROFILE.university}
            </p>
            <p>{PROFILE.location}</p>
          </div>
        </div>
      </div>

      {/* Copied Toast Notification */}
      <AnimatePresence>
        {copied && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#111111] text-[#FFF8F2] px-5 py-3 text-sm font-semibold shadow-[0_18px_40px_-10px_rgba(17,17,17,0.65)] border border-[#FFF8F2]/15"
          >
            <Check className="w-4 h-4 text-[#FF5500]" aria-hidden="true" />
            <span>Email {PROFILE.email} berhasil disalin ke papan klip.</span>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
