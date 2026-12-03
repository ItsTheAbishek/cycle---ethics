import React, { useEffect, useState } from 'react';
import { Bike, ArrowUp } from 'lucide-react';
import { NAV_ITEMS } from './Navbar';

export const Footer: React.FC = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="bg-[#172321] text-[#DDE8DC] border-t border-white/10">
        <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C5F36A] text-[#123C32]">
                  <Bike className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-display text-lg font-extrabold text-[#F5F6EF]">
                  CYCLE ETHICS
                </span>
              </div>
              <p className="text-sm font-semibold text-[#C5F36A]">
                Engineering safer streets. Designing for everyone. Building a sustainable future.
              </p>
              <p className="text-xs leading-relaxed text-[#DDE8DC]/85 max-w-md">
                An educational interactive platform examining Engineering Ethics in Safe and
                Inclusive Bicycle Infrastructure for Sustainable Mobility. Built with WCAG 2.2 AA
                contrast, keyboard navigation, and reduced-motion support.
              </p>
            </div>

            <div className="md:col-span-4">
              <h2 className="font-display text-xs font-bold uppercase tracking-wider text-[#C5F36A]">
                Platform Sections
              </h2>
              <ul className="mt-3 grid grid-cols-2 gap-2 text-xs">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className="text-[#DDE8DC] hover:text-[#C5F36A] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3 space-y-2 text-xs">
              <h2 className="font-display text-xs font-bold uppercase tracking-wider text-[#C5F36A]">
                Transparency &amp; Attribution
              </h2>
              <p className="text-[#DDE8DC]/85 leading-relaxed">
                Safety Checker &amp; Calculator outputs are educational estimates. Community forms
                operate strictly in local browser storage without transmitting data externally.
              </p>
              <p className="text-[#DDE8DC]/75 leading-relaxed">
                Documentary street photographs sourced under open Creative Commons licenses via
                Wikimedia Commons.
              </p>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#DDE8DC]/75">
            <span>
              CYCLE ETHICS — Engineering Ethics in Safe and Inclusive Bicycle Infrastructure for
              Sustainable Mobility
            </span>
            <span>Interactive Educational Platform</span>
          </div>
        </div>
      </footer>

      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-1.5 rounded-full border border-[#C5F36A]/40 bg-[#123C32] px-4 py-2.5 text-xs font-bold text-[#C5F36A] shadow-xl hover:bg-[#194f42] transition-all"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">Top</span>
        </button>
      )}
    </>
  );
};
