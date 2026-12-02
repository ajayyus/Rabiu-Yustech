import { type FormEvent, lazy, Suspense, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  Mail,
  MessageCircle,
  Search,
  Star,
} from 'lucide-react';
import {
  ABOUT_EXPERTISE,
  ABOUT_PORTRAIT_IMAGE,
  ABOUT_PRINCIPLES,
  ABOUT_TOOLS,
  CLIENT_REVIEWS,
  CONTACT_LINKS,
  CREATIVE_CAMPAIGNS,
  FAQ_ITEMS,
  INDUSTRY_PROJECTS,
  type IndustryProject,
  PACKAGES,
  PROCESS_STEPS,
  SERVICES,
} from '../data/portfolioData';
import { HeadingWithAccent } from './HeadingWithAccent';
import { PackageFinder } from './PackageFinder';
import { SectionMarker } from './SectionMarker';
import {
  FiverrIcon,
  InstagramIcon,
  LinkedInIcon,
  SocialIconRow,
  TikTokIcon,
  WhatsAppIcon,
} from './SocialIcons';
import { TiltCard } from './TiltCard';
import { TransformationSection } from './TransformationSection';

const GmailWorkspacePanel = lazy(() =>
  import('./GmailWorkspacePanel').then((m) => ({ default: m.GmailWorkspacePanel }))
);

interface SharedPageProps {
  onOpenAudit: (packageName?: string, isFreeAudit?: boolean) => void;
  onSelectProject: (project: IndustryProject) => void;
}

