import React, { useEffect, useState } from 'react';
import { Bike, Menu, X, ArrowUpRight } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'Infrastructure', href: '#infrastructure', id: 'infrastructure' },
  { label: 'Engineering Ethics', href: '#ethics', id: 'ethics' },
  { label: 'Inclusivity', href: '#inclusivity', id: 'inclusivity' },
  { label: 'Safety Checker', href: '#safety-checker', id: 'safety-checker' },
  { label: 'Sustainability', href: '#sustainability', id: 'sustainability' },
  { label: 'Case Studies', href: '#case-studies', id: 'case-studies' },
  { label: 'Community', href: '#community', id: 'community' },
  { label: 'Resources', href: '#resources', id: 'resources' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPos = window.scrollY + 140;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#123C32]/95 backdrop-blur-md shadow-lg border-b border-white/10'
          : 'bg-[#123C32] border-b border-white/10'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-[1380px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8"
      >
        {/* Brand */}
        <a
          href="#home"
          className="flex items-center gap-2.5 shrink-0 rounded-lg px-1.5 py-1 text-[#F5F6EF] hover:opacity-90 transition-opacity"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C5F36A] text-[#123C32] shadow-sm">
            <Bike className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-base font-extrabold tracking-tight text-[#F5F6EF]">
              CYCLE ETHICS
            </span>
            <span className="text-[10px] font-medium uppercase tracking-widest text-[#DDE8DC]">
              Safe · Inclusive · Sustainable
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden xl:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-lg px-2.5 py-2 text-[13px] font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-white/15 text-[#C5F36A]'
                      : 'text-[#F5F6EF]/90 hover:bg-white/10 hover:text-[#F5F6EF]'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right CTA + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#infrastructure"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#C5F36A] px-4 py-2 text-xs sm:text-sm font-bold text-[#123C32] shadow-sm hover:bg-[#d5f88d] transition-colors whitespace-nowrap"
          >
            Explore the Project
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex xl:hidden items-center justify-center rounded-xl border border-white/20 bg-white/10 p-2.5 text-[#F5F6EF] hover:bg-white/20 transition-colors"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="xl:hidden border-t border-white/10 bg-[#172321] px-4 pb-6 pt-4 shadow-2xl"
        >
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={handleLinkClick}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#123C32] text-[#C5F36A] border border-[#C5F36A]/30'
                        : 'text-[#F5F6EF] hover:bg-white/10'
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 pt-4 border-t border-white/10 sm:hidden">
            <a
              href="#infrastructure"
              onClick={handleLinkClick}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C5F36A] px-5 py-3 text-sm font-bold text-[#123C32]"
            >
              Explore the Project
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
