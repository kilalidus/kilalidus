import {
  CASE_STUDIES,
  HOME_CAPABILITIES,
  NavigationContext,
  PROOF_METRICS,
  PageId,
} from '../data/kilalidusData';
import { DeviceShowcase } from '../components/DeviceShowcase';
import { LuxuryHeroShowcase } from '../components/LuxuryHeroShowcase';
import { MaterialIcon } from '../components/MaterialIcon';
import { ResilientImage } from '../components/ResilientImage';
import { ScrollReveal } from '../components/ScrollReveal';

interface HomePageProps {
  onNavigate: (page: PageId, context?: NavigationContext) => void;
  isDark: boolean;
}

export function HomePage({ onNavigate, isDark }: HomePageProps) {
  return (
    <>
      {/* Luxury Architectural Hero Section */}
      <section className="py-12 md:py-20 lg:py-24 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center items-start gap-6">
            <ScrollReveal direction="up" delay={40} duration={950} distance={20} immediate>
              <div className="flex items-center gap-3 text-light-on-surface-variant dark:text-dark-on-surface-variant font-mono text-mono-sm">
                <span className="w-8 h-px bg-brand-amber" aria-hidden="true" />
                <span className="text-light-primary dark:text-dark-primary font-semibold">
                  Q1 Availability
                </span>
                <span aria-hidden="true" className="text-light-outline-variant dark:text-dark-outline">
                  ·
                </span>
                <span>Senior Full-Stack Studio</span>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={140} duration={1100} distance={28} immediate>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-brand-navy dark:text-white text-balance">
                Full-stack software &amp; web systems{' '}
                <span className="bg-gradient-to-r from-brand-navy via-light-primary to-light-secondary dark:from-white dark:via-dark-primary dark:to-brand-amber bg-clip-text text-transparent">
                  engineered to scale.
                </span>
              </h1>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={240} duration={1100} distance={24} immediate>
              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty max-w-prose">
                Kilalidus partners with founders and product teams to architect, craft, and launch fast, resilient web applications, SaaS platforms, and cloud APIs—with direct principal engineering and zero agency overhead.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={340} duration={1100} distance={20} immediate>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact', { goal: 'call' })}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded bg-brand-navy dark:bg-light-secondary-container text-white dark:text-light-on-secondary-container font-label text-label-lg shadow-[0_12px_28px_-12px_rgba(10,26,68,0.65)] transition-all duration-state-change ease-state-change hover:bg-light-primary dark:hover:opacity-95 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary focus-visible:ring-offset-2 dark:focus-visible:ring-offset-dark-surface whitespace-nowrap cursor-pointer"
                >
                  <MaterialIcon
                    name="calendar_today"
                    className="text-title-md text-brand-amber dark:text-light-on-secondary-container"
                  />
                  <span>Book a Discovery Call</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('work')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded border border-light-outline-variant dark:border-dark-outline bg-light-surface-container-lowest/90 dark:bg-dark-surface-container/80 backdrop-blur-sm text-brand-navy dark:text-dark-on-surface font-label text-label-lg transition-all duration-state-change ease-state-change hover:border-light-primary dark:hover:border-dark-primary hover:bg-light-surface-container-lowest dark:hover:bg-dark-surface-container-high hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary focus-visible:ring-offset-2 dark:focus-visible:ring-offset-dark-surface whitespace-nowrap cursor-pointer"
                >
                  <span>Explore Case Studies</span>
                  <MaterialIcon
                    name="arrow_forward"
                    className="text-title-md text-light-primary dark:text-dark-primary"
                  />
                </button>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal
            direction="left"
            delay={200}
            duration={1250}
            distance={36}
            immediate
            className="lg:col-span-7 flex"
          >
            <LuxuryHeroShowcase />
          </ScrollReveal>
        </div>
      </section>

      {/* Architectural Engineering Proof Strip */}
      <section className="py-10 md:py-12 bg-light-surface-container-low/75 dark:bg-dark-surface-container-low/80 backdrop-blur-md border-y border-light-outline-variant/80 dark:border-dark-outline-variant/75">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-light-outline-variant/70 dark:lg:divide-dark-outline-variant/70">
          {PROOF_METRICS.map((metric, idx) => {
            const valueColor =
              metric.tone === 'primary'
                ? 'text-light-primary dark:text-dark-primary'
                : metric.tone === 'secondary'
                  ? 'text-light-secondary dark:text-brand-amber'
                  : 'text-brand-navy dark:text-white';

            return (
              <ScrollReveal
                key={metric.label}
                direction="up"
                delay={idx * 110}
                duration={1000}
                distance={24}
                className={idx === 0 ? 'lg:pr-8' : 'lg:px-8'}
              >
                <div className="flex flex-col gap-1.5">
                  <span
                    className={`font-display text-display-md-mobile md:text-display-md ${valueColor} tabular-nums`}
                  >
                    {metric.value}
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {metric.label}
                  </span>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-12">
          <ScrollReveal direction="up" duration={1050} distance={26}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex flex-col gap-2.5 max-w-2xl">
                <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                  Core Disciplines · End-to-End Architecture
                </span>
                <h2 className="font-display text-display-md-mobile md:text-display-md text-brand-navy dark:text-white text-balance">
                  End-to-end engineering capabilities
                </h2>
                <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  From greenfield SaaS architecture to high-converting company websites, every layer is crafted for longevity, precision, and speed.
                </p>
              </div>
              <a
                href="/services"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('services');
                }}
                className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline shrink-0"
              >
                <span>View All Services</span>
                <MaterialIcon name="arrow_forward" className="text-title-md" />
              </a>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {HOME_CAPABILITIES.map((cap, idx) => (
              <ScrollReveal
                key={cap.id}
                direction="up"
                delay={idx * 120}
                duration={1100}
                distance={32}
                className="h-full"
              >
                <article className="luxury-card luxury-hairline-top h-full flex flex-col gap-5 p-7 rounded-lg">
                  <header className="flex items-start justify-between gap-4">
                    <div className="flex flex-col gap-1.5">
                      <span className="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary tabular-nums">
                        {String(idx + 1).padStart(2, '0')}. {cap.stack}
                      </span>
                      <h3 className="font-headline text-headline-sm text-brand-navy dark:text-white">
                        {cap.title}
                      </h3>
                    </div>
                    <MaterialIcon
                      name={cap.icon}
                      className="text-headline-md text-light-primary dark:text-dark-primary shrink-0"
                    />
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {cap.description}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="py-14 md:py-20 bg-light-surface-container-low/75 dark:bg-dark-surface-container-low/75 backdrop-blur-[2px] border-t border-light-outline-variant/80 dark:border-dark-outline-variant/75">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-12">
          <ScrollReveal direction="up" duration={1050} distance={26}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex flex-col gap-2.5 max-w-2xl">
                <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                  Shipped Systems · Verified Production Metrics
                </span>
                <h2 className="font-display text-display-md-mobile md:text-display-md text-brand-navy dark:text-white text-balance">
                  Selected engineering work
                </h2>
                <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  Measurable outcomes from recent full-stack builds and architecture overhauls.
                </p>
              </div>
              <a
                href="/work"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('work');
                }}
                className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline shrink-0"
              >
                <span>Browse All Case Studies</span>
                <MaterialIcon name="arrow_forward" className="text-title-md" />
              </a>
            </div>
          </ScrollReveal>

          {/* Flagship Live Device Showcases (Full-Width Responsive Laptop + Phone) */}
          <div className="flex flex-col gap-8">
            {CASE_STUDIES.filter((c) => c.laptopImage && c.phoneImage).map((flagship, fIdx) => (
              <ScrollReveal key={flagship.id} direction="up" delay={fIdx * 100} duration={1150} distance={32}>
                <article className="luxury-card luxury-hairline-top rounded-xl p-5 sm:p-7 lg:p-8 flex flex-col gap-6">
                  {/* Editorial Project Header Row */}
                  <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
                    <div className="flex flex-col gap-2 max-w-3xl">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="font-mono text-mono-sm text-light-secondary dark:text-brand-amber">
                          Featured Live Build · {flagship.shippedPeriod}
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-light-outline-variant dark:text-dark-outline"
                        >
                          ·
                        </span>
                        <span className="font-mono text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {flagship.scaleBadge}
                        </span>
                      </div>

                      <h3 className="font-headline text-headline-md md:text-headline-lg text-brand-navy dark:text-white text-balance">
                        {flagship.title}
                      </h3>

                      <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                        {flagship.fullSummary}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 shrink-0">
                      {flagship.liveUrl && (
                        <a
                          href={flagship.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-brand-navy dark:bg-light-secondary-container text-white dark:text-light-on-secondary-container font-label text-label-lg hover:bg-light-primary dark:hover:opacity-90 transition-colors duration-state-change whitespace-nowrap"
                        >
                          <span>Visit Live Site</span>
                          <MaterialIcon name="open_in_new" className="text-title-md" />
                        </a>
                      )}
                      <a
                        href="/work"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('work', { highlightCaseId: flagship.id });
                        }}
                        className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline whitespace-nowrap"
                      >
                        <span>Inspect Case Study</span>
                        <MaterialIcon name="arrow_forward" className="text-title-md" />
                      </a>
                    </div>
                  </div>

                  {/* Full-Width Responsive Laptop + Phone Stage */}
                  <DeviceShowcase
                    laptopImage={flagship.laptopImage!}
                    phoneImage={flagship.phoneImage!}
                    laptopImageLight={flagship.laptopImageLight}
                    phoneImageLight={flagship.phoneImageLight}
                    title={flagship.title}
                    liveUrl={flagship.liveUrl}
                    isDark={isDark}
                  />

                  {/* Tech Stack & Metric Strip */}
                  <div className="pt-4 border-t border-light-outline-variant/80 dark:border-dark-outline-variant/75 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface">
                      {flagship.stack.map((tech, tIdx) => (
                        <span key={tech} className="inline-flex items-center gap-2.5">
                          <span>{tech}</span>
                          {tIdx < flagship.stack.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="text-light-outline-variant dark:text-dark-outline"
                            >
                              /
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums">
                      {flagship.workMetric}
                    </span>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {CASE_STUDIES.filter((study) => !(study.laptopImage && study.phoneImage)).map((study, idx) => (
              <ScrollReveal
                key={study.id}
                direction="up"
                delay={idx * 140}
                duration={1150}
                distance={34}
                className="h-full"
              >
                <article className="group luxury-card h-full flex flex-col justify-between gap-5 p-5 rounded-lg">
                  <div className="flex flex-col gap-4">
                    <div className="overflow-hidden rounded-md border border-light-outline-variant/60 dark:border-dark-outline-variant/70">
                      <ResilientImage
                        src={study.image}
                        alt={study.imageAlt}
                        className="w-full aspect-video object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        fallbackLabel={study.title}
                        fallbackIcon="monitoring"
                      />
                    </div>
                    <header className="flex flex-col gap-1">
                      <p className="font-mono text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                        {study.shippedPeriod} · {study.shortSubtitle}
                      </p>
                      <h3 className="font-headline text-title-lg text-brand-navy dark:text-white">
                        {study.title}
                      </h3>
                    </header>
                    <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                      {study.homeSummary}
                    </p>
                  </div>
                  <footer className="pt-4 border-t border-light-outline-variant/80 dark:border-dark-outline-variant/75 flex items-center justify-between gap-4">
                    <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums">
                      {study.homeMetric}
                    </span>
                    <a
                      href="/work"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('work', { highlightCaseId: study.id });
                      }}
                      className="inline-flex items-center gap-1 font-label text-label-lg text-brand-navy dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors whitespace-nowrap"
                    >
                      <span>Case Study</span>
                      <MaterialIcon
                        name="arrow_forward"
                        className="text-title-md text-light-primary dark:text-dark-primary"
                      />
                    </a>
                  </footer>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Luxury Monolith Conversion CTA Banner */}
      <section className="py-14 md:py-20 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <ScrollReveal direction="scale" duration={1200}>
            <div className="luxury-monolith luxury-hairline-top rounded-xl text-light-inverse-on-surface p-8 md:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="flex flex-col gap-3 max-w-2xl">
                <span className="font-mono text-mono-sm text-brand-amber">
                  Direct Senior Partnership · Transparent Milestones
                </span>
                <h2 className="font-headline text-headline-lg text-light-inverse-on-surface text-balance">
                  Ready to ship your next web platform or software product?
                </h2>
                <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
                  Share your technical scope for a clear estimate, or book a 30-minute engineering discovery call directly.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate('contact', { goal: 'quote' })}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg transition-all duration-state-change ease-state-change hover:opacity-95 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
                >
                  <span>Request a Project Quote</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact', { goal: 'call' })}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded border border-dark-primary/35 text-light-inverse-on-surface font-label text-label-lg hover:bg-white/10 transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer"
                >
                  <span>Book a Discovery Call</span>
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
