import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  AlertCircle,
  Shield,
  Compass,
} from 'lucide-react';
import { INFRASTRUCTURE_TYPES, PAINTED_VS_PROTECTED } from '../data/infrastructureData';
import { InfrastructureDiagram } from './InfrastructureDiagrams';
import { Reveal } from './Reveal';

const LEVEL_STYLES: Record<string, string> = {
  High: 'bg-[#123C32] text-[#C5F36A]',
  Moderate: 'bg-[#DDE8DC] text-[#123C32]',
  Low: 'bg-[#FDECEA] text-[#8A2B26]',
  Supportive: 'bg-[#172321] text-[#F5F6EF]',
};

export const InfrastructureExplorer: React.FC = () => {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'protected-cycle-lanes': true,
    'painted-bicycle-lanes': true,
  });

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="infrastructure"
      className="bg-[#DDE8DC]/45 py-16 sm:py-24 border-y border-[#DDE8DC]"
      aria-labelledby="infrastructure-heading"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-3xl">
              <span className="inline-block rounded-full bg-[#123C32] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C5F36A]">
                Infrastructure Explorer
              </span>
              <h2
                id="infrastructure-heading"
                className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#172321]"
              >
                Understanding Bicycle Infrastructure Design
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#4E5955] leading-relaxed">
                Not all bicycle facilities provide equal safety. Expand each infrastructure type to
                compare its advantages, limitations, safety risks, and ethical engineering guidance.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  const allOpen: Record<string, boolean> = {};
                  INFRASTRUCTURE_TYPES.forEach((item) => {
                    allOpen[item.id] = true;
                  });
                  setExpandedIds(allOpen);
                }}
                className="rounded-full border border-[#123C32]/30 bg-white px-4 py-2 text-xs font-bold text-[#123C32] hover:bg-[#123C32] hover:text-[#C5F36A] transition-colors"
              >
                Expand All
              </button>
              <button
                type="button"
                onClick={() => setExpandedIds({})}
                className="rounded-full border border-[#123C32]/20 bg-white/80 px-4 py-2 text-xs font-bold text-[#4E5955] hover:bg-white transition-colors"
              >
                Collapse All
              </button>
            </div>
          </div>
        </Reveal>

        {/* 6 Infrastructure Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INFRASTRUCTURE_TYPES.map((item, idx) => {
            const isOpen = !!expandedIds[item.id];
            return (
              <Reveal key={item.id} delayMs={idx * 50}>
                <article className="flex h-full flex-col rounded-3xl border border-[#DDE8DC] bg-white p-5 sm:p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[#123C32]/40">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#4E5955]">
                      {item.category}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                        LEVEL_STYLES[item.protectionLevel]
                      }`}
                    >
                      Protection: {item.protectionLevel}
                    </span>
                  </div>

                  <InfrastructureDiagram type={item.diagramKey} />

                  <h3 className="mt-5 font-display text-xl font-bold text-[#172321]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#4E5955] leading-relaxed">
                    {item.shortDescription}
                  </p>

                  <div className="mt-4 pt-4 border-t border-[#DDE8DC]">
                    <button
                      type="button"
                      onClick={() => toggleExpand(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`infra-details-${item.id}`}
                      className="flex w-full items-center justify-between rounded-xl bg-[#F5F6EF] px-4 py-2.5 text-xs font-bold text-[#123C32] hover:bg-[#DDE8DC] transition-colors"
                    >
                      <span>
                        {isOpen
                          ? 'Hide Engineering Breakdown'
                          : 'Inspect Advantages, Risks & Guidance'}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>

                    {isOpen && (
                      <div id={`infra-details-${item.id}`} className="mt-4 space-y-4 text-xs sm:text-sm">
                        <div>
                          <h4 className="flex items-center gap-1.5 font-display font-bold text-[#123C32]">
                            <CheckCircle2 className="h-4 w-4 text-[#123C32]" aria-hidden="true" />
                            Advantages
                          </h4>
                          <ul className="mt-1.5 space-y-1 text-[#4E5955] list-disc pl-5">
                            {item.advantages.map((adv) => (
                              <li key={adv}>{adv}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="flex items-center gap-1.5 font-display font-bold text-[#8A2B26]">
                            <AlertCircle className="h-4 w-4 text-[#8A2B26]" aria-hidden="true" />
                            Limitations
                          </h4>
                          <ul className="mt-1.5 space-y-1 text-[#4E5955] list-disc pl-5">
                            {item.limitations.map((lim) => (
                              <li key={lim}>{lim}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="flex items-center gap-1.5 font-display font-bold text-[#172321]">
                            <Shield className="h-4 w-4 text-[#123C32]" aria-hidden="true" />
                            Safety Considerations
                          </h4>
                          <ul className="mt-1.5 space-y-1 text-[#4E5955] list-disc pl-5">
                            {item.safetyConsiderations.map((safe) => (
                              <li key={safe}>{safe}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="rounded-xl bg-[#123C32] p-3.5 text-[#F5F6EF]">
                          <h4 className="flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-[#C5F36A]">
                            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                            Engineering Recommendation
                          </h4>
                          <p className="mt-1 text-xs text-[#DDE8DC] leading-relaxed">
                            {item.engineeringRecommendation}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Visual Comparison: Painted vs Physically Protected Lanes */}
        <Reveal className="mt-16">
          <div className="rounded-3xl border border-[#123C32]/20 bg-white p-6 sm:p-10 shadow-md">
            <div className="max-w-3xl">
              <span className="inline-block rounded-full bg-[#C5F36A] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#123C32]">
                Side-by-Side Comparison
              </span>
              <h3 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-[#172321]">
                Painted Bicycle Lanes vs. Physically Protected Cycle Lanes
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[#4E5955]">
                Paint communicates intention; concrete curbs, bioswales, and raised geometry guarantee
                protection. Compare how both perform under real street conditions.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-[#E6C7C4] bg-[#FDF7F7] p-5">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-display text-lg font-bold text-[#8A2B26]">
                    Painted Surface Lane
                  </h4>
                  <span className="rounded-full bg-[#FDECEA] px-3 py-0.5 text-xs font-bold text-[#8A2B26]">
                    High Exposure
                  </span>
                </div>
                <InfrastructureDiagram type="painted-lane" />
              </div>

              <div className="rounded-2xl border border-[#123C32]/25 bg-[#F5F6EF] p-5">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-display text-lg font-bold text-[#123C32]">
                    Physically Protected Cycle Track
                  </h4>
                  <span className="rounded-full bg-[#123C32] px-3 py-0.5 text-xs font-bold text-[#C5F36A]">
                    Safe System Standard
                  </span>
                </div>
                <InfrastructureDiagram type="protected-lane" />
              </div>
            </div>

            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b-2 border-[#123C32]/20 text-xs uppercase tracking-wider text-[#4E5955]">
                    <th className="py-3 pr-4 font-bold">Design Criterion</th>
                    <th className="py-3 px-4 font-bold text-[#8A2B26]">Painted Bicycle Lane</th>
                    <th className="py-3 pl-4 font-bold text-[#123C32]">
                      Physically Protected Lane
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DDE8DC]">
                  {PAINTED_VS_PROTECTED.map((row) => (
                    <tr key={row.criterion} className="hover:bg-[#F5F6EF]/70">
                      <td className="py-3.5 pr-4 font-semibold text-[#172321]">{row.criterion}</td>
                      <td className="py-3.5 px-4 text-[#4E5955]">{row.paintedLane}</td>
                      <td className="py-3.5 pl-4 font-medium text-[#123C32]">{row.protectedLane}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
