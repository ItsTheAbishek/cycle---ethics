import React, { useState } from 'react';
import {
  Shield,
  Scale,
  Accessibility,
  Eye,
  Award,
  Leaf,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  RotateCcw,
} from 'lucide-react';
import { ETHICAL_PILLARS, DILEMMA_SCENARIOS, EthicalPillar } from '../data/ethicsData';
import { Reveal } from './Reveal';

const ICON_MAP: Record<EthicalPillar['iconName'], React.ComponentType<{ className?: string }>> = {
  shield: Shield,
  scale: Scale,
  accessibility: Accessibility,
  eye: Eye,
  award: Award,
  leaf: Leaf,
};

export const EngineeringEthicsSection: React.FC = () => {
  const [activeScenarioIdx, setActiveScenarioIdx] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});

  const scenario = DILEMMA_SCENARIOS[activeScenarioIdx];
  const selectedOptionId = selectedOptions[scenario.id];
  const selectedOption = scenario.options.find((o) => o.id === selectedOptionId);
  const answeredCount = Object.keys(selectedOptions).length;

  const handleSelect = (optionId: string) => {
    setSelectedOptions((prev) => ({ ...prev, [scenario.id]: optionId }));
  };

  const resetDilemmas = () => {
    setSelectedOptions({});
    setActiveScenarioIdx(0);
  };

  return (
    <section
      id="ethics"
      className="bg-[#172321] py-16 sm:py-24 text-[#F5F6EF]"
      aria-labelledby="ethics-heading"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <span className="inline-block rounded-full border border-[#C5F36A]/40 bg-[#123C32] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C5F36A]">
              Engineering Ethics Core
            </span>
            <h2
              id="ethics-heading"
              className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F5F6EF]"
            >
              Ethical Responsibilities of Street &amp; Mobility Engineers
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#DDE8DC] leading-relaxed">
              Every road dimension, curb height, and budget prioritisation carries moral weight.
              Professional engineering ethics transforms technical drawings into commitments to
              human dignity and safety.
            </p>
          </div>
        </Reveal>

        {/* 6 Ethical Pillars */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ETHICAL_PILLARS.map((pillar, idx) => {
            const Icon = ICON_MAP[pillar.iconName];
            return (
              <Reveal key={pillar.id} delayMs={idx * 60}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#123C32]/65 p-6 transition-all duration-300 hover:border-[#C5F36A]/50 hover:bg-[#123C32]">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C5F36A] text-[#123C32]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <span className="block text-[11px] font-bold uppercase tracking-wider text-[#C5F36A]">
                          {pillar.principle}
                        </span>
                        <h3 className="font-display text-lg font-bold text-[#F5F6EF]">
                          {pillar.title}
                        </h3>
                      </div>
                    </div>
                    <p className="mt-4 text-sm text-[#DDE8DC] leading-relaxed">{pillar.summary}</p>
                  </div>
                  <div className="mt-5 rounded-xl border border-white/10 bg-[#172321]/75 p-3.5">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[#C5F36A]">
                      In Practice
                    </span>
                    <p className="mt-1 text-xs text-[#F5F6EF]/90 leading-relaxed">
                      {pillar.engineeringPractice}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Interactive Section: The Engineer's Dilemma */}
        <Reveal className="mt-16">
          <div className="rounded-3xl border border-[#C5F36A]/30 bg-[#123C32] p-6 sm:p-10 shadow-2xl">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-white/15 pb-6">
              <div>
                <span className="inline-block rounded-full bg-[#C5F36A] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#123C32]">
                  Interactive Decision Lab
                </span>
                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-[#F5F6EF]">
                  The Engineer&apos;s Dilemma
                </h3>
                <p className="mt-1 text-sm text-[#DDE8DC]">
                  Explore realistic urban engineering trade-offs. Choose a course of action to
                  inspect real-world consequences, ethical principles, and recommended design paths.
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="rounded-xl bg-[#172321] px-4 py-2 text-xs font-bold text-[#C5F36A]">
                  {answeredCount} / {DILEMMA_SCENARIOS.length} Explored
                </span>
                {answeredCount > 0 && (
                  <button
                    type="button"
                    onClick={resetDilemmas}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-[#F5F6EF] hover:bg-white/20 transition-colors"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Reset
                  </button>
                )}
              </div>
            </div>

            {/* Scenario selector tabs */}
            <div
              className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
              role="tablist"
              aria-label="Engineering Dilemma Scenarios"
            >
              {DILEMMA_SCENARIOS.map((item, idx) => {
                const active = idx === activeScenarioIdx;
                const explored = !!selectedOptions[item.id];
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveScenarioIdx(idx)}
                    className={`flex flex-col items-start rounded-2xl border p-4 text-left transition-all ${
                      active
                        ? 'border-[#C5F36A] bg-[#172321] shadow-md'
                        : 'border-white/15 bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span className="font-display text-xs font-extrabold text-[#C5F36A]">
                        SCENARIO {item.number}
                      </span>
                      {explored && (
                        <CheckCircle2
                          className="h-4 w-4 text-[#C5F36A]"
                          aria-label="Explored"
                        />
                      )}
                    </div>
                    <span className="mt-1.5 font-display text-sm font-bold text-[#F5F6EF]">
                      {item.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Scenario Body */}
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-6 space-y-5">
                <div className="rounded-2xl border border-white/15 bg-[#172321]/80 p-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#C5F36A]">
                    Field Context
                  </span>
                  <p className="mt-2 text-sm text-[#DDE8DC] leading-relaxed">{scenario.context}</p>
                  <h4 className="mt-4 font-display text-lg font-bold text-[#F5F6EF]">
                    {scenario.prompt}
                  </h4>
                </div>

                <fieldset className="space-y-3">
                  <legend className="text-xs font-bold uppercase tracking-wider text-[#DDE8DC] mb-2">
                    Select an engineering decision:
                  </legend>
                  {scenario.options.map((opt) => {
                    const isSelected = selectedOptionId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelect(opt.id)}
                        aria-pressed={isSelected}
                        className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition-all ${
                          isSelected
                            ? 'border-[#C5F36A] bg-[#C5F36A] text-[#123C32]'
                            : 'border-white/15 bg-white/5 text-[#F5F6EF] hover:border-[#C5F36A]/60 hover:bg-white/10'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                            isSelected
                              ? 'border-[#123C32] bg-[#123C32] text-[#C5F36A]'
                              : 'border-white/40 text-transparent'
                          }`}
                        >
                          ✓
                        </span>
                        <span className="text-sm font-semibold leading-snug">{opt.label}</span>
                      </button>
                    );
                  })}
                </fieldset>
              </div>

              {/* Feedback panel */}
              <div className="lg:col-span-6">
                {selectedOption ? (
                  <div
                    className="h-full rounded-2xl border border-[#C5F36A]/40 bg-[#F5F6EF] p-6 text-[#172321] shadow-lg"
                    aria-live="polite"
                  >
                    <div className="flex items-center gap-2.5">
                      {selectedOption.stance === 'ethical-recommended' && (
                        <>
                          <CheckCircle2 className="h-6 w-6 text-[#123C32]" aria-hidden="true" />
                          <span className="rounded-full bg-[#123C32] px-3 py-1 text-xs font-bold text-[#C5F36A]">
                            Aligns with Ethical Safe System Duty
                          </span>
                        </>
                      )}
                      {selectedOption.stance === 'compromised' && (
                        <>
                          <AlertTriangle className="h-6 w-6 text-[#9A5B00]" aria-hidden="true" />
                          <span className="rounded-full bg-[#FFF3CD] px-3 py-1 text-xs font-bold text-[#7A4700]">
                            Ethical Trade-off / Hidden Risk
                          </span>
                        </>
                      )}
                      {selectedOption.stance === 'harmful' && (
                        <>
                          <XCircle className="h-6 w-6 text-[#8A2B26]" aria-hidden="true" />
                          <span className="rounded-full bg-[#FDECEA] px-3 py-1 text-xs font-bold text-[#8A2B26]">
                            Violates Public Safety Priority
                          </span>
                        </>
                      )}
                    </div>

                    <div className="mt-5 space-y-4 text-sm">
                      <div>
                        <h5 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#123C32]">
                          Consequences of This Decision
                        </h5>
                        <p className="mt-1 text-[#172321] leading-relaxed">
                          {selectedOption.consequence}
                        </p>
                      </div>

                      <div>
                        <h5 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#123C32]">
                          Ethical Principles Involved
                        </h5>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {selectedOption.principlesInvolved.map((p) => (
                            <span
                              key={p}
                              className="rounded-full bg-[#DDE8DC] px-3 py-1 text-xs font-bold text-[#123C32]"
                            >
                              {p}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-xl border border-[#123C32]/20 bg-white p-4">
                        <h5 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#123C32]">
                          Recommended Engineering Approach
                        </h5>
                        <p className="mt-1 text-xs sm:text-sm text-[#4E5955] leading-relaxed">
                          {selectedOption.recommendedApproach}
                        </p>
                      </div>

                      <div className="rounded-xl bg-[#123C32] p-4 text-[#F5F6EF]">
                        <h5 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#C5F36A]">
                          Why Public Welfare Must Remain Paramount
                        </h5>
                        <p className="mt-1 text-xs sm:text-sm text-[#DDE8DC] leading-relaxed">
                          {selectedOption.publicWelfareNote}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex h-full min-h-[320px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/25 bg-[#172321]/50 p-8 text-center">
                    <Scale className="h-10 w-10 text-[#C5F36A]" aria-hidden="true" />
                    <h5 className="mt-4 font-display text-lg font-bold text-[#F5F6EF]">
                      Choose a Decision to Inspect Ethical Outcomes
                    </h5>
                    <p className="mt-2 max-w-sm text-sm text-[#DDE8DC]">
                      Select any option on the left to evaluate safety consequences, engineering
                      canons, and how public welfare shapes street design.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
