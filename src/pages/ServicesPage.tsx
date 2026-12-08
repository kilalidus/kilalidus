import {
  DELIVERY_STEPS,
  ENGINEERING_FAQS,
  NavigationContext,
  PageId,
  SERVICE_PILLARS,
} from '../data/kilalidusData';
import { MaterialIcon } from '../components/MaterialIcon';
import { ScrollReveal } from '../components/ScrollReveal';

interface ServicesPageProps {
  onNavigate: (page: PageId, context?: NavigationContext) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <>
      {/* Page Header */}
      <section className="py-12 md:py-section-md bg-transparent border-b border-light-outline-variant dark:border-dark-outline-variant/75">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col gap-4 max-w-3xl">
            <ScrollReveal direction="up" delay={40} duration={950} distance={20} immediate>
              <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary">
                Engineering Services
              </span>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={140} duration={1100} distance={26} immediate>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-white text-balance">
                Full-cycle software development built for reliability.
              </h1>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={240} duration={1100} distance={22} immediate>
              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                Whether you are launching an MVP, scaling a multi-tenant SaaS product, or modernizing legacy web infrastructure, Kilalidus delivers production-grade code from day one.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 4 Core Service Pillars */}
      <section className="py-12 md:py-section-lg">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {SERVICE_PILLARS.map((service, idx) => (
            <ScrollReveal
              key={service.id}
              direction="up"
              delay={idx * 130}
              duration={1150}
              distance={34}
              className="h-full"
            >
              <article className="luxury-card luxury-hairline-top h-full flex flex-col justify-between gap-6 p-7 rounded-lg">
                <div className="flex flex-col gap-4">
                  <header className="flex items-start justify-between gap-4">
                    <div className="flex flex-col gap-1">
                      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-white">
                        {service.title}
                      </h2>
                      <p className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                        {service.stack}
                      </p>
                    </div>
                    <MaterialIcon
                      name={service.icon}
                      className="text-headline-md text-light-primary dark:text-dark-primary"
                    />
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {service.description}
                  </p>
                  <ul className="flex flex-col gap-2 pt-1">
                    {service.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-center gap-2 text-body-md text-light-on-surface dark:text-dark-on-surface"
                      >
                        <MaterialIcon
                          name="check_circle"
                          className="text-title-md text-light-primary dark:text-dark-primary shrink-0"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <footer className="pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant/75 flex items-center justify-between gap-4">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {service.timeline}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('contact', {
                        goal: 'quote',
                        prefillBudget: service.recommendedBudget,
                        prefillScope: `Interested in ${service.title} (${service.stack}). Looking to scope timeline and deliverables.`,
                      })
                    }
                    className="inline-flex items-center gap-1 font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline whitespace-nowrap cursor-pointer"
                  >
                    <span>Scope This Service</span>
                    <MaterialIcon name="arrow_forward" className="text-title-md" />
                  </button>
                </footer>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Delivery Process */}
      <section className="py-12 md:py-section-lg bg-light-surface-container-low/75 dark:bg-dark-surface-container-low/75 backdrop-blur-[2px] border-y border-light-outline-variant dark:border-dark-outline-variant/75">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-8">
          <ScrollReveal direction="up" duration={1050} distance={26}>
            <div className="flex flex-col gap-2 max-w-2xl">
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface dark:text-white">
                How we deliver
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Predictable milestones, weekly staging demos, and clean handoff.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {DELIVERY_STEPS.map((step, idx) => (
              <ScrollReveal
                key={step.title}
                direction="up"
                delay={idx * 120}
                duration={1100}
                distance={30}
                className="h-full"
              >
                <div className="luxury-card h-full p-6 rounded-lg flex flex-col gap-3">
                  <MaterialIcon
                    name={step.icon}
                    className="text-headline-md text-light-primary dark:text-dark-primary"
                  />
                  <h3 className="font-headline text-title-lg text-light-on-surface dark:text-white">
                    {step.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {step.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="py-12 md:py-section-md">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <ScrollReveal direction="right" delay={60} duration={1150} distance={30} className="h-full">
            <div className="luxury-card h-full p-8 rounded-lg flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <span className="font-label text-label-md text-light-primary dark:text-dark-primary">
                  Fixed-Scope Delivery
                </span>
                <h3 className="font-headline text-headline-md text-brand-navy dark:text-white">
                  Project Milestone Engagement
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Ideal for defined MVPs, company websites, and system migrations with clear deliverables, timeline, and fixed budget.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onNavigate('contact', {
                    goal: 'quote',
                    prefillBudget: '$15k – $35k (Full-Stack App)',
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-brand-navy dark:bg-dark-primary text-white dark:text-dark-on-primary font-label text-label-lg hover:bg-light-primary dark:hover:opacity-90 transition-colors duration-state-change ease-state-change self-start whitespace-nowrap cursor-pointer"
              >
                <span>Request a Project Quote</span>
              </button>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="left" delay={180} duration={1150} distance={30} className="h-full">
            <div className="luxury-monolith luxury-hairline-top h-full p-8 rounded-lg text-light-inverse-on-surface flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <span className="font-label text-label-md text-light-secondary-container">
                  Ongoing Velocity
                </span>
                <h3 className="font-headline text-headline-md text-light-inverse-on-surface">
                  Dedicated Full-Stack Partner
                </h3>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  Ideal for growing SaaS teams needing continuous feature velocity, architectural stewardship, and DevOps support.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onNavigate('contact', {
                    goal: 'call',
                    prefillBudget: 'Ongoing Monthly Retainer',
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change ease-state-change self-start whitespace-nowrap cursor-pointer"
              >
                <span>Book a Discovery Call</span>
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Engineering FAQ (SEO + GEO Structured Answers) */}
      <section className="py-12 md:py-section-lg bg-light-surface-container-low/75 dark:bg-dark-surface-container-low/75 backdrop-blur-[2px] border-t border-light-outline-variant dark:border-dark-outline-variant/75">
        <div className="max-w-4xl mx-auto px-4 md:px-8 flex flex-col gap-8">
          <ScrollReveal direction="up" duration={1050} distance={24}>
            <div className="flex flex-col gap-2">
              <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                Frequently Asked Questions
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface dark:text-white">
                Common engineering &amp; engagement questions
              </h2>
            </div>
          </ScrollReveal>

          <div className="flex flex-col gap-3">
            {ENGINEERING_FAQS.map((faq, idx) => (
              <ScrollReveal
                key={faq.question}
                direction="up"
                delay={idx * 80}
                duration={1000}
                distance={20}
              >
                <details
                  open={idx === 0}
                  className="group luxury-card rounded-lg overflow-hidden"
                >
                  <summary className="flex items-center justify-between gap-4 px-6 py-5 font-headline text-title-md text-brand-navy dark:text-white list-none cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary">
                    <span>{faq.question}</span>
                    <MaterialIcon
                      name="expand_more"
                      className="text-headline-sm text-light-primary dark:text-dark-primary shrink-0 transition-transform duration-200 group-open:rotate-180"
                    />
                  </summary>
                  <div className="px-6 pb-5 pt-1 border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
                    <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                      {faq.answer}
                    </p>
                  </div>
                </details>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
