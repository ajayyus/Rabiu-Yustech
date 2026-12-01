import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PACKAGES, type PackageItem } from '../data/portfolioData';
import { SectionMarker } from './SectionMarker';
import { TiltCard } from './TiltCard';

interface PackageFinderProps {
  onSelectPackage: (packageName: string, isFreeAudit: boolean) => void;
}

type StageId = 'new' | 'early' | 'scaling';
type GoalId = 'unsure' | 'seo' | 'social' | 'cro' | 'google' | 'retention';

const STAGE_OPTIONS: { id: StageId; label: string }[] = [
  { id: 'new', label: 'I do not have a store yet' },
  { id: 'early', label: 'My store is live, low traffic or sales' },
  { id: 'scaling', label: 'Selling steadily, ready to scale' },
];

const GOAL_OPTIONS: { id: GoalId; label: string }[] = [
  { id: 'unsure', label: "Find what's holding my store back" },
  { id: 'seo', label: 'Climb from low to #1 Google rankings' },
  { id: 'social', label: 'Turn social media likes into massive sales' },
  { id: 'cro', label: 'Convert more visitors into buyers' },
  { id: 'google', label: 'Show products on Google Shopping' },
  { id: 'retention', label: 'Recover carts & bring buyers back' },
];

function getRecommendation(stage: StageId, goal: GoalId): PackageItem {
  if (stage === 'new' && goal === 'unsure') {
    return PACKAGES.find((p) => p.id === 'full-store-az') ?? PACKAGES[0];
  }
  switch (goal) {
    case 'unsure':
      return PACKAGES[0];
    case 'seo':
      return PACKAGES.find((p) => p.id === 'seo-geo') ?? PACKAGES[0];
    case 'social':
      return PACKAGES.find((p) => p.id === 'social-commerce') ?? PACKAGES[0];
    case 'cro':
      return PACKAGES.find((p) => p.id === 'store-design') ?? PACKAGES[0];
    case 'google':
      return PACKAGES.find((p) => p.id === 'google-presence') ?? PACKAGES[0];
    case 'retention':
      return PACKAGES.find((p) => p.id === 'crm-email') ?? PACKAGES[0];
  }
}

