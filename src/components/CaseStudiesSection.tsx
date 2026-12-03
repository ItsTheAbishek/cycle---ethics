import React, { useMemo, useState } from 'react';
import { MapPin, CheckCircle2, AlertTriangle, Lightbulb, Shield } from 'lucide-react';
import { CASE_STUDIES } from '../data/caseStudiesData';
import { Reveal } from './Reveal';

type FilterMode = 'all' | 'india' | 'global';

export const CaseStudiesSection: React.FC = () => {
  const [filter, setFilter] = useState<FilterMode>('all');
  const [selectedId, setSelectedId] = useState<string>('pune');

  const filteredCities = useMemo(() => {
    if (filter === 'india') return CASE_STUDIES.filter((c) => c.isIndianFocus);
    if (filter === 'global') return CASE_STUDIES.filter((c) => !c.isIndianFocus);
    return CASE_STUDIES;
  }, [filter]);

  const activeCity =
    filteredCities.find((c) => c.id === selectedId) ?? filteredCities[0] ?? CASE_STUDIES[0];

  return (
    <section
      id="case-studies"
      className="bg-[#DDE8DC]/45 py-16 sm:py-24 border-y border-[#DDE8DC]"
      aria-labelledby="case-studies-heading"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-3xl">
              <span className="inline-block rounded-full bg-[#123C32] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C5F36A]">
                Global &amp; Indian Case Studies
              </span>
              <h2
                id="case-studies-heading"
                className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#172321]"
              >
                Real-World Cities: Successes &amp; Remaining Challenges
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#4E5955] leading-relaxed">
                Explore how cities across Europe, Latin America, and India approach bicycle
                infrastructure—with special attention to Indian urban realities, monsoon resilience,
                encroachment prevention, and inclusive street retrofits.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter city case studies">
              {[
                { id: 'all', label: 'All 5 Cities' },
                { id: 'india', label: 'Indian Focus (Pune & Chennai)' },
                { id: 'global', label: 'Global Benchmarks' },
              ].map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => {
                    const nextFilter = btn.id as FilterMode;
                    setFilter(nextFilter);
                    const nextList =
                      nextFilter === 'india'
                        ? CASE_STUDIES.filter((c) => c.isIndianFocus)
                        : nextFilter === 'global'
                        ? CASE_STUDIES.filter((c) => !c.isIndianFocus)
                        : CASE_STUDIES;
                    if (nextList.length > 0 && !nextList.some((c) => c.id === selectedId)) {
                      setSelectedId(nextList[0].id);
                    }
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                    filter === btn.id
                      ? 'bg-[#123C32] text-[#C5F36A]'
                      : 'bg-white text-[#172321] border border-[#DDE8DC] hover:bg-[#F5F6EF]'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Gallery Thumbnails */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {filteredCities.map((city) => {
            const isActive = city.id === activeCity.id;
            return (
              <button
                key={city.id}
                type="button"
                onClick={() => setSelectedId(city.id)}
                aria-pressed={isActive}
                className={`group overflow-hidden rounded-2xl border text-left transition-all ${
                  isActive
                    ? 'border-[#123C32] bg-[#123C32] text-[#F5F6EF] shadow-lg ring-2 ring-[#C5F36A]'
                    : 'border-[#DDE8DC] bg-white text-[#172321] hover:-translate-y-0.5 hover:shadow-md'
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={city.image}
                    alt={city.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    className={`absolute left-2.5 top-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                      city.isIndianFocus
                        ? 'bg-[#C5F36A] text-[#123C32]'
                        : 'bg-[#172321]/85 text-[#F5F6EF]'
                    }`}
                  >
                    {city.regionTag}
                  </span>
                </div>
                <div className="p-3.5">
                  <div className="flex items-center gap-1.5">
                    <MapPin
                      className={`h-3.5 w-3.5 ${isActive ? 'text-[#C5F36A]' : 'text-[#123C32]'}`}
                      aria-hidden="true"
                    />
                    <span className="font-display text-base font-bold">{city.city}</span>
                  </div>
                  <span
                    className={`text-xs ${isActive ? 'text-[#DDE8DC]' : 'text-[#4E5955]'}`}
                  >
                    {city.country}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Case Study Deep-Dive */}
        <Reveal className="mt-8">
          <article className="overflow-hidden rounded-3xl border border-[#123C32]/20 bg-white shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 relative bg-[#172321]">
                <img
                  src={activeCity.image}
                  alt={activeCity.imageAlt}
                  className="h-64 lg:h-full w-full object-cover"
                />
                <div className="bg-[#172321]/90 px-4 py-2.5 text-[11px] text-[#DDE8DC] lg:absolute lg:bottom-0 lg:left-0 lg:right-0">
                  {activeCity.imageCredit}
                </div>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#123C32] px-3 py-1 text-xs font-bold text-[#C5F36A]">
                      {activeCity.regionTag}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#4E5955]">
                      {activeCity.country}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#172321]">
                    {activeCity.city}: Infrastructure Overview
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#4E5955] leading-relaxed">
                    {activeCity.overview}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="rounded-2xl border border-[#DDE8DC] bg-[#F5F6EF]/70 p-4">
                    <h4 className="flex items-center gap-1.5 font-display text-xs font-extrabold uppercase tracking-wider text-[#123C32]">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      Important Design Decisions
                    </h4>
                    <ul className="mt-2.5 space-y-2 text-xs sm:text-sm text-[#172321] list-disc pl-4">
                      {activeCity.designDecisions.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-[#DDE8DC] bg-[#F5F6EF]/70 p-4">
                    <h4 className="flex items-center gap-1.5 font-display text-xs font-extrabold uppercase tracking-wider text-[#123C32]">
                      <Shield className="h-4 w-4" aria-hidden="true" />
                      Safety &amp; Inclusivity Considerations
                    </h4>
                    <ul className="mt-2.5 space-y-2 text-xs sm:text-sm text-[#172321] list-disc pl-4">
                      {activeCity.safetyAndInclusivity.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-[#E6C7C4] bg-[#FDF7F7] p-4">
                    <h4 className="flex items-center gap-1.5 font-display text-xs font-extrabold uppercase tracking-wider text-[#8A2B26]">
                      <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                      Engineering Challenges
                    </h4>
                    <ul className="mt-2.5 space-y-2 text-xs sm:text-sm text-[#172321] list-disc pl-4">
                      {activeCity.engineeringChallenges.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-[#123C32] p-4 text-[#F5F6EF]">
                    <h4 className="flex items-center gap-1.5 font-display text-xs font-extrabold uppercase tracking-wider text-[#C5F36A]">
                      <Lightbulb className="h-4 w-4" aria-hidden="true" />
                      Lessons for Other Cities
                    </h4>
                    <ul className="mt-2.5 space-y-2 text-xs sm:text-sm text-[#DDE8DC] list-disc pl-4">
                      {activeCity.lessonsForOtherCities.map((l) => (
                        <li key={l}>{l}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
};