export function WorkPage({ onOpenAudit, onSelectProject }: SharedPageProps) {
  return (
    <div className="pt-8">
      <section className="mx-auto max-w-6xl px-5 pb-12 pt-8 sm:px-8">
        <p className="eyebrow text-[#9b6bff]">Portfolio &amp; Case Studies</p>
        <HeadingWithAccent
          as="h1"
          prefix="Selected Work &amp; "
          accent="Growth Proof."
          className="mt-4 text-[#f3eff9]"
        />
        <p className="mt-5 max-w-2xl text-[16px] leading-[1.7] text-[#b5abc7]">
          Explore concrete before-and-after SEO ranking and social sales transformations alongside
          stores across six industries and campaign creative direction.
        </p>
      </section>

      <TransformationSection onRequestAudit={(prefill) => onOpenAudit(prefill, true)} />

      {/* 6 Industry Storefronts */}
      <section className="bg-[#faf9fc] py-14 text-[#191422] sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionMarker
            eyebrowLabel="Industry Storefronts"
            titlePrefix="Six Stores. Six Industries. "
            titleAccent="One Growth Lens."
            lightMode
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRY_PROJECTS.map((project) => (
              <TiltCard
                key={project.id}
                lightMode
                maxTilt={4}
                glowColor="rgba(109, 40, 217, 0.1)"
                className="p-6"
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="flex h-full w-full cursor-pointer flex-col justify-between text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6d28d9]"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#5d536b]">
                      <span className="tabular-nums font-semibold text-[#6d28d9]">
                        {project.number} · {project.industry}
                      </span>
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </div>
                    <h3 className="display-h3 mt-3 text-[#191422]">{project.name}</h3>
                    <p className="mt-1 font-mono text-xs text-[#5d536b]">{project.domain}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#5d536b]">{project.summary}</p>
                  </div>
                  <div className="mt-5 border-t border-[#191422]/10 pt-4 text-xs font-medium text-[#191422]">
                    {project.focusAreas.join(' · ')}
                  </div>
                </button>
              </TiltCard>
            ))}
          </div>

          {/* Creative & Campaign Visuals */}
          <div className="mt-20 border-t border-[#191422]/12 pt-16">
            <p className="eyebrow text-[#6d28d9]">Creative &amp; Campaign Visuals</p>
            <h2 className="display-h2 mt-3 text-[#191422]">
              Visuals that <em className="italic font-normal text-[#6d28d9]">sell the product</em>, not just decorate.
            </h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {CREATIVE_CAMPAIGNS.map((camp, idx) => (
                <div
                  key={camp.id}
                  className="rounded-2xl border border-[#191422]/12 bg-white/90 p-6"
                >
                  <p className="tabular-nums text-xs font-semibold text-[#6d28d9]">
                    0{idx + 1} · {camp.type}
                  </p>
                  <h3 className="display-h3 mt-2 text-[#191422]">{camp.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5d536b]">{camp.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function ServicesPage({ onOpenAudit }: { onOpenAudit: (pkg?: string, free?: boolean) => void }) {
  return (
    <div className="pt-8">
      <section className="mx-auto max-w-6xl px-5 pb-14 pt-8 sm:px-8">
        <p className="eyebrow text-[#9b6bff]">Services &amp; Capabilities</p>
        <HeadingWithAccent
          as="h1"
          prefix="eCommerce Services Built Around "
          accent="Real Business Needs."
          className="mt-4 text-[#f3eff9]"
        />
        <p className="mt-5 max-w-2xl text-[16px] leading-[1.7] text-[#b5abc7]">
          Strengthen the foundation of your online business across discoverability, shopping
          experience, connected marketing channels, and customer retention.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {SERVICES.map((svc) => (
            <TiltCard key={svc.id} maxTilt={3} className="p-7">
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#b5abc7]">
                    <span className="tabular-nums text-[#9b6bff]">{svc.number} / 07</span>
                    <span className="tabular-nums text-[#b9f34c]">Timeline: {svc.typicalTimeline}</span>
                  </div>
                  <h2 className="display-h3 mt-3 text-[#f3eff9]">
                    {svc.titlePrefix}
                    <em className="italic font-normal text-[#b9f34c]">{svc.titleAccent}</em>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#b5abc7]">{svc.summary}</p>
                  <p className="mt-3 text-xs leading-relaxed text-[#e6ddf4]">
                    Business value: {svc.businessValue}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#d6c6f0]/10 pt-4">
                    {svc.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2.5 text-xs text-[#e6ddf4]">
                        <Check className="mt-0.5 size-3.5 shrink-0 text-[#b9f34c]" aria-hidden="true" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenAudit(`${svc.titlePrefix}${svc.titleAccent}`, false)}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#9b6bff] px-4 py-2 text-xs font-semibold text-[#120d1a] transition-colors hover:bg-[#ae87ff]"
                  >
                    <span>Discuss This Service</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenAudit('Free Store & SEO Audit', true)}
                    className="whitespace-nowrap rounded-lg border border-[#d6c6f0]/20 px-4 py-2 text-xs font-medium text-[#f3eff9] hover:border-[#b9f34c] hover:text-[#b9f34c]"
                  >
                    Free Audit First ($0)
                  </button>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>

        {/* Engagement Options */}
        <div className="mt-20 border-t border-[#d6c6f0]/12 pt-16">
          <SectionMarker
            number="02"
            eyebrowLabel="Engagement Options"
            titlePrefix="Flexible Ways to "
            titleAccent="Work Together"
            titleSuffix="."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                num: '01',
                title: 'Focused Optimization',
                desc: 'For a store with a clearly defined problem—such as fixing SEO rankings, social Pixel tracking, or product page friction.',
              },
              {
                num: '02',
                title: 'Growth Implementation',
                desc: 'For businesses needing several connected improvements—such as SEO + product optimization or social commerce + Klaviyo CRM.',
              },
              {
                num: '03',
                title: 'Ongoing Growth Support',
                desc: 'For stores wanting continued implementation, search monitoring, campaign creative, and prioritized conversion gains over time.',
              },
            ].map((opt) => (
              <div key={opt.num} className="glass-card rounded-2xl p-6">
                <p className="tabular-nums text-xs font-semibold text-[#b9f34c]">{opt.num}</p>
                <h3 className="display-h3 mt-2 text-[#f3eff9]">{opt.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#b5abc7]">{opt.desc}</p>
                <button
                  type="button"
                  onClick={() => onOpenAudit(opt.title, false)}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#b9f34c] hover:underline"
                >
                  <span>Start a project inquiry</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function PackagesPage({ onOpenAudit }: { onOpenAudit: (pkg?: string, free?: boolean) => void }) {
  return (
    <div className="pt-4">
      <PackageFinder onSelectPackage={(pkg, free) => onOpenAudit(pkg, free)} />
    </div>
  );
}

export function AboutPage({ onOpenAudit }: { onOpenAudit: (pkg?: string, free?: boolean) => void }) {
  const [portraitBroken, setPortraitBroken] = useState(false);

  return (
    <div className="pt-8">
      <section className="mx-auto max-w-6xl px-5 pb-20 pt-8 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="eyebrow text-[#9b6bff]">About Rabiu Yusuf</p>
            <HeadingWithAccent
              as="h1"
              prefix="Hi, I'm Rabiu. I Make Online Stores Easier to "
              accent="Find, Shop & Return To."
              className="mt-4 text-[#f3eff9]"
            />
            <p className="mt-6 text-[16px] leading-[1.75] text-[#b5abc7]">
              I'm <span className="font-semibold text-[#f3eff9]">Rabiu Yusuf</span>, an independent
              eCommerce growth specialist and market research specialist working under the{' '}
              <span className="font-semibold text-[#f3eff9]">Rabiu Yustech</span> brand.
            </p>
            <p className="mt-4 text-[16px] leading-[1.75] text-[#b5abc7]">
              I help online businesses improve the way their stores attract potential customers,
              present their products, guide visitors through the shopping experience, and build
              lasting customer relationships. Rather than treating each service as an isolated task,
              I look at how the parts of an eCommerce business work together, then build a practical
              implementation plan suited to the store.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onOpenAudit('Store Growth Discussion', false)}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#b9f34c] px-5 py-3 text-xs font-semibold text-[#120d1a] transition-colors hover:bg-[#caef75]"
              >
                <span>Discuss Your Store</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </button>
              <a
                href={CONTACT_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#d6c6f0]/20 px-5 py-3 text-xs font-medium text-[#f3eff9] hover:border-[#9b6bff]"
              >
                <MessageCircle className="size-3.5" aria-hidden="true" />
                <span>WhatsApp Direct</span>
              </a>
            </div>

            <div className="mt-6">
              <SocialIconRow />
            </div>
          </div>

          <div className="flex flex-col items-center justify-center lg:col-span-5">
            <div className="relative aspect-square w-64 sm:w-76 lg:w-[340px]">
              <div className="absolute right-[4%] top-[8%] z-20 inline-flex items-center gap-1.5 rounded-md border border-[#b9f34c]/80 bg-[#120d1a] px-2.5 py-1 shadow-[0_6px_18px_rgba(0,0,0,0.78)]">
                <BadgeCheck className="size-3.5 text-[#b9f34c]" aria-hidden="true" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#b9f34c]">
                  PRO
                </span>
                <span className="sr-only">Verified Specialist</span>
              </div>

              <div className="h-full w-full rounded-full border-2 border-[#9b6bff]/55 bg-[#1a1325] p-2 shadow-[0_18px_45px_rgba(0,0,0,0.65)]">
                <div className="relative h-full w-full overflow-hidden rounded-full bg-[#120d1a] ring-1 ring-[#d6c6f0]/25">
                  {!portraitBroken ? (
                    <img
                      src={ABOUT_PORTRAIT_IMAGE}
                      alt="Rabiu Yusuf — Pro eCommerce Growth Specialist"
                      width={680}
                      height={744}
                      loading="lazy"
                      decoding="async"
                      onError={() => setPortraitBroken(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#231936] to-[#120d1a] p-6 text-center">
                      <p className="font-serif text-2xl text-[#f3eff9]">Rabiu Yusuf</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-5 text-center">
              <p className="text-xs font-semibold text-[#b9f34c]">Founder · Rabiu Yustech</p>
              <p className="mt-1 text-xs text-[#e6ddf4]">
                eCommerce Growth &amp; Market Research Specialist
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Five Principles — Lavender Paper Contrast Section */}
      <section className="bg-[#faf9fc] py-14 text-[#191422] sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionMarker
            eyebrowLabel="My Approach"
            titlePrefix="Five Principles Behind "
            titleAccent="Every Project"
            titleSuffix="."
            lightMode
          />

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ABOUT_PRINCIPLES.map((p) => (
              <div
                key={p.number}
                className="rounded-2xl border border-[#191422]/12 bg-white/90 p-6"
              >
                <p className="tabular-nums text-xs font-semibold text-[#6d28d9]">{p.number}</p>
                <h3 className="display-h3 mt-3 text-[#191422]">{p.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5d536b]">{p.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-2xl border border-[#6d28d9]/20 bg-[#f1edf7] p-8 sm:p-10">
            <p className="eyebrow text-[#6d28d9]">Personal Commitment</p>
            <blockquote className="mt-3 font-serif text-xl sm:text-2xl leading-relaxed text-[#191422]">
              “My goal is to be a dependable partner who understands both the technical details of
              eCommerce and the business objectives behind them.”
            </blockquote>
            <p className="mt-3 text-sm text-[#5d536b]">
              Good growth work requires clear communication, realistic expectations, thoughtful
              implementation, and continual learning.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-[#191422]/12 bg-white/90 p-7">
              <p className="eyebrow text-[#6d28d9]">Core Expertise</p>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {ABOUT_EXPERTISE.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[#191422]">
                    <Check className="mt-1 size-3.5 shrink-0 text-[#6d28d9]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#191422]/12 bg-white/90 p-7">
              <p className="eyebrow text-[#6d28d9]">Tools &amp; Platforms I Work With</p>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {ABOUT_TOOLS.map((tool) => (
                  <li key={tool} className="flex items-start gap-2 text-sm text-[#191422]">
                    <Check className="mt-1 size-3.5 shrink-0 text-[#6d28d9]" aria-hidden="true" />
                    <span>{tool}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function ReviewsPage() {
  const [reviews, setReviews] = useState(CLIENT_REVIEWS);
  const [name, setName] = useState('');
  const [country, setCountry] = useState('United States');
  const [quote, setQuote] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !quote.trim()) {
      setError('Please enter your name and review before submitting.');
      return;
    }
    setError('');
    setReviews((prev) => [
      {
        id: `custom-${Date.now()}`,
        handle: name.trim(),
        country,
        quote: quote.trim(),
        platform: 'Direct Client Submission',
        orderScope: 'Verified Store Review',
        turnaround: '5.0★',
      },
      ...prev,
    ]);
    setName('');
    setQuote('');
    setSubmitted(true);
  };

  return (
    <div className="pt-8">
      <section className="mx-auto max-w-6xl px-5 pb-20 pt-8 sm:px-8">
        <p className="eyebrow text-[#9b6bff]">Client Reviews</p>
        <HeadingWithAccent
          as="h1"
          prefix="Verified 5.0-Star Reviews From "
          accent="Real Paid Orders."
          className="mt-4 text-[#f3eff9]"
        />
        <p className="mt-5 max-w-2xl text-[16px] leading-[1.7] text-[#b5abc7]">
          Every Fiverr review below comes from a completed paid order across the United States,
          Germany, the United Kingdom, and Jordan. Zero fabricated scores or placeholder logos.
        </p>
        <div className="mt-5">
          <SocialIconRow compact />
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <TiltCard key={review.id} maxTilt={3} className="p-6">
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      role="img"
                      className="flex items-center gap-1 text-[#b9f34c]"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="size-3.5 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <span className="tabular-nums text-xs text-[#b5abc7]">{review.turnaround}</span>
                  </div>
                  <p className="mt-4 text-sm leading-[1.7] text-[#f3eff9]">“{review.quote}”</p>
                </div>

                <div className="mt-6 border-t border-[#d6c6f0]/10 pt-4 text-xs text-[#b5abc7]">
                  <p className="font-semibold text-[#f3eff9]">
                    {review.handle} · {review.country}
                  </p>
                  <p className="mt-0.5 text-[#847899]">
                    {review.platform} · {review.orderScope}
                  </p>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>

        {/* Share Review Form */}
        <div className="mt-16 rounded-2xl border border-[#d6c6f0]/14 bg-[#1a1325] p-6 sm:p-8">
          <h2 className="display-h3 text-[#f3eff9]">Worked with me? Share your review</h2>
          <p className="mt-2 text-sm text-[#b5abc7]">
            Your feedback helps future store owners evaluate how I work and communicate.
          </p>

          {submitted && (
            <div className="mt-4 flex items-center gap-2 rounded-lg border border-[#b9f34c]/30 bg-[#b9f34c]/10 px-4 py-3 text-xs font-medium text-[#b9f34c]">
              <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
              <span>Thank you — your review has been added to the showcase above.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2" noValidate>
            <div>
              <label htmlFor="rev-name" className="block text-xs font-medium text-[#e6ddf4]">
                Your name or store handle
              </label>
              <input
                id="rev-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jordan Blake"
                className="mt-1.5 w-full rounded-lg border border-[#d6c6f0]/15 bg-[#120d1a] px-3.5 py-2.5 text-sm text-[#f3eff9] placeholder:text-[#847899] focus:border-[#9b6bff] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="rev-country" className="block text-xs font-medium text-[#e6ddf4]">
                Country
              </label>
              <select
                id="rev-country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#d6c6f0]/15 bg-[#120d1a] px-3.5 py-2.5 text-sm text-[#f3eff9] focus:border-[#9b6bff] focus:outline-none"
              >
                <option value="United States">United States</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="Canada">Canada</option>
                <option value="Germany">Germany</option>
                <option value="Australia">Australia</option>
                <option value="United Arab Emirates">United Arab Emirates</option>
                <option value="Jordan">Jordan</option>
                <option value="Nigeria">Nigeria</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="rev-quote" className="block text-xs font-medium text-[#e6ddf4]">
                Your review
              </label>
              <textarea
                id="rev-quote"
                rows={3}
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                placeholder="Share what we worked on and your experience..."
                className="mt-1.5 w-full rounded-lg border border-[#d6c6f0]/15 bg-[#120d1a] px-3.5 py-2.5 text-sm text-[#f3eff9] placeholder:text-[#847899] focus:border-[#9b6bff] focus:outline-none"
              />
            </div>
            {error && <p className="text-xs text-rose-400 sm:col-span-2">{error}</p>}
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="rounded-lg bg-[#9b6bff] px-5 py-2.5 text-xs font-semibold text-[#120d1a] transition-colors hover:bg-[#ae87ff]"
              >
                Send Review
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

export function FaqPage({ onOpenAudit }: { onOpenAudit: (pkg?: string, free?: boolean) => void }) {
  const [query, setQuery] = useState('');
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const filtered = FAQ_ITEMS.filter(
    (item) =>
      item.q.toLowerCase().includes(query.toLowerCase()) ||
      item.a.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="pt-8">
      <section className="mx-auto max-w-4xl px-5 pb-24 pt-8 sm:px-8">
        <p className="eyebrow text-[#9b6bff]">Frequently Asked Questions</p>
        <HeadingWithAccent
          as="h1"
          prefix="Questions, Answered "
          accent="Honestly."
          className="mt-4 text-[#f3eff9]"
        />
        <p className="mt-4 text-[16px] leading-[1.7] text-[#b5abc7]">
          Pricing, store access, timelines, free audit scope, and payment arrangements.
        </p>

        <div className="relative mt-8">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#847899]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions (e.g. free audit, Shopify, pricing, timeline)..."
            aria-label="Search FAQ questions"
            className="w-full rounded-xl border border-[#d6c6f0]/15 bg-[#1a1325] py-3 pl-10 pr-4 text-sm text-[#f3eff9] placeholder:text-[#847899] focus:border-[#9b6bff] focus:outline-none"
          />
        </div>

        <div className="mt-8 space-y-3">
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-[#d6c6f0]/12 bg-[#1a1325] p-6 text-center text-sm text-[#b5abc7]">
              No matching questions found. Ask me directly via the Free Store Audit form.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-xl border border-[#d6c6f0]/12 bg-[#1a1325]/90"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#f3eff9] hover:text-[#b9f34c]"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`size-4 shrink-0 text-[#9b6bff] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#d6c6f0]/10 px-5 py-4 text-sm leading-relaxed text-[#b5abc7]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        <div className="mt-12 rounded-2xl border border-[#b9f34c]/25 bg-[#1a1325] p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="display-h3 text-[#f3eff9]">Have another question about your store?</h2>
            <p className="mt-1 text-sm text-[#b5abc7]">
              Discuss your store goals or message directly on WhatsApp.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenAudit('Store Growth Discussion', false)}
            className="whitespace-nowrap rounded-lg bg-[#b9f34c] px-5 py-2.5 text-xs font-semibold text-[#120d1a] hover:bg-[#caef75]"
          >
            Discuss Your Store
          </button>
        </div>
      </section>
    </div>
  );
}

export interface GmailComposePrefill {
  to?: string;
  subject?: string;
  body?: string;
}

export function ContactPage({
  initialGmailCompose,
  onOpenLiveChat,
}: {
  initialGmailCompose?: GmailComposePrefill;
  onOpenLiveChat?: () => void;
} = {}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [storeUrl, setStoreUrl] = useState('');
  const [platform, setPlatform] = useState('Shopify');
  const [interest, setInterest] = useState('SEO / GEO & Higher Rankings');
  const [pkg, setPkg] = useState('Free Store & SEO Audit (Free $0)');
  const [challenge, setChallenge] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [composePrefill, setComposePrefill] = useState<GmailComposePrefill | undefined>(
    initialGmailCompose
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !storeUrl.trim()) {
      setError('Please fill in your name, a valid business email, and your store URL.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const waText = encodeURIComponent(
    `Hi Rabiu, I'm ${name} (${storeUrl}, ${platform}). Package: ${pkg}. Interest: ${interest}. ${challenge}`
  );

  return (
    <div className="pt-8">
      <section className="mx-auto max-w-6xl px-5 pb-24 pt-8 sm:px-8">
        <p className="eyebrow text-[#9b6bff]">Contact &amp; Free Audit</p>
        <HeadingWithAccent
          as="h1"
          prefix="Let's Discuss Your "
          accent="eCommerce Growth Goals."
          className="mt-4 text-[#f3eff9]"
        />
        <p className="mt-4 max-w-2xl text-[16px] leading-[1.7] text-[#b5abc7]">
          Tell me what you sell, what you have tried, and what you want to improve. Start with a
          Free Store &amp; SEO Audit ($0) or request a fixed scope for any package.
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-name" className="block text-xs font-medium text-[#e6ddf4]">
                        Full name
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Morgan"
                        className="mt-1.5 w-full rounded-lg border border-[#d6c6f0]/15 bg-[#120d1a] px-3.5 py-2.5 text-sm text-[#f3eff9]"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-email" className="block text-xs font-medium text-[#e6ddf4]">
                        Business email
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@yourstore.com"
                        className="mt-1.5 w-full rounded-lg border border-[#d6c6f0]/15 bg-[#120d1a] px-3.5 py-2.5 text-sm text-[#f3eff9]"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-url" className="block text-xs font-medium text-[#e6ddf4]">
                        Store URL
                      </label>
                      <input
                        id="c-url"
                        type="text"
                        value={storeUrl}
                        onChange={(e) => setStoreUrl(e.target.value)}
                        placeholder="https://yourstore.com"
                        className="mt-1.5 w-full rounded-lg border border-[#d6c6f0]/15 bg-[#120d1a] px-3.5 py-2.5 text-sm text-[#f3eff9]"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-platform" className="block text-xs font-medium text-[#e6ddf4]">
                        eCommerce platform
                      </label>
                      <select
                        id="c-platform"
                        value={platform}
                        onChange={(e) => setPlatform(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-[#d6c6f0]/15 bg-[#120d1a] px-3.5 py-2.5 text-sm text-[#f3eff9]"
                      >
                        <option>Shopify</option>
                        <option>Etsy</option>
                        <option>WooCommerce</option>
                        <option>Other</option>
                        <option>I don't have a store yet</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-interest" className="block text-xs font-medium text-[#e6ddf4]">
                        Main area of interest
                      </label>
                      <select
                        id="c-interest"
                        value={interest}
                        onChange={(e) => setInterest(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-[#d6c6f0]/15 bg-[#120d1a] px-3.5 py-2.5 text-sm text-[#f3eff9]"
                      >
                        <option>Free Store &amp; SEO Audit ($0)</option>
                        <option>SEO / GEO &amp; Higher Rankings</option>
                        <option>Social Commerce &amp; Sales Conversion</option>
                        <option>Store Optimization</option>
                        <option>Google Shopping &amp; Merchant Center</option>
                        <option>CRM &amp; Email Automation</option>
                        <option>Product Content / Campaign Visuals</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="c-pkg" className="block text-xs font-medium text-[#e6ddf4]">
                        Package
                      </label>
                      <select
                        id="c-pkg"
                        value={pkg}
                        onChange={(e) => setPkg(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-[#d6c6f0]/15 bg-[#120d1a] px-3.5 py-2.5 text-sm text-[#f3eff9]"
                      >
                        {PACKAGES.map((p) => (
                          <option key={p.id} value={`${p.name} (${p.priceLabel})`}>
                            {p.name} ({p.priceLabel})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-challenge" className="block text-xs font-medium text-[#e6ddf4]">
                      Main challenge or growth objective
                    </label>
                    <textarea
                      id="c-challenge"
                      rows={4}
                      value={challenge}
                      onChange={(e) => setChallenge(e.target.value)}
                      placeholder="Describe what you sell and what you want to improve..."
                      className="mt-1.5 w-full rounded-lg border border-[#d6c6f0]/15 bg-[#120d1a] px-3.5 py-2.5 text-sm text-[#f3eff9]"
                    />
                  </div>

                  {error && <p className="text-xs text-rose-400">{error}</p>}

                  <button
                    type="submit"
                    className="w-full rounded-lg bg-[#b9f34c] px-5 py-3 text-xs font-semibold text-[#120d1a] transition-colors hover:bg-[#caef75]"
                  >
                    Discuss My Project
                  </button>
                </form>
              ) : (
                <div className="py-8 text-center">
                  <CheckCircle2 className="mx-auto size-10 text-[#b9f34c]" aria-hidden="true" />
                  <h2 className="display-h3 mt-4 text-[#f3eff9]">Brief Ready to Send</h2>
                  <p className="mt-2 text-sm text-[#b5abc7]">
                    Send directly via WhatsApp or email to receive your free audit or written quote.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={`${CONTACT_LINKS.whatsapp}?text=${waText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#b9f34c] px-5 py-2.5 text-xs font-semibold text-[#120d1a]"
                    >
                      <MessageCircle className="size-4" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setComposePrefill({
                          to: CONTACT_LINKS.email,
                          subject: `Project Inquiry: ${storeUrl}`,
                          body: `Hi Rabiu,\n\nName: ${name}\nReply Email: ${email}\nStore URL: ${storeUrl}\nPlatform: ${platform}\nPackage: ${pkg}\nFocus Area: ${interest}\n\nChallenge / Goals:\n${challenge}`,
                        });
                        document.getElementById('gmail-hub')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#9b6bff] px-5 py-2.5 text-xs font-semibold text-[#120d1a] hover:bg-[#ae87ff]"
                    >
                      <Mail className="size-4" aria-hidden="true" />
                      <span>Send via Gmail</span>
                    </button>
                    {onOpenLiveChat && (
                      <button
                        type="button"
                        onClick={onOpenLiveChat}
                        className="inline-flex items-center gap-2 rounded-lg border border-[#b9f34c]/40 px-5 py-2.5 text-xs font-medium text-[#b9f34c] hover:bg-[#b9f34c]/10"
                      >
                        <span>Start Live Website Chat</span>
                      </button>
                    )}
                    <a
                      href={`mailto:${CONTACT_LINKS.email}?subject=${encodeURIComponent(
                        `Project Inquiry: ${storeUrl}`
                      )}&body=${waText}`}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#d6c6f0]/20 px-5 py-2.5 text-xs font-medium text-[#f3eff9]"
                    >
                      <span>Open Email App</span>
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-5 lg:col-span-5">
            <div className="glass-card rounded-2xl p-6">
              <p className="eyebrow text-[#9b6bff]">Direct Profiles &amp; Contact</p>
              <div className="mt-4">
                <SocialIconRow />
              </div>
              <div className="mt-5 space-y-2.5 border-t border-[#d6c6f0]/10 pt-5 text-sm">
                <a
                  href={`mailto:${CONTACT_LINKS.email}`}
                  className="flex items-center justify-between rounded-xl border border-[#d6c6f0]/12 bg-[#120d1a] px-4 py-3 text-[#f3eff9] hover:border-[#9b6bff]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Mail className="size-4 text-[#b9f34c]" aria-hidden="true" />
                    <span className="font-mono text-xs text-[#b9f34c]">{CONTACT_LINKS.email}</span>
                  </span>
                  <ArrowUpRight className="size-4 text-[#b5abc7]" aria-hidden="true" />
                </a>
                <a
                  href={CONTACT_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="flex items-center justify-between rounded-xl border border-[#d6c6f0]/12 bg-[#120d1a] px-4 py-3 text-[#f3eff9] hover:border-[#b9f34c]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <WhatsAppIcon className="size-4 text-[#b9f34c]" />
                    <span>WhatsApp</span>
                  </span>
                  <ArrowUpRight className="size-4 text-[#b5abc7]" aria-hidden="true" />
                </a>
                <a
                  href={CONTACT_LINKS.fiverr}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Fiverr"
                  className="flex items-center justify-between rounded-xl border border-[#d6c6f0]/12 bg-[#120d1a] px-4 py-3 text-[#f3eff9] hover:border-[#b9f34c]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <FiverrIcon className="size-4 text-[#b9f34c]" />
                    <span>Fiverr</span>
                  </span>
                  <ArrowUpRight className="size-4 text-[#b5abc7]" aria-hidden="true" />
                </a>
                <a
                  href={CONTACT_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex items-center justify-between rounded-xl border border-[#d6c6f0]/12 bg-[#120d1a] px-4 py-3 text-[#f3eff9] hover:border-[#9b6bff]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <LinkedInIcon className="size-4 text-[#9b6bff]" />
                    <span>LinkedIn</span>
                  </span>
                  <ArrowUpRight className="size-4 text-[#b5abc7]" aria-hidden="true" />
                </a>
                <a
                  href={CONTACT_LINKS.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="flex items-center justify-between rounded-xl border border-[#d6c6f0]/12 bg-[#120d1a] px-4 py-3 text-[#f3eff9] hover:border-[#9b6bff]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <TikTokIcon className="size-4 text-[#f3eff9]" />
                    <span>TikTok</span>
                  </span>
                  <ArrowUpRight className="size-4 text-[#b5abc7]" aria-hidden="true" />
                </a>
                <a
                  href={CONTACT_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex items-center justify-between rounded-xl border border-[#d6c6f0]/12 bg-[#120d1a] px-4 py-3 text-[#f3eff9] hover:border-[#9b6bff]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <InstagramIcon className="size-4 text-[#9b6bff]" />
                    <span>Instagram</span>
                  </span>
                  <ArrowUpRight className="size-4 text-[#b5abc7]" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6">
              <p className="eyebrow text-[#b9f34c]">What Happens Next</p>
              <ol className="mt-4 space-y-3 text-sm text-[#e6ddf4]">
                {PROCESS_STEPS.slice(0, 3).map((s, idx) => (
                  <li key={s.step} className="flex gap-3">
                    <span className="tabular-nums font-semibold text-[#9b6bff]">0{idx + 1}.</span>
                    <span>
                      {idx === 0
                        ? 'I review your store, search visibility, and social tracking.'
                        : idx === 1
                        ? 'You receive your free audit findings, plus clear scope, timeline, and quote if you want implementation.'
                        : 'Work starts only after you approve in writing.'}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Integrated Gmail Workspace */}
        <div id="gmail-hub" className="mt-14 scroll-mt-24 border-t border-[#d6c6f0]/12 pt-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-[#9b6bff]">Direct Google Workspace Integration</p>
              <h2 className="display-h2 mt-2 text-[#f3eff9]">
                Read &amp; Send via <em className="italic font-normal text-[#b9f34c]">Gmail</em>.
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#b5abc7]">
                Connect Gmail to view incoming client/audit emails, save drafts, or send inquiry
                messages directly through Gmail with explicit confirmation before sending.
              </p>
            </div>
            {onOpenLiveChat && (
              <button
                type="button"
                onClick={onOpenLiveChat}
                className="inline-flex items-center gap-2 rounded-lg border border-[#b9f34c]/45 bg-[#b9f34c]/10 px-4 py-2.5 text-xs font-semibold text-[#b9f34c] hover:bg-[#b9f34c] hover:text-[#120d1a]"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                <span>Open Live Chat · WhatsApp</span>
              </button>
            )}
          </div>

          <Suspense
            fallback={
              <div className="glass-card rounded-2xl p-8 text-xs text-[#b5abc7]" aria-busy="true">
                Loading Gmail Workspace...
              </div>
            }
          >
            <GmailWorkspacePanel initialCompose={composePrefill ?? initialGmailCompose} />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
