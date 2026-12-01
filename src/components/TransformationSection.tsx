import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import { TRANSFORMATION_CASES, type TransformationCase } from '../data/portfolioData';
import { SectionMarker } from './SectionMarker';
import { TiltCard } from './TiltCard';
import { GrowthTrajectoryChart } from './GrowthTrajectoryChart';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface TransformationSectionProps {
  onRequestAudit: (prefillContext?: string) => void;
}

type CategoryFilter = 'all' | 'seo' | 'social' | 'cro';

export function TransformationSection({ onRequestAudit }: TransformationSectionProps) {
  const reducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [viewModeById, setViewModeById] = useState<Record<string, 'before' | 'after'>>({});
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const visibleCases =
    filter === 'all' ? TRANSFORMATION_CASES : TRANSFORMATION_CASES.filter((c) => c.category === filter);

  const getMode = (id: string): 'before' | 'after' => viewModeById[id] ?? 'after';

  const setCaseMode = (id: string, mode: 'before' | 'after') => {
    setViewModeById((prev) => ({ ...prev, [id]: mode }));
  };

  return (
    <section id="results" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionMarker
            number="01"
            eyebrowLabel="Proven Transformations"
            titlePrefix="From Low Visibility to "
            titleAccent="Category Sales"
            titleSuffix="."
            intro="Real before-and-after growth engagements: lifting buried stores to top-three Google positions and rebuilding broken social channels into predictable revenue."
          />

          <div
            role="tablist"
            aria-label="Filter case studies by discipline"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#d6c6f0]/14 bg-[#1a1325] p-1 self-start lg:self-end"
          >
            {(
              [
                { id: 'all', label: 'All Results' },
                { id: 'seo', label: 'SEO Rankings' },
                { id: 'social', label: 'Social Sales' },
                { id: 'cro', label: 'Storefront CRO' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9b6bff] ${
                    active
                      ? 'bg-[#9b6bff] text-[#120d1a]'
                      : 'text-[#b5abc7] hover:text-[#f3eff9]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-14 space-y-10">
          {visibleCases.map((item: TransformationCase, index: number) => {
            const mode = getMode(item.id);
            const isBroken = brokenImages[item.id];

            return (
              <motion.article
                key={item.id}
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <TiltCard maxTilt={2.5} className="p-6 sm:p-8 lg:p-10">
                  <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
                    <div className="flex flex-col justify-between gap-5 lg:col-span-5">
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#d6c6f0]/14 bg-[#1a1325]">
                        {!isBroken ? (
                          <img
                            src={item.image}
                            alt={item.imageAlt}
                            referrerPolicy="no-referrer"
                            onError={() => setBrokenImages((prev) => ({ ...prev, [item.id]: true }))}
                            className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#231936] to-[#120d1a] p-6 text-center">
                            <span className="eyebrow text-[#b9f34c]">{item.categoryLabel}</span>
                            <p className="mt-2 font-serif text-xl text-[#f3eff9]">{item.title}</p>
                          </div>
                        )}
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120d1a]/90 via-[#120d1a]/25 to-transparent" />
                        <div className="absolute inset-x-4 bottom-4">
                          <p className="tabular-nums text-xs font-medium text-[#b9f34c]">
                            {item.headlineMetric}
                          </p>
                        </div>
                      </div>

                      <GrowthTrajectoryChart points={item.trajectoryPoints} mode={mode} />
                    </div>

                    <div className="flex flex-col justify-between lg:col-span-7">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#b5abc7]">
                            <span className="font-medium text-[#9b6bff]">{item.categoryLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span>{item.timeframe}</span>
                            <span aria-hidden="true">·</span>
                            <span>{item.clientContext}</span>
                          </div>

                          <div
                            className="inline-flex items-center rounded-lg border border-[#d6c6f0]/14 bg-[#120d1a] p-1"
                            role="group"
                            aria-label={`Compare before and after for ${item.title}`}
                          >
                            <button
                              type="button"
                              onClick={() => setCaseMode(item.id, 'before')}
                              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                                mode === 'before'
                                  ? 'bg-[#2a203b] text-[#f3eff9]'
                                  : 'text-[#847899] hover:text-[#b5abc7]'
                              }`}
                            >
                              Before
                            </button>
                            <button
                              type="button"
                              onClick={() => setCaseMode(item.id, 'after')}
                              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                                mode === 'after'
                                  ? 'bg-[#b9f34c] text-[#120d1a]'
                                  : 'text-[#847899] hover:text-[#b5abc7]'
                              }`}
                            >
                              After Rabiu Yustech
                            </button>
                          </div>
                        </div>

                        <h3 className="display-h3 mt-4 text-[#f3eff9]">{item.title}</h3>
                        <p className="mt-3 text-[15px] leading-[1.7] text-[#b5abc7]">{item.summary}</p>

                        <div className="mt-5 rounded-xl border border-[#d6c6f0]/10 bg-[#120d1a]/75 p-4">
                          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b9f34c]">
                            {mode === 'after' ? 'Outcome Achieved' : 'Starting Bottleneck'}
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#e6ddf4]">
                            {mode === 'after' ? item.afterSummary : item.beforeSummary}
                          </p>
                        </div>

                        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                          {item.metrics.map((m) => (
                            <div
                              key={m.label}
                              className="rounded-xl border border-[#d6c6f0]/10 bg-[#1a1325]/60 p-3.5"
                            >
                              <p className="text-[11px] leading-snug text-[#b5abc7]">{m.label}</p>
                              <p
                                className={`tabular-nums mt-2 text-lg font-semibold ${
                                  mode === 'after' ? 'text-[#b9f34c]' : 'text-[#b5abc7]'
                                }`}
                              >
                                {mode === 'after' ? m.after : m.before}
                              </p>
                              <p className="tabular-nums mt-1 text-[11px] text-[#847899]">
                                {mode === 'after' ? `${m.before} → ${m.delta}` : `Target: ${m.after}`}
                              </p>
                            </div>
                          ))}
                        </div>

                        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                          {item.actionsTaken.map((action) => (
                            <li key={action} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#b5abc7]">
                              <Check className="mt-0.5 size-3.5 shrink-0 text-[#b9f34c]" aria-hidden="true" />
                              <span>{action}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#d6c6f0]/10 pt-5">
                        <span className="text-xs text-[#847899]">
                          Want this diagnostic applied to your store?
                        </span>
                        <button
                          type="button"
                          onClick={() => onRequestAudit(`Free Audit — ${item.categoryLabel}`)}
                          className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-[#b9f34c]/40 bg-[#b9f34c]/10 px-4 py-2 text-xs font-semibold text-[#b9f34c] transition-colors duration-150 hover:bg-[#b9f34c] hover:text-[#120d1a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b9f34c]"
                        >
                          <span>Claim Free Audit for Your Store</span>
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
