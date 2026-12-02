import { lazy, Suspense, useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  ChevronRight,
  Menu,
  MessageCircle,
  MessageSquare,
  Star,
  X,
} from 'lucide-react';
import { CountUp } from './components/CountUp';
import { HeadingWithAccent } from './components/HeadingWithAccent';
import {
  ClosingNetworkSlot,
  CrystalGrowthOrbSlot,
  HeroNetworkSlot,
} from './components/LazyThreeGate';
import { ScrollExperience } from './components/ScrollExperience';
import { SectionMarker } from './components/SectionMarker';
import { SocialIconRow } from './components/SocialIcons';
import { TiltCard } from './components/TiltCard';
import {
  CLIENT_REVIEWS,
  CONTACT_LINKS,
  INDUSTRY_PROJECTS,
  type IndustryProject,
  LOGO_MARK_IMAGE,
  PORTRAIT_IMAGE,
  PROCESS_STEPS,
  SERVICES,
  TRUST_STATS,
} from './data/portfolioData';
import { useReducedMotion } from './hooks/useReducedMotion';

const TransformationSection = lazy(() =>
  import('./components/TransformationSection').then((m) => ({ default: m.TransformationSection }))
);
const PackageFinder = lazy(() =>
  import('./components/PackageFinder').then((m) => ({ default: m.PackageFinder }))
);
const AuditModal = lazy(() =>
  import('./components/AuditModal').then((m) => ({ default: m.AuditModal }))
);
const ProjectDetailModal = lazy(() =>
  import('./components/ProjectDetailModal').then((m) => ({ default: m.ProjectDetailModal }))
);
const WorkPage = lazy(() => import('./components/Pages').then((m) => ({ default: m.WorkPage })));
const ServicesPage = lazy(() =>
  import('./components/Pages').then((m) => ({ default: m.ServicesPage }))
);
const PackagesPage = lazy(() =>
  import('./components/Pages').then((m) => ({ default: m.PackagesPage }))
);
const AboutPage = lazy(() => import('./components/Pages').then((m) => ({ default: m.AboutPage })));
const ReviewsPage = lazy(() =>
  import('./components/Pages').then((m) => ({ default: m.ReviewsPage }))
);
const FaqPage = lazy(() => import('./components/Pages').then((m) => ({ default: m.FaqPage })));
const ContactPage = lazy(() =>
  import('./components/Pages').then((m) => ({ default: m.ContactPage }))
);
const LiveChatWidget = lazy(() =>
  import('./components/LiveChatWidget').then((m) => ({ default: m.LiveChatWidget }))
);

type PageRoute = 'home' | 'work' | 'services' | 'packages' | 'about' | 'reviews' | 'faq' | 'contact';

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'packages', label: 'Packages' },
  { id: 'about', label: 'About' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
];

const MARQUEE_ITEMS = [
  'Free Store & SEO Audit',
  'Low Ranking to Top-3 Visibility',
  'Zero Social Conversions to Massive Sales',
  'Shopify Store Optimization',
  'Google Merchant Center & Shopping',
  'Klaviyo Retention Automation',
];

function getInitialRoute(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  const valid: PageRoute[] = ['home', 'work', 'services', 'packages', 'about', 'reviews', 'faq', 'contact'];
  return valid.includes(hash as PageRoute) ? (hash as PageRoute) : 'home';
}

