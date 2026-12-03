import React, { useState } from 'react';
import { Accessibility, CheckCircle2, ShieldCheck } from 'lucide-react';
import { INCLUSIVE_GROUPS } from '../data/inclusivityData';
import { Reveal } from './Reveal';

export const InclusivitySection: React.FC = () => {
  const [selectedId, setSelectedId] = useState(INCLUSIVE_GROUPS[0].id);
  const activeGroup = INCLUSIVE_GROUPS.find((g) => g.id === selectedId) ?? INCLUSIVE_GROUPS[0];

  return (
    <section
      id="inclusivity"
      className="bg-[#F5F6EF] py-16 sm:py-24"
      aria-labelledby="inclusivity-heading"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-[#DDE8DC] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#123C32]">
                Inclusive Mobility
              </span>
              <h2
                id="inclusivity-heading"
                className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#172321] leading-tight"
              >
                “A street is only truly successful when everyone can use it.”
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#4E5955] leading-relaxed">
                Designing strictly for fast, able-bodied adult commuters leaves most citizens out.
                Ethical street engineering plans simultaneously for women, children, older adults,
                disabled residents, and low-income workers—and{' '}
                <strong className="text-[#123C32]">
                  never sacrifices pedestrian sidewalk accessibility to squeeze in a bike lane.
                </strong>
              </p>

              {/* Pedestrian Accessibility Safeguard */}
              <div className="mt-6 rounded-2xl border-l-4 border-[#123C32] bg-[#DDE8DC]/60 p-5">
                <div className="flex items-start gap-3">
                  <Accessibility
                    className="h-6 w-6 shrink-0 text-[#123C32] mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#123C32]">
                      Non-Negotiable Rule: Cycling Must Never Reduce Pedestrian Accessibility
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#172321]/85 leading-relaxed">
                      Every cycle track must reclaim space from motor lanes or kerbside car storage—never
                      by narrowing footpaths, obstructing tactile guidance tiles, or blocking curb
                      ramps for wheelchair users.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="overflow-hidden rounded-3xl border border-[#DDE8DC] bg-white shadow-lg">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src="/images/inclusive-cycling.jpg"
                    alt="Diverse urban riders including a cargo cyclist and teenager cycling along a shaded city lane"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-4 px-5 py-3.5 text-xs text-[#4E5955] bg-white">
                  <span>
                    Inclusive lanes support cargo haulers, youth, everyday commuters, and families
                    safely.
                  </span>
                  <span className="shrink-0 font-medium">Wikimedia Commons · CC BY 4.0</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </Reveal>

        {/* Interactive User Group Explorer */}
        <Reveal className="mt-14">
          <div className="rounded-3xl border border-[#DDE8DC] bg-white p-5 sm:p-8 shadow-sm">
            <div
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5"
              role="tablist"
              aria-label="Street User Groups"
            >
              {INCLUSIVE_GROUPS.map((grp) => {
                const active = grp.id === activeGroup.id;
                return (
                  <button
                    key={grp.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedId(grp.id)}
                    className={`rounded-2xl px-3.5 py-3 text-left transition-all ${
                      active
                        ? 'bg-[#123C32] text-[#F5F6EF] shadow-md'
                        : 'bg-[#F5F6EF] text-[#172321] hover:bg-[#DDE8DC]'
                    }`}
                  >
                    <span
                      className={`block text-[10px] font-bold uppercase tracking-wider ${
                        active ? 'text-[#C5F36A]' : 'text-[#4E5955]'
                      }`}
                    >
                      {grp.tag}
                    </span>
                    <span className="mt-1 block font-display text-sm font-bold">{grp.group}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" role="tabpanel">
              <div className="lg:col-span-7">
                <span className="inline-block rounded-full bg-[#C5F36A] px-3 py-1 text-xs font-bold text-[#123C32]">
                  {activeGroup.group}
                </span>
                <h3 className="mt-3 font-display text-2xl font-extrabold text-[#172321]">
                  {activeGroup.headline}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#4E5955] leading-relaxed">
                  {activeGroup.whyItMatters}
                </p>

                <h4 className="mt-6 font-display text-xs font-bold uppercase tracking-wider text-[#123C32]">
                  Essential Infrastructure Requirements
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {activeGroup.coreNeeds.map((need) => (
                    <li key={need} className="flex items-start gap-2.5 text-sm text-[#172321]">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#123C32] mt-1"
                        aria-hidden="true"
                      />
                      <span>{need}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-[#123C32] p-6 text-[#F5F6EF]">
                <div className="flex items-center gap-2 text-[#C5F36A]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  <span className="font-display text-xs font-bold uppercase tracking-wider">
                    Ethical Engineering Response
                  </span>
                </div>
                <p className="mt-3 text-sm sm:text-base text-[#F5F6EF] leading-relaxed">
                  {activeGroup.designResponse}
                </p>

                <div className="mt-6 border-t border-white/15 pt-4 grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl bg-white/10 p-3">
                    <span className="block font-bold text-[#C5F36A]">Universal Metric</span>
                    <span className="mt-1 block text-[#DDE8DC]">
                      Min 2.0 m cycle width + min 2.0 m clear sidewalk
                    </span>
                  </div>
                  <div className="rounded-xl bg-white/10 p-3">
                    <span className="block font-bold text-[#C5F36A]">Equity Check</span>
                    <span className="mt-1 block text-[#DDE8DC]">
                      Tactile paving &amp; evening lighting included
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