export function PackageFinder({ onSelectPackage }: PackageFinderProps) {
  const [stage, setStage] = useState<StageId>('early');
  const [goal, setGoal] = useState<GoalId>('unsure');

  const recommended = getRecommendation(stage, goal);

  return (
    <section id="packages" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionMarker
          number="04"
          eyebrowLabel="Packages & Free Audit"
          titlePrefix="Start With a "
          titleAccent="Free Store Audit"
          titleSuffix=" — Then Scale What Works."
          intro="Clear scope. Clear starting price. Start with a completely Free Store & SEO Audit ($0) or pick an implementation package—your final quote is always confirmed in writing before work begins."
        />

        <div className="mt-12 rounded-2xl border border-[#d6c6f0]/14 bg-[#1a1325]/90 p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-6 lg:col-span-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9b6bff]">
                  1. Where is your store today?
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {STAGE_OPTIONS.map((opt) => {
                    const active = stage === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setStage(opt.id)}
                        className={`whitespace-nowrap shrink-0 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9b6bff] ${
                          active
                            ? 'border-[#9b6bff] bg-[#9b6bff] text-[#120d1a]'
                            : 'border-[#d6c6f0]/14 bg-[#120d1a]/60 text-[#b5abc7] hover:border-[#9b6bff]/45 hover:text-[#f3eff9]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9b6bff]">
                  2. What do you most want to improve?
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {GOAL_OPTIONS.map((opt) => {
                    const active = goal === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setGoal(opt.id)}
                        className={`whitespace-nowrap shrink-0 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9b6bff] ${
                          active
                            ? 'border-[#9b6bff] bg-[#9b6bff] text-[#120d1a]'
                            : 'border-[#d6c6f0]/14 bg-[#120d1a]/60 text-[#b5abc7] hover:border-[#9b6bff]/45 hover:text-[#f3eff9]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#b9f34c]/30 bg-[#120d1a] p-6 lg:col-span-5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="uppercase tracking-[0.16em] text-[#b9f34c]">Recommended Starting Point</span>
                <span className="tabular-nums text-[#b5abc7]">{recommended.delivery}</span>
              </div>
              <h3 className="display-h3 mt-3 text-[#f3eff9]">{recommended.name}</h3>
              <div className="mt-2.5 flex items-baseline gap-2.5">
                <span className="tabular-nums text-3xl font-bold tracking-tight text-[#b9f34c]">
                  {recommended.priceLabel}
                </span>
                {recommended.originalPrice && (
                  <span className="tabular-nums text-sm font-medium text-[#847899] line-through">
                    {recommended.originalPrice}
                  </span>
                )}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#b5abc7]">{recommended.tagline}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onSelectPackage(recommended.name, Boolean(recommended.isFree))}
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#b9f34c] px-4 py-2.5 text-xs font-semibold text-[#120d1a] transition-colors duration-150 hover:bg-[#caef75] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b9f34c]"
                >
                  <span>{recommended.isFree ? 'Claim Free Store Audit' : 'Select This Package'}</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </button>
                {!recommended.isFree && (
                  <button
                    type="button"
                    onClick={() => onSelectPackage('Free Store & SEO Audit', true)}
                    className="whitespace-nowrap shrink-0 rounded-lg border border-[#d6c6f0]/20 px-4 py-2.5 text-xs font-medium text-[#f3eff9] transition-colors duration-150 hover:border-[#b9f34c]/60 hover:text-[#b9f34c]"
                  >
                    Start With Free Audit Instead
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PACKAGES.map((pkg) => {
            const isFullWidthLast = pkg.id === 'full-store-az';
            return (
              <TiltCard
                key={pkg.id}
                maxTilt={3.5}
                className={`p-6 sm:p-7 ${isFullWidthLast ? 'md:col-span-2 lg:col-span-3' : ''} ${
                  pkg.isFree ? 'border-[#b9f34c]/45 bg-[#1e1530]/95' : ''
                }`}
              >
                <div className={`flex h-full flex-col justify-between ${isFullWidthLast ? 'lg:flex-row lg:items-center lg:gap-10' : ''}`}>
                  <div className={isFullWidthLast ? 'lg:max-w-xl' : ''}>
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <span className="tabular-nums text-[#9b6bff]">
                        {pkg.number} · {pkg.isFree ? 'Complimentary Diagnostic' : `Delivery ${pkg.delivery}`}
                      </span>
                      {pkg.isFree && (
                        <span className="tabular-nums text-xs font-semibold text-[#b9f34c]">
                          Was $49 · Now Free
                        </span>
                      )}
                    </div>

                    <h3 className="display-h3 mt-3 text-[#f3eff9]">{pkg.name}</h3>
                    <div className="mt-2.5 flex items-baseline gap-2.5">
                      <span className="tabular-nums text-3xl font-bold tracking-tight text-[#b9f34c]">
                        {pkg.priceLabel}
                      </span>
                      {pkg.originalPrice && (
                        <span className="tabular-nums text-sm font-medium text-[#847899] line-through">
                          {pkg.originalPrice}
                        </span>
                      )}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#b5abc7]">{pkg.tagline}</p>

                    <ul className="mt-5 space-y-2">
                      {pkg.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#e6ddf4]">
                          <Check className="mt-0.5 size-3.5 shrink-0 text-[#b9f34c]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={`mt-6 border-t border-[#d6c6f0]/10 pt-5 ${isFullWidthLast ? 'lg:mt-0 lg:min-w-[260px] lg:border-t-0 lg:pt-0' : ''}`}>
                    <p className="mb-4 text-xs leading-relaxed text-[#847899]">
                      Best for: {pkg.idealFor}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectPackage(pkg.name, Boolean(pkg.isFree))}
                      className={`inline-flex w-full items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9b6bff] ${
                        pkg.isFree
                          ? 'bg-[#b9f34c] text-[#120d1a] hover:bg-[#caef75]'
                          : 'border border-[#d6c6f0]/18 bg-[#120d1a]/60 text-[#f3eff9] hover:border-[#9b6bff] hover:text-[#b9f34c]'
                      }`}
                    >
                      <span>{pkg.isFree ? 'Claim Free Store Audit' : 'Request Scope & Quote'}</span>
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
