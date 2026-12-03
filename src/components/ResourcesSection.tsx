import React, { useMemo, useState } from 'react';
import { ExternalLink, BookOpen } from 'lucide-react';
import { RESOURCES, ResourceItem } from '../data/resourcesData';
import { Reveal } from './Reveal';

const CATEGORIES: Array<'All' | ResourceItem['category']> = [
  'All',
  'Engineering Ethics',
  'Bicycle Design Guidelines',
  'Road Safety',
  'Sustainable Mobility',
  'Accessibility',
  'Indian Policies',
  'UN SDGs',
];

export const ResourcesSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ResourceItem['category']>('All');

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return RESOURCES;
    return RESOURCES.filter((r) => r.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="resources"
      className="bg-[#DDE8DC]/45 py-16 sm:py-24 border-t border-[#DDE8DC]"
      aria-labelledby="resources-heading"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-[#123C32] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C5F36A]">
              References &amp; Standards
            </span>
            <h2
              id="resources-heading"
              className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#172321]"
            >
              Engineering, Policy &amp; Accessibility Resources
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#4E5955] leading-relaxed">
              Verified guidelines from global health bodies, engineering ethics institutes, urban
              transport organisations, Indian urban mobility policies, and UN Sustainable Development
              Goals.
            </p>
          </div>
        </Reveal>

        {/* Category Filter Pills */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter resources by topic"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              aria-pressed={selectedCategory === cat}
              className={`rounded-full px-3.5 py-2 text-xs font-bold transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#123C32] text-[#C5F36A]'
                  : 'bg-white text-[#172321] border border-[#DDE8DC] hover:bg-[#F5F6EF]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Resource Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#DDE8DC] bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#123C32]/40 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#DDE8DC] px-3 py-1 text-[11px] font-bold text-[#123C32]">
                    {item.category}
                  </span>
                  <BookOpen className="h-4 w-4 text-[#4E5955]" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-[#172321] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#123C32]">
                  {item.organisation}
                </p>
                <p className="mt-2.5 text-sm text-[#4E5955] leading-relaxed">{item.description}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#DDE8DC]">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#123C32] hover:underline underline-offset-4"
                >
                  <span>Open Official Resource</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