export default function App() {
  const reducedMotion = useReducedMotion();
  const [page, setPage] = useState<PageRoute>(getInitialRoute);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [portraitBroken, setPortraitBroken] = useState(false);
  const [logoBroken, setLogoBroken] = useState(false);
  const [activeServiceId, setActiveServiceId] = useState<string>(SERVICES[0].id);
  const [selectedProject, setSelectedProject] = useState<IndustryProject | null>(null);
  const [liveChatOpen, setLiveChatOpen] = useState(false);
  const [gmailPrefill, setGmailPrefill] = useState<
    { to?: string; subject?: string; body?: string } | undefined
  >(undefined);
  const [modalState, setModalState] = useState<{
    open: boolean;
    packageName: string;
    isFreeAudit: boolean;
  }>({
    open: false,
    packageName: 'Free Store & SEO Audit',
    isFreeAudit: true,
  });

  const openGmailCompose = (prefill: { to?: string; subject?: string; body?: string }) => {
    setGmailPrefill(prefill);
    navigateTo('contact');
    setTimeout(() => {
      document.getElementById('gmail-hub')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }, 120);
  };

  useEffect(() => {
    const onHashChange = () => setPage(getInitialRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (target: PageRoute) => {
    setPage(target);
    setMobileMenuOpen(false);
    window.location.hash = target === 'home' ? '/' : `/${target}`;
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const openAuditModal = (packageName = 'Free Store & SEO Audit', isFreeAudit = true) => {
    setModalState({ open: true, packageName, isFreeAudit });
    setMobileMenuOpen(false);
  };

  const activeService = SERVICES.find((s) => s.id === activeServiceId) ?? SERVICES[0];

  return (
    <div className="relative min-h-screen bg-[#120d1a] text-[#f3eff9]">
      <div className="noise-overlay" aria-hidden="true" />
      <ScrollExperience />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#b9f34c] focus:px-4 focus:py-2.5 focus:text-xs focus:font-semibold focus:text-[#120d1a]"
      >
        Skip to content
      </a>

      {/* Clean 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-[#d6c6f0]/12 bg-[#120d1a]/88 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
          {/* Zone 1: Single-line Brand Wordmark with Original Logo Mark */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9b6bff]"
          >
            {!logoBroken && (
              <span className="grid size-8 place-items-center overflow-hidden rounded-lg bg-white ring-1 ring-[#d6c6f0]/25">
                <img
                  src={LOGO_MARK_IMAGE}
                  alt=""
                  width={32}
                  height={26}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoBroken(true)}
                  className="w-6 object-contain"
                />
              </span>
            )}
            <span className="font-serif text-lg font-medium tracking-tight text-[#f3eff9]">
              Rabiu <span className="italic text-[#b9f34c]">Yustech</span>
            </span>
          </button>

          {/* Zone 2: Single-Line Navigation Links */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
            {NAV_ITEMS.map((link) => {
              const active = page === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => navigateTo(link.id)}
                  className={`whitespace-nowrap shrink-0 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9b6bff] ${
                    active
                      ? 'text-[#b9f34c] underline decoration-[#b9f34c] underline-offset-8'
                      : 'text-[#b5abc7] hover:text-[#f3eff9] hover:underline hover:decoration-[#9b6bff] hover:underline-offset-8'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Drawer Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openAuditModal('Free Store & SEO Audit', true)}
              className="whitespace-nowrap shrink-0 rounded-lg bg-[#b9f34c] px-4 py-2 text-xs font-semibold text-[#120d1a] transition-colors duration-150 hover:bg-[#caef75] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b9f34c]"
            >
              Free Store Audit
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex size-10 items-center justify-center rounded-lg border border-[#d6c6f0]/15 text-[#f3eff9] lg:hidden"
            >
              {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[#d6c6f0]/12 bg-[#120d1a] px-5 py-4 lg:hidden"
          >
            <div className="flex flex-col gap-2">
              {[{ id: 'home' as PageRoute, label: 'Home' }, ...NAV_ITEMS, { id: 'contact' as PageRoute, label: 'Contact' }].map(
                (link) => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => navigateTo(link.id)}
                    className={`py-2 text-left text-sm font-medium ${
                      page === link.id ? 'text-[#b9f34c]' : 'text-[#e6ddf4] hover:text-[#b9f34c]'
                    }`}
                  >
                    {link.label}
                  </button>
                )
              )}
            </div>
          </nav>
        )}
      </header>

      <main id="main">
        <div key={page} className="transition-opacity duration-200">
          {page === 'home' && (
            <>
              {/* Hero Section */}
              <section id="top" className="relative overflow-hidden pb-14 pt-8 sm:pb-20 sm:pt-12">
                <HeroNetworkSlot />

                  <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
                    <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
                      <div className="flex flex-col justify-center lg:col-span-7">
                        <div className="mb-4 inline-block border-b border-[#d6c6f0]/20 pb-3">
                          <h2 className="font-serif text-lg sm:text-2xl font-semibold tracking-tight text-[#f3eff9]">
                            Rabiu Yusuf{' '}
                            <span className="text-[#9b6bff]" aria-hidden="true">
                              ·
                            </span>{' '}
                            <span className="italic font-medium text-[#b9f34c]">
                              Independent eCommerce Growth Specialist
                            </span>
                          </h2>
                        </div>

                        <HeadingWithAccent
                          as="h1"
                          prefix="Turning Quiet Stores Into "
                          accent="Category Leaders."
                          className="text-[#f3eff9]"
                        />

                        <p className="mt-6 max-w-xl text-[16px] sm:text-[17px] leading-[1.7] text-[#b5abc7]">
                          I help Shopify and DTC store owners climb from page-five invisibility to
                          top-three Google rankings, turn zero-conversion social channels into
                          massive store sales, and remove checkout friction—starting with a
                          completely <span className="font-semibold text-[#b9f34c]">free store audit</span>.
                        </p>

                        <div className="mt-8 flex flex-wrap items-center gap-4">
                          <button
                            type="button"
                            onClick={() => openAuditModal('Free Store & SEO Audit', true)}
                            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-lg bg-[#b9f34c] px-6 py-3.5 text-sm font-semibold text-[#120d1a] transition-colors duration-150 hover:bg-[#caef75] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b9f34c]"
                          >
                            <span>Claim Free Store Audit</span>
                            <ArrowRight className="size-4" aria-hidden="true" />
                          </button>

                          <button
                            type="button"
                            onClick={() => navigateTo('work')}
                            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-[#d6c6f0]/20 bg-[#1a1325]/60 px-5 py-3.5 text-sm font-medium text-[#f3eff9] transition-colors duration-150 hover:border-[#9b6bff] hover:text-[#b9f34c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9b6bff]"
                          >
                            <span>See SEO &amp; Sales Proof</span>
                            <ArrowUpRight className="size-4" aria-hidden="true" />
                          </button>
                        </div>

                        <p className="mt-5 text-xs text-[#847899]">
                          48-hour diagnostic PDF &amp; action plan · Zero upfront fee · Direct specialist execution
                        </p>
                      </div>

                      {/* Right Column: Circular Rabiu Yusuf Portrait Frame with Edge Pro Badge */}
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
                                  src={PORTRAIT_IMAGE}
                                  alt="Rabiu Yusuf — Pro eCommerce Growth Specialist"
                                  width={680}
                                  height={744}
                                  loading="eager"
                                  decoding="sync"
                                  fetchPriority="high"
                                  onError={() => setPortraitBroken(true)}
                                  className="h-full w-full object-cover object-top"
                                />
                              ) : (
                                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#231936] to-[#120d1a] p-6 text-center">
                                  <span className="eyebrow text-[#b9f34c]">Rabiu Yustech</span>
                                  <p className="mt-2 font-serif text-xl text-[#f3eff9]">
                                    Discover · Rank · Convert
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="mt-5 text-center">
                          <p className="font-serif text-lg text-[#f3eff9]">
                            Rabiu Yusuf — eCommerce Growth Specialist
                          </p>
                          <p className="mt-1 text-xs font-medium text-[#b9f34c]">
                            SEO &amp; GEO · Social Commerce · Shopify CRO
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Full-Width 4-Column KPI Strip */}
                    <div className="mt-12 grid grid-cols-1 gap-4 border-t border-[#d6c6f0]/18 pt-8 sm:grid-cols-2 lg:grid-cols-4">
                      {TRUST_STATS.map((stat) => (
                        <div
                          key={stat.id}
                          className="rounded-lg border border-[#d6c6f0]/20 bg-[#171022]/90 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors hover:border-[#9b6bff]/55"
                        >
                          <p className="text-3xl font-bold tracking-tight text-[#b9f34c]">
                            {stat.id === 'audit' ? (
                              <span className="tabular-nums">Free</span>
                            ) : (
                              <CountUp
                                target={stat.value}
                                prefix={stat.prefix}
                                suffix={stat.suffix}
                                decimals={stat.decimals ?? 0}
                              />
                            )}
                          </p>
                          <p className="mt-2 text-sm font-semibold text-[#f3eff9]">{stat.label}</p>
                          <p className="mt-1 text-xs leading-relaxed text-[#b5abc7]">{stat.sub}</p>
                        </div>
                      ))}
                    </div>

                    {/* Clean Mouse Scroll Cue */}
                    <div className="mt-10 flex justify-center sm:justify-start">
                      <button
                        type="button"
                        onClick={() =>
                          document
                            .getElementById('results')
                            ?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
                        }
                        className="group inline-flex cursor-pointer items-center gap-3 text-xs font-medium uppercase tracking-[0.18em] text-[#b5abc7] transition-colors hover:text-[#b9f34c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b9f34c]"
                      >
                        <span
                          aria-hidden="true"
                          className="flex h-7 w-4 justify-center rounded-full border border-[#d6c6f0]/40 pt-1.5 transition-colors group-hover:border-[#b9f34c]"
                        >
                          <span className="animate-scroll-wheel h-1.5 w-0.5 rounded-full bg-[#b9f34c]" />
                        </span>
                        <span>Scroll to explore</span>
                      </button>
                    </div>
                  </div>
                </section>

                {/* Continuous Marquee Ribbon */}
                <div className="marquee-wrapper overflow-hidden border-y border-[#d6c6f0]/12 bg-[#171022] py-4">
                  <div className="animate-marquee flex items-center gap-8 text-xs font-medium uppercase tracking-[0.18em] text-[#b5abc7]">
                    {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                      <span key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
                        <span>{item}</span>
                        <span className="text-[#b9f34c]" aria-hidden="true">
                          ·
                        </span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Section 01: SEO Low-to-High & Social Zero-to-Sales Case Studies */}
                <Suspense fallback={<section id="results" className="py-14 sm:py-20" aria-busy="true" />}>
                  <TransformationSection
                    onRequestAudit={(prefill) => openAuditModal(prefill || 'Free Store & SEO Audit', true)}
                  />
                </Suspense>

                {/* Selected Store Work — Lavender Paper Contrast Band */}
                <section id="work" className="below-fold-section bg-[#faf9fc] py-14 text-[#191422] sm:py-20">
                  <div className="mx-auto max-w-6xl px-5 sm:px-8">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                      <SectionMarker
                        eyebrowLabel="Selected Storefronts"
                        titlePrefix="Six Stores. Six Industries. "
                        titleAccent="One Growth Lens."
                        intro="Experience spanning swimwear, ceremony apparel, landscaping supplies, automotive detailing, high-ticket safes, and eco-conscious home care."
                        lightMode
                      />
                      <button
                        type="button"
                        onClick={() => navigateTo('work')}
                        className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 self-start rounded-lg border border-[#191422]/20 px-4 py-2.5 text-xs font-semibold text-[#191422] transition-colors hover:border-[#6d28d9] hover:text-[#6d28d9] sm:self-end"
                      >
                        <span>View Full Portfolio Page</span>
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-8 sm:mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                      {INDUSTRY_PROJECTS.map((project) => (
                        <div key={project.id}>
                          <TiltCard
                            lightMode
                            maxTilt={4}
                            glowColor="rgba(109, 40, 217, 0.1)"
                            className="h-full p-6 transition-shadow hover:shadow-lg"
                          >
                            <button
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              className="flex h-full w-full cursor-pointer flex-col justify-between text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6d28d9]"
                            >
                              <div>
                                <div className="flex items-center justify-between text-xs text-[#5d536b]">
                                  <span className="tabular-nums font-semibold text-[#6d28d9]">
                                    {project.number} · {project.industry}
                                  </span>
                                  <ArrowUpRight className="size-4 text-[#5d536b]" aria-hidden="true" />
                                </div>

                                <h3 className="display-h3 mt-3 text-[#191422]">{project.name}</h3>
                                <p className="mt-1 font-mono text-xs text-[#5d536b]">{project.domain}</p>
                                <p className="mt-3 text-sm leading-relaxed text-[#5d536b]">
                                  {project.summary}
                                </p>
                              </div>

                              <div className="mt-6 border-t border-[#191422]/10 pt-4">
                                <p className="text-xs font-medium text-[#191422]">
                                  {project.focusAreas.join(' · ')}
                                </p>
                              </div>
                            </button>
                          </TiltCard>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Interactive Capabilities & 7 Growth Disciplines */}
                <section id="services" className="below-fold-section relative py-14 sm:py-20">
                  <div className="mx-auto max-w-6xl px-5 sm:px-8">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                      <SectionMarker
                        eyebrowLabel="Core Capabilities"
                        titlePrefix="Seven Connected Levers for "
                        titleAccent="Store Revenue"
                        titleSuffix="."
                        intro="Instead of treating SEO, social ads, storefront design, and email retention as disconnected tasks, every discipline reinforces the next."
                      />
                      <button
                        type="button"
                        onClick={() => navigateTo('services')}
                        className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 self-start rounded-lg border border-[#d6c6f0]/20 px-4 py-2.5 text-xs font-semibold text-[#f3eff9] transition-colors hover:border-[#9b6bff] hover:text-[#b9f34c] sm:self-end"
                      >
                        <span>All Services in Detail</span>
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-8 sm:mt-10 grid gap-8 lg:grid-cols-12">
                      <div className="space-y-4 lg:col-span-5">
                        <div className="space-y-2" role="tablist" aria-label="Growth disciplines">
                          {SERVICES.map((svc) => {
                            const isActive = svc.id === activeService.id;
                            return (
                              <button
                                key={svc.id}
                                id={`service-tab-${svc.id}`}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                aria-controls="service-tabpanel"
                                onClick={() => setActiveServiceId(svc.id)}
                                className={`flex w-full items-center justify-between gap-4 rounded-xl border px-4 py-3.5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9b6bff] ${
                                  isActive
                                    ? 'border-[#9b6bff]/60 bg-[#1e1530] text-[#f3eff9]'
                                    : 'border-[#d6c6f0]/10 bg-[#1a1325]/60 text-[#b5abc7] hover:border-[#9b6bff]/40 hover:text-[#f3eff9]'
                                }`}
                              >
                                <div className="flex min-w-0 items-center gap-3">
                                  <span className="tabular-nums text-xs font-semibold text-[#b9f34c]">
                                    {svc.number}
                                  </span>
                                  <span className="truncate text-sm font-medium">
                                    {svc.titlePrefix}
                                    {svc.titleAccent}
                                  </span>
                                </div>
                                <ChevronRight
                                  className={`size-4 shrink-0 transition-transform ${
                                    isActive ? 'translate-x-0.5 text-[#b9f34c]' : 'text-[#847899]'
                                  }`}
                                  aria-hidden="true"
                                />
                              </button>
                            );
                          })}
                        </div>

                        <div className="overflow-hidden rounded-2xl border border-[#d6c6f0]/18 bg-[#171022]/92 p-4">
                          <div className="flex items-center justify-between text-xs text-[#b5abc7]">
                            <span className="eyebrow text-[#b9f34c]">Connected Commerce Core</span>
                            <span className="tabular-nums text-[#847899]">Interactive 3D · Move pointer</span>
                          </div>
                          <div className="mt-2 h-56 w-full cursor-grab active:cursor-grabbing">
                            <CrystalGrowthOrbSlot />
                          </div>
                        </div>
                      </div>

                      <div
                        id="service-tabpanel"
                        role="tabpanel"
                        aria-labelledby={`service-tab-${activeService.id}`}
                        className="lg:col-span-7"
                      >
                        <TiltCard maxTilt={2.5} className="h-full p-7 sm:p-9">
                          <div className="flex h-full flex-col justify-between">
                            <div>
                              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#b5abc7]">
                                <span className="tabular-nums text-[#9b6bff]">
                                  Discipline {activeService.number} of 07
                                </span>
                                <span className="tabular-nums text-[#b9f34c]">
                                  Typical timeline: {activeService.typicalTimeline}
                                </span>
                              </div>

                              <h3 className="display-h2 mt-4 text-[#f3eff9]">
                                {activeService.titlePrefix}
                                <em className="italic font-normal text-[#b9f34c]">
                                  {activeService.titleAccent}
                                </em>
                              </h3>

                              <p className="mt-4 text-base leading-[1.7] text-[#e6ddf4]">
                                {activeService.summary}
                              </p>

                              <div className="mt-6 rounded-xl border border-[#d6c6f0]/10 bg-[#120d1a] p-4">
                                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9b6bff]">
                                  Business Value
                                </p>
                                <p className="mt-1.5 text-sm text-[#b5abc7]">{activeService.businessValue}</p>
                              </div>

                              <div className="mt-6">
                                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b5abc7]">
                                  Included Deliverables
                                </p>
                                <ul className="mt-3 space-y-2.5">
                                  {activeService.deliverables.map((d) => (
                                    <li key={d} className="flex items-start gap-2.5 text-sm text-[#e6ddf4]">
                                      <Check className="mt-1 size-3.5 shrink-0 text-[#b9f34c]" aria-hidden="true" />
                                      <span>{d}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>

                            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#d6c6f0]/10 pt-6">
                              <button
                                type="button"
                                onClick={() =>
                                  openAuditModal(
                                    `${activeService.titlePrefix}${activeService.titleAccent}`,
                                    false
                                  )
                                }
                                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#b9f34c] px-5 py-2.5 text-xs font-semibold text-[#120d1a] transition-colors hover:bg-[#caef75]"
                              >
                                <span>Discuss Your Store</span>
                                <ArrowRight className="size-3.5" aria-hidden="true" />
                              </button>

                              <button
                                type="button"
                                onClick={() => openAuditModal('Free Store & SEO Audit', true)}
                                className="whitespace-nowrap shrink-0 text-xs font-medium text-[#b5abc7] underline decoration-[#d6c6f0]/25 underline-offset-4 hover:text-[#b9f34c] hover:decoration-[#b9f34c]"
                              >
                                Request free audit for this area
                              </button>
                            </div>
                          </div>
                        </TiltCard>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Section 04: Interactive 2-Tap Package Finder & Free Audit Pricing */}
                <Suspense fallback={<section id="packages" className="py-14 sm:py-20" aria-busy="true" />}>
                  <PackageFinder onSelectPackage={(pkgName, isFree) => openAuditModal(pkgName, isFree)} />
                </Suspense>

                {/* Verified Client Reviews & 6-Step Growth Process */}
                <section id="reviews" className="below-fold-section bg-[#faf9fc] py-14 text-[#191422] sm:py-20">
                  <div className="mx-auto max-w-6xl px-5 sm:px-8">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                      <SectionMarker
                        eyebrowLabel="Verified Client Proof"
                        titlePrefix="5.0 Stars From Real Paid Orders Across "
                        titleAccent="Four Countries"
                        titleSuffix="."
                        intro="Every testimonial below comes from verified completed orders on Fiverr from store founders in the United States, Germany, the United Kingdom, and Jordan."
                        lightMode
                      />
                      <button
                        type="button"
                        onClick={() => navigateTo('reviews')}
                        className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 self-start rounded-lg border border-[#191422]/20 px-4 py-2.5 text-xs font-semibold text-[#191422] transition-colors hover:border-[#6d28d9] hover:text-[#6d28d9] sm:self-end"
                      >
                        <span>All Reviews &amp; Submit</span>
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-8 sm:mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                      {CLIENT_REVIEWS.slice(0, 6).map((review) => (
                        <TiltCard
                          key={review.id}
                          lightMode
                          maxTilt={3}
                          glowColor="rgba(109, 40, 217, 0.1)"
                          className="p-6"
                        >
                          <div className="flex h-full flex-col justify-between">
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <div
                                  role="img"
                                  className="flex items-center gap-1 text-[#6d28d9]"
                                  aria-label="5 out of 5 stars"
                                >
                                  {Array.from({ length: 5 }).map((_, i) => (
                                    <Star key={i} className="size-3.5 fill-current" aria-hidden="true" />
                                  ))}
                                </div>
                                <span className="tabular-nums text-xs text-[#5d536b]">
                                  {review.turnaround}
                                </span>
                              </div>

                              <p className="mt-4 text-sm leading-[1.7] text-[#191422]">
                                “{review.quote}”
                              </p>
                            </div>

                            <div className="mt-6 border-t border-[#191422]/10 pt-4 text-xs text-[#5d536b]">
                              <p className="font-semibold text-[#191422]">
                                {review.handle} · {review.country}
                              </p>
                              <p className="mt-0.5">
                                {review.platform} · {review.orderScope}
                              </p>
                            </div>
                          </div>
                        </TiltCard>
                      ))}
                    </div>

                    {/* Sticky Process Split */}
                    <div className="mt-14 grid gap-10 border-t border-[#191422]/12 pt-14 lg:grid-cols-12">
                      <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
                        <p className="eyebrow text-[#6d28d9]">How We Work</p>
                        <h2 className="display-h2 mt-4 text-[#191422]">
                          From Free Diagnostic to{' '}
                          <em className="italic font-normal text-[#6d28d9]">Compounding Scale.</em>
                        </h2>
                        <p className="mt-4 text-[16px] leading-[1.7] text-[#5d536b]">
                          You never pay for guesswork. We start with a free store &amp; SEO audit, agree on
                          exact deliverables in writing, and verify every metric against your baseline.
                        </p>

                        <button
                          type="button"
                          onClick={() => openAuditModal('Store Growth Discussion', false)}
                          className="mt-7 inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#6d28d9] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#5b21b6]"
                        >
                          <span>Discuss Your Store</span>
                          <ArrowRight className="size-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="space-y-4 lg:col-span-7">
                        {PROCESS_STEPS.map((item) => (
                          <div
                            key={item.step}
                            className="rounded-2xl border border-[#191422]/12 bg-white/90 p-6"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                              <span className="tabular-nums font-semibold text-[#6d28d9]">
                                Step {item.step} · {item.duration}
                              </span>
                              <span className="text-[#5d536b]">{item.guarantee}</span>
                            </div>
                            <h3 className="display-h3 mt-2 text-[#191422]">{item.title}</h3>
                            <p className="mt-2 text-sm leading-relaxed text-[#5d536b]">{item.summary}</p>
                            <p className="mt-3 text-xs font-medium text-[#191422]">
                              Deliverable: {item.deliverable}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>

                {/* Final Conversion CTA Band */}
                <section className="below-fold-section relative overflow-hidden py-16 sm:py-20">
                  <ClosingNetworkSlot />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9b6bff]/50 to-transparent"
                  />
                  <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
                    <p className="eyebrow text-[#9b6bff]">Ready for Clearer Rankings &amp; Higher Sales?</p>
                    <HeadingWithAccent
                      as="h2"
                      prefix="Ready to "
                      accent="Discuss Your Store"
                      suffix=" Today?"
                      className="mt-4 text-[#f3eff9]"
                    />
                    <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-[1.7] text-[#b5abc7]">
                      Send your store URL and biggest growth challenge. Within 48–72 hours you will
                      receive a clear, prioritized SEO, social tracking, and conversion roadmap—with
                      an optional free diagnostic.
                    </p>

                    <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                      <button
                        type="button"
                        onClick={() => openAuditModal('Store Growth Discussion', false)}
                        className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#b9f34c] px-6 py-3.5 text-sm font-semibold text-[#120d1a] transition-colors hover:bg-[#caef75]"
                      >
                        <span>Discuss Your Store</span>
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </button>

                      <a
                        href={CONTACT_LINKS.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-[#d6c6f0]/20 px-6 py-3.5 text-sm font-medium text-[#f3eff9] transition-colors hover:border-[#9b6bff] hover:text-[#b9f34c]"
                      >
                        <MessageCircle className="size-4" aria-hidden="true" />
                        <span>Message on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </section>
              </>
            )}

            {page !== 'home' && (
              <Suspense fallback={<div className="mx-auto min-h-[60vh] max-w-6xl px-5 py-20 sm:px-8" aria-busy="true" />}>
                {page === 'work' && (
                  <WorkPage
                    onOpenAudit={openAuditModal}
                    onSelectProject={(project) => setSelectedProject(project)}
                  />
                )}

                {page === 'services' && <ServicesPage onOpenAudit={openAuditModal} />}

                {page === 'packages' && <PackagesPage onOpenAudit={openAuditModal} />}

                {page === 'about' && <AboutPage onOpenAudit={openAuditModal} />}

                {page === 'reviews' && <ReviewsPage />}

                {page === 'faq' && <FaqPage onOpenAudit={openAuditModal} />}

                {page === 'contact' && (
                  <ContactPage
                    initialGmailCompose={gmailPrefill}
                    onOpenLiveChat={() => setLiveChatOpen(true)}
                  />
                )}
              </Suspense>
            )}
          </div>
      </main>

      {/* Quiet Editorial Footer with All Site Pages */}
      <footer className="below-fold-section border-t border-[#d6c6f0]/12 bg-[#120d1a] py-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-start md:justify-between">
          <div>
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="flex items-center gap-2.5 text-left"
            >
              {!logoBroken && (
                <span className="grid size-8 place-items-center overflow-hidden rounded-lg bg-white ring-1 ring-[#d6c6f0]/25">
                  <img
                    src={LOGO_MARK_IMAGE}
                    alt=""
                    width={32}
                    height={26}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-6 object-contain"
                  />
                </span>
              )}
              <span className="font-serif text-lg font-medium text-[#f3eff9]">
                Rabiu <span className="italic text-[#b9f34c]">Yustech</span>
              </span>
            </button>
            <p className="mt-2.5 max-w-sm text-xs leading-relaxed text-[#847899]">
              Independent eCommerce growth specialist helping store owners improve discoverability,
              shopping experience, social revenue, and customer retention.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#b5abc7]">
              {[
                { id: 'home' as PageRoute, label: 'Home' },
                { id: 'work' as PageRoute, label: 'Work' },
                { id: 'services' as PageRoute, label: 'Services' },
                { id: 'packages' as PageRoute, label: 'Packages' },
                { id: 'about' as PageRoute, label: 'About' },
                { id: 'reviews' as PageRoute, label: 'Reviews' },
                { id: 'faq' as PageRoute, label: 'FAQ' },
                { id: 'contact' as PageRoute, label: 'Contact' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`hover:text-[#b9f34c] ${page === item.id ? 'text-[#b9f34c]' : ''}`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <SocialIconRow compact />
          </div>
        </div>

        <div className="mx-auto mt-8 flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-[#d6c6f0]/8 px-5 pt-6 text-[11px] text-[#847899] sm:px-8">
          <p>© {new Date().getFullYear()} Rabiu Yustech. All rights reserved.</p>
          <p>No payment is collected on this site · Final project quotes confirmed in writing</p>
        </div>
      </footer>

      {modalState.open && (
        <Suspense fallback={null}>
          <AuditModal
            isOpen={modalState.open}
            onClose={() => setModalState((prev) => ({ ...prev, open: false }))}
            initialPackage={modalState.packageName}
            initialIsFreeAudit={modalState.isFreeAudit}
            onSendViaGmail={openGmailCompose}
            onOpenLiveChat={() => setLiveChatOpen(true)}
          />
        </Suspense>
      )}

      {selectedProject && (
        <Suspense fallback={null}>
          <ProjectDetailModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onRequestAudit={(prefill) => openAuditModal(prefill, true)}
          />
        </Suspense>
      )}

      {liveChatOpen && (
        <Suspense fallback={null}>
          <LiveChatWidget
            isOpen={liveChatOpen}
            onClose={() => setLiveChatOpen(false)}
            onOpenGmailCompose={openGmailCompose}
          />
        </Suspense>
      )}

      <button
        type="button"
        onClick={() => setLiveChatOpen((prev) => !prev)}
        aria-expanded={liveChatOpen}
        aria-label={liveChatOpen ? 'Close live chat' : 'Open live chat or WhatsApp'}
        className="group fixed bottom-4 right-4 z-[60] inline-flex items-center gap-2.5 rounded-full border border-[#b9f34c]/70 bg-[#120d1a] px-4 py-3 text-xs font-semibold text-[#f3eff9] shadow-[0_14px_34px_rgba(0,0,0,0.65)] transition-colors hover:border-[#b9f34c] hover:bg-[#b9f34c] hover:text-[#120d1a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b9f34c] sm:bottom-6 sm:right-6"
      >
        <span className="relative flex size-2.5" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#b9f34c] opacity-75" />
          <span className="relative inline-flex size-2.5 rounded-full bg-[#b9f34c]" />
        </span>
        <MessageSquare className="size-4 text-[#b9f34c] group-hover:text-current" aria-hidden="true" />
        <span>{liveChatOpen ? 'Close Chat' : 'Live Chat · WhatsApp'}</span>
      </button>
    </div>
  );
}
