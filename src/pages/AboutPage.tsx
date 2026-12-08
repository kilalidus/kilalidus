import {
  BRAND_ASSETS,
  ENGINEERING_PRINCIPLES,
  NavigationContext,
  PageId,
} from '../data/kilalidusData';
import { MaterialIcon } from '../components/MaterialIcon';
import { ResilientImage } from '../components/ResilientImage';
import { ScrollReveal } from '../components/ScrollReveal';

interface AboutPageProps {
  onNavigate: (page: PageId, context?: NavigationContext) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <>
      {/* Story Hero */}
      <section className="py-12 md:py-section-lg bg-transparent border-b border-light-outline-variant dark:border-dark-outline-variant/75">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <ScrollReveal direction="up" delay={40} duration={950} distance={20} immediate>
              <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary">
                Build • Develop • Innovate
              </span>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={140} duration={1100} distance={28} immediate>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-white text-balance">
                Senior full-stack engineering, without the agency layers.
              </h1>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={240} duration={1100} distance={24} immediate>
              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty max-w-prose">
                Kilalidus was founded on a straightforward premise: software projects succeed when the engineers architecting the database and writing the frontend are directly aligned with your business goals.
              </p>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={340} duration={1100} distance={20} immediate>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty max-w-prose">
                Instead of handing your roadmap to junior account managers, you work directly with senior full-stack builders who care about clean code, fast load times, and long-term maintainability.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal
            direction="left"
            delay={220}
            duration={1200}
            distance={36}
            immediate
            className="lg:col-span-5"
          >
            <div className="luxury-card luxury-hairline-top p-8 rounded-xl flex flex-col items-center text-center gap-4">
              <ResilientImage
                src={BRAND_ASSETS.brandEmblem}
                alt="Kilalidus emblem"
                className="h-24 md:h-28 w-auto object-contain"
                fallbackLabel="KILALIDUS"
                fallbackIcon="deployed_code"
              />
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-white">
                Kilalidus
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Full-Stack Web &amp; Software Engineering Studio
              </p>
              <div className="w-full pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant/75 grid grid-cols-2 gap-4 text-left">
                <div>
                  <span className="font-headline text-headline-md text-light-primary dark:text-dark-primary tabular-nums">
                    6+ yrs
                  </span>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Production delivery
                  </p>
                </div>
                <div>
                  <span className="font-headline text-headline-md text-light-primary dark:text-dark-primary tabular-nums">
                    100%
                  </span>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Code ownership
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Engineering Principles */}
      <section className="py-12 md:py-section-lg bg-light-surface-container-low/75 dark:bg-dark-surface-container-low/75 backdrop-blur-[2px]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-8">
          <ScrollReveal direction="up" duration={1050} distance={26}>
            <div className="flex flex-col gap-2 max-w-2xl">
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface dark:text-white">
                How we approach every codebase
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Three non-negotiable standards that guide our architecture and delivery.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {ENGINEERING_PRINCIPLES.map((principle, idx) => (
              <ScrollReveal
                key={principle.title}
                direction="up"
                delay={idx * 140}
                duration={1150}
                distance={32}
                className="h-full"
              >
                <article className="luxury-card h-full p-6 rounded-lg flex flex-col gap-3">
                  <MaterialIcon
                    name={principle.icon}
                    className="text-headline-md text-light-primary dark:text-dark-primary"
                  />
                  <h3 className="font-headline text-title-lg text-light-on-surface dark:text-white">
                    {principle.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {principle.description}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-12 md:py-section-md bg-transparent">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <ScrollReveal direction="scale" duration={1200}>
            <div className="luxury-monolith luxury-hairline-top rounded-xl text-light-inverse-on-surface p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex flex-col gap-2 max-w-xl">
                <h2 className="font-headline text-headline-lg text-light-inverse-on-surface">
                  Let&apos;s talk through your technical roadmap.
                </h2>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  Book a 30-minute discovery call or send over your project brief for a scoped estimate.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('contact', { goal: 'call' })}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change ease-state-change shrink-0 whitespace-nowrap cursor-pointer"
              >
                <span>Start a Conversation</span>
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
