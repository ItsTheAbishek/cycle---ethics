import React from 'react';
import {
  ShieldAlert,
  Users,
  Scale,
  Leaf,
  AlertTriangle,
  Unlink,
  CarFront,
  LightbulbOff,
  Accessibility,
  CheckCircle2,
} from 'lucide-react';
import { Reveal } from './Reveal';

const PILLAR_BLOCKS = [
  {
    number: '01',
    title: 'Road Safety',
    subtitle: 'Protecting cyclists and pedestrians',
    description:
      'Safe System engineering designs streets so human mistakes do not result in fatal collisions—replacing risky mixed traffic with physical separation and calm junction geometry.',
    icon: ShieldAlert,
  },
  {
    number: '02',
    title: 'Social Inclusion',
    subtitle: 'Designing streets for everyone',
    description:
      'When streets work for an 8-year-old student, an older adult, a woman commuting after dusk, and a wheelchair user, cycling becomes a universal public right rather than an extreme sport.',
    icon: Users,
  },
  {
    number: '03',
    title: 'Ethical Engineering',
    subtitle: 'Prioritising public welfare',
    description:
      'Engineers have a professional duty to resist unsafe shortcuts, expose hidden hazards, and allocate public road space equitably rather than privileging private vehicles alone.',
    icon: Scale,
  },
  {
    number: '04',
    title: 'Sustainability',
    subtitle: 'Encouraging low-carbon mobility',
    description:
      'Safe, connected bicycle networks unlock zero-tailpipe short trips, reduce urban heat and noise, and multiply the reach of metro and bus rapid transit systems.',
    icon: Leaf,
  },
];

const STREET_PROBLEMS = [
  {
    title: 'Unsafe High-Speed Roads',
    detail:
      'Multi-lane arterials engineered exclusively for motor throughput force cyclists to ride inches from fast buses, trucks, and opening car doors.',
    icon: AlertTriangle,
  },
  {
    title: 'Discontinuous Cycling Lanes',
    detail:
      'Isolated cycle tracks that abruptly terminate before bridges, flyovers, or intersections abandon riders at the exact point of highest collision risk.',
    icon: Unlink,
  },
  {
    title: 'Traffic Conflicts & Encroachment',
    detail:
      'Paint-only lanes routinely turn into overflow parking strips for cars and delivery vans, forcing cyclists to swerve blindly into moving traffic.',
    icon: CarFront,
  },
  {
    title: 'Poor Lighting & Security Gaps',
    detail:
      'Unlit corridors, dark subways, and overgrown hedges deter women, students, and shift workers from cycling early in the morning or after sunset.',
    icon: LightbulbOff,
  },
  {
    title: 'Lack of Accessible Infrastructure',
    detail:
      'Narrow lanes, blocked curb ramps, and cycle tracks carved out of sidewalks harm disabled pedestrians and exclude tricycles or cargo bikes.',
    icon: Accessibility,
  },
];

export const WhyMattersSection: React.FC = () => {
  return (
    <section className="bg-[#F5F6EF] py-16 sm:py-24" aria-labelledby="why-matters-heading">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Part 1: Why Bicycle Infrastructure Matters */}
        <Reveal>
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-[#DDE8DC] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#123C32]">
              Foundation
            </span>
            <h2
              id="why-matters-heading"
              className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#172321]"
            >
              Why Bicycle Infrastructure Matters
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#4E5955] leading-relaxed">
              Every street cross-section expresses an ethical choice about whose lives, time, and
              dignity matter. High-quality bicycle infrastructure sits at the intersection of four
              civic imperatives.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLAR_BLOCKS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delayMs={idx * 70}>
                <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#DDE8DC] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#123C32]/35 hover:shadow-md">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#123C32] text-[#C5F36A] transition-transform duration-300 group-hover:scale-105">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span className="font-display text-sm font-extrabold text-[#4E5955]">
                        {item.number}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-[#172321]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#123C32]">
                      {item.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#4E5955]">
                      {item.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Part 2: The Problem & Visual Comparison */}
        <Reveal className="mt-20">
          <div className="rounded-3xl bg-[#123C32] p-6 sm:p-10 lg:p-12 text-[#F5F6EF] shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6">
                <span className="inline-block rounded-full bg-[#C5F36A]/15 border border-[#C5F36A]/35 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C5F36A]">
                  Diagnosing the Design Failure
                </span>
                <h3 className="mt-3 font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight">
                  Why Painted Promises Fail Everyday Riders
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#DDE8DC] leading-relaxed">
                  When cities paint white lines without physical protection, street lighting, or
                  continuous intersections, the built environment shifts systemic hazard onto riders.
                </p>

                <ul className="mt-6 space-y-4">
                  {STREET_PROBLEMS.map((problem) => {
                    const Icon = problem.icon;
                    return (
                      <li
                        key={problem.title}
                        className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-3.5"
                      >
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#C5F36A] text-[#123C32]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <h4 className="font-display text-sm font-bold text-[#F5F6EF]">
                            {problem.title}
                          </h4>
                          <p className="mt-1 text-xs sm:text-sm text-[#DDE8DC] leading-relaxed">
                            {problem.detail}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Real-world photographic visual comparison */}
              <div className="lg:col-span-6 space-y-5">
                <figure className="overflow-hidden rounded-2xl border border-white/15 bg-[#172321]">
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <img
                      src="/images/problem-unsafe-road.jpg"
                      alt="Motor vehicles parked across a painted white bicycle lane, blocking safe passage for cyclists"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-[#172321]/90 px-3 py-1 text-xs font-bold text-[#F5F6EF] border border-white/20">
                      Unprotected Painted Lane — Blocked by Parked Vehicles
                    </span>
                  </div>
                  <figcaption className="p-4 text-xs text-[#DDE8DC]">
                    Without physical curbs or bollards, painted bike lanes routinely become vehicle
                    parking bays, pushing riders into live traffic. (Photo: Wikimedia Commons, Bart
                    Everson, CC BY 2.0)
                  </figcaption>
                </figure>

                <div className="rounded-2xl border border-[#C5F36A]/35 bg-[#172321] p-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="h-5 w-5 shrink-0 text-[#C5F36A] mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="font-display text-sm font-bold text-[#C5F36A]">
                        The Ethical Engineering Shift: Physical Protection
                      </h4>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#DDE8DC] leading-relaxed">
                        Replacing fragile paint with raised curbs, tree-lined bioswales, and
                        continuous level sidewalks prevents encroachment automatically—creating safe
                        routes that require zero police presence to remain clear.
                      </p>
                      <a
                        href="#road-simulator"
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#C5F36A] underline underline-offset-4 hover:text-white"
                      >
                        Compare road cross-sections in the Interactive Simulator →
                      </a>
                    </div>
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
