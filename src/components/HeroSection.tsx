import React from 'react';
import { ArrowRight, ShieldCheck, Compass, Bike } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#172321] text-[#F5F6EF]"
      aria-labelledby="hero-heading"
    >
      {/* Background photograph with accessible gradient scrim */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-cycle-lane.jpg"
          alt="Tree-lined protected cycling and pedestrian boulevard in sunlit urban setting"
          className="h-full w-full object-cover object-center opacity-55"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(18, 60, 50, 0.94) 0%, rgba(23, 35, 33, 0.85) 55%, rgba(23, 35, 33, 0.62) 100%)',
          }}
        />
      </div>

      {/* Subtle animated route-line graphic */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 220"
        className="pointer-events-none absolute bottom-0 left-0 w-full opacity-35"
        preserveAspectRatio="none"
      >
        <path
          d="M0,180 C240,120 420,210 680,145 C900,90 1050,155 1200,110"
          fill="none"
          stroke="#C5F36A"
          strokeWidth="2.5"
          strokeDasharray="10 14"
          className="animate-route-dash"
        />
        <path
          d="M0,196 C280,145 480,220 740,162 C950,115 1080,170 1200,130"
          fill="none"
          stroke="#DDE8DC"
          strokeWidth="1.25"
          strokeOpacity="0.45"
        />
      </svg>

      <div className="relative mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#C5F36A]/40 bg-[#123C32]/85 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#C5F36A] backdrop-blur-sm">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Engineering Ethics in Safe &amp; Inclusive Bicycle Infrastructure</span>
            </div>

            <h1
              id="hero-heading"
              className="mt-6 font-display text-4xl font-extrabold tracking-tight text-[#F5F6EF] sm:text-5xl lg:text-6xl xl:text-[4.15rem] leading-[1.06]"
            >
              The Future of Mobility Starts With{' '}
              <span className="text-[#C5F36A]">Safer Streets.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base sm:text-lg lg:text-xl leading-relaxed text-[#DDE8DC]">
              Engineering safer streets. Designing for everyone. Building a sustainable future.
              Discover how ethical civil engineering, universal accessibility, and physically
              protected cycle networks transform hostile roads into thriving civic spaces.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#infrastructure"
                className="inline-flex items-center gap-2 rounded-full bg-[#C5F36A] px-7 py-3.5 text-sm sm:text-base font-bold text-[#123C32] shadow-lg hover:bg-[#d5f88d] transition-all hover:-translate-y-0.5"
              >
                Explore the Experience
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#safety-checker"
                className="inline-flex items-center gap-2 rounded-full border border-[#DDE8DC]/50 bg-[#172321]/75 px-7 py-3.5 text-sm sm:text-base font-semibold text-[#F5F6EF] backdrop-blur-sm hover:border-[#C5F36A] hover:text-[#C5F36A] transition-colors"
              >
                <ShieldCheck className="h-4 w-4 text-[#C5F36A]" aria-hidden="true" />
                Check Street Safety
              </a>
            </div>
          </div>

          {/* Right feature card */}
          <div className="lg:col-span-4">
            <div className="rounded-3xl border border-white/15 bg-[#123C32]/90 p-6 backdrop-blur-md shadow-2xl">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-[#C5F36A]">
                  Core Engineering Principle
                </span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#C5F36A]/15 text-[#C5F36A] animate-gentle-ride">
                  <Bike className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-3 font-display text-lg font-bold text-[#F5F6EF] leading-snug">
                “Engineers shall hold paramount the safety, health, and welfare of the public.”
              </p>
              <p className="mt-2 text-sm text-[#DDE8DC] leading-relaxed">
                Safe cycling cannot rely on rider bravery or painted stripes. It demands physical
                protection, accessible pedestrian paths, and fair street space allocation.
              </p>
              <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/15 pt-4 text-center">
                <div>
                  <div className="font-display text-lg font-extrabold text-[#C5F36A]">8</div>
                  <div className="text-[11px] text-[#DDE8DC]">Safety Checks</div>
                </div>
                <div>
                  <div className="font-display text-lg font-extrabold text-[#C5F36A]">4</div>
                  <div className="text-[11px] text-[#DDE8DC]">Ethics Dilemmas</div>
                </div>
                <div>
                  <div className="font-display text-lg font-extrabold text-[#C5F36A]">5</div>
                  <div className="text-[11px] text-[#DDE8DC]">City Studies</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
