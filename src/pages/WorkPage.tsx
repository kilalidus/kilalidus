import { useEffect, useState } from 'react';
import {
  CASE_STUDIES,
  CaseCategory,
  NavigationContext,
  PRODUCTION_STACK,
  PageId,
} from '../data/kilalidusData';
import { CaseTimeline } from '../components/CaseTimeline';
import { ScrollReveal } from '../components/ScrollReveal';

interface WorkPageProps {
  onNavigate: (page: PageId, context?: NavigationContext) => void;
  highlightCaseId?: string;
  isDark: boolean;
}

const FILTER_OPTIONS: { id: CaseCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'saas', label: 'SaaS Platforms' },
  { id: 'ecommerce', label: 'E-Commerce' },
  { id: 'cloud', label: 'APIs & Cloud' },
];

export function WorkPage({ onNavigate, highlightCaseId, isDark }: WorkPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<CaseCategory>('all');
  const [expandedCaseId, setExpandedCaseId] = useState<string | null>(
    highlightCaseId ?? CASE_STUDIES[0].id
  );

  useEffect(() => {
    if (highlightCaseId) {
      setSelectedCategory('all');
      setExpandedCaseId(highlightCaseId);
    }
  }, [highlightCaseId]);

  const visibleCases =
    selectedCategory === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.category === selectedCategory);

  const handleFilterChange = (category: CaseCategory) => {
    setSelectedCategory(category);
    const nextCases =
      category === 'all' ? CASE_STUDIES : CASE_STUDIES.filter((c) => c.category === category);
    if (nextCases.length > 0 && !nextCases.some((c) => c.id === expandedCaseId)) {
      setExpandedCaseId(nextCases[0].id);
    }
  };

  const handleToggleExpand = (caseId: string) => {
    setExpandedCaseId((prev) => (prev === caseId ? null : caseId));
  };

  return (
    <>
      {/* Page Header + Filter Chips */}
      <section className="py-12 md:py-section-md bg-transparent border-b border-light-outline-variant dark:border-dark-outline-variant/75">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-6">
          <div className="flex flex-col gap-3 max-w-3xl">
            <ScrollReveal direction="up" delay={40} duration={950} distance={20} immediate>
              <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary">
                Case Studies &amp; Shipped Systems
              </span>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={140} duration={1100} distance={26} immediate>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-white text-balance">
                Production software built for measurable impact.
              </h1>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={240} duration={1100} distance={22} immediate>
              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                Explore our delivery timeline by engineering discipline to inspect sprint milestones, technical progression, and verified production outcomes.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal direction="up" delay={320} duration={1050} distance={18} immediate>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div
                className="flex flex-wrap items-center gap-3"
                role="group"
                aria-label="Filter case studies by category"
              >
                {FILTER_OPTIONS.map((option) => {
                  const active = selectedCategory === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleFilterChange(option.id)}
                      className={
                        active
                          ? 'inline-flex items-center px-4 py-2 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer'
                          : 'inline-flex items-center px-4 py-2 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-md transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high hover:text-light-on-surface dark:hover:text-white whitespace-nowrap cursor-pointer'
                      }
                    >
                      <span>{option.label}</span>
                    </button>
                  );
                })}
              </div>

              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                Showing {visibleCases.length} of {CASE_STUDIES.length} shipped systems · Q4 2024 – Q1 2026
              </span>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Vertical Delivery Timeline */}
      <section className="py-12 md:py-section-lg">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <CaseTimeline
            cases={visibleCases}
            expandedCaseId={expandedCaseId}
            onToggleExpand={handleToggleExpand}
            onNavigate={onNavigate}
            isDark={isDark}
          />
        </div>
      </section>

      {/* Tech Stack Matrix */}
      <section className="py-12 md:py-section-md bg-light-surface-container-low/75 dark:bg-dark-surface-container-low/75 backdrop-blur-[2px] border-t border-light-outline-variant dark:border-dark-outline-variant/75">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-8">
          <ScrollReveal direction="up" duration={1050} distance={24}>
            <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-white">
              Core Production Stack
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRODUCTION_STACK.map((group, idx) => (
              <ScrollReveal
                key={group.title}
                direction="up"
                delay={idx * 130}
                duration={1100}
                distance={28}
                className="h-full"
              >
                <div className="luxury-card h-full p-6 rounded-lg flex flex-col gap-3">
                  <h3 className="font-headline text-title-lg text-light-on-surface dark:text-white">
                    {group.title}
                  </h3>
                  <p className="font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {group.technologies}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
