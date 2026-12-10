import { useState } from 'react';
import { CaseStudy, NavigationContext, PageId } from '../data/kilalidusData';
import { DeviceShowcase } from './DeviceShowcase';
import { MaterialIcon } from './MaterialIcon';
import { ResilientImage } from './ResilientImage';
import { ScrollReveal } from './ScrollReveal';

interface CaseTimelineProps {
  cases: CaseStudy[];
  expandedCaseId: string | null;
  onToggleExpand: (caseId: string) => void;
  onNavigate: (page: PageId, context?: NavigationContext) => void;
  isDark: boolean;
}

export function CaseTimeline({
  cases,
  expandedCaseId,
  onToggleExpand,
  onNavigate,
  isDark,
}: CaseTimelineProps) {
  const [activePhaseByCase, setActivePhaseByCase] = useState<Record<string, number>>({});

  return (
    <div className="relative">
      {/* Continuous vertical delivery spine */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute left-[124px] top-4 bottom-4 w-px bg-gradient-to-b from-light-primary via-light-outline-variant to-brand-amber/60 dark:from-dark-primary dark:via-dark-outline-variant dark:to-brand-amber/70"
      />
      <div
        aria-hidden="true"
        className="md:hidden absolute left-[15px] top-4 bottom-4 w-px bg-gradient-to-b from-light-primary via-light-outline-variant to-brand-amber/60 dark:from-dark-primary dark:via-dark-outline-variant dark:to-brand-amber/70"
      />

      <ol className="flex flex-col gap-10">
        {cases.map((study, index) => {
          const isExpanded = expandedCaseId === study.id;
          const activeMilestoneIndex = activePhaseByCase[study.id] ?? 0;
          const activeMilestone = study.milestones[activeMilestoneIndex] ?? study.milestones[0];
          const sequenceNumber = String(index + 1).padStart(2, '0');

          return (
            <li
              key={study.id}
              className="relative grid grid-cols-1 md:grid-cols-[124px_1fr] gap-4 md:gap-8 items-start pl-10 md:pl-0"
            >
              {/* Left chronological rail anchor (Desktop) */}
              <ScrollReveal
                direction="right"
                delay={index * 100}
                duration={1000}
                distance={20}
                className="hidden md:flex flex-col items-end pr-7 pt-7 text-right"
              >
                <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary font-semibold tabular-nums">
                  {study.shippedPeriod}
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {study.durationLabel}
                </span>
              </ScrollReveal>

              {/* Milestone node on the vertical spine */}
              <button
                type="button"
                onClick={() => onToggleExpand(study.id)}
                aria-expanded={isExpanded}
                aria-label={`Toggle technical milestone timeline for ${study.title}`}
                className={`absolute left-0 md:left-[108px] top-6 w-8 h-8 rounded-full flex items-center justify-center font-mono text-label-sm tabular-nums transition-all duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary focus-visible:ring-offset-2 dark:focus-visible:ring-offset-dark-surface cursor-pointer ${
                  isExpanded
                    ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary ring-4 ring-light-primary/20 dark:ring-dark-primary/25'
                    : 'bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-primary dark:text-dark-primary border border-light-primary dark:border-dark-primary hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high'
                }`}
              >
                {sequenceNumber}
              </button>

              {/* Case Study Card + Nested Technical Progression Timeline */}
              <ScrollReveal
                direction="up"
                delay={index * 110}
                duration={1150}
                distance={36}
              >
                <article className="luxury-card flex flex-col rounded-lg overflow-hidden">
                  {/* Mobile chronological strip */}
                  <div className="flex md:hidden items-center justify-between gap-2 px-6 pt-5 pb-1 font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums">
                    <span>{study.shippedPeriod}</span>
                    <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {study.durationLabel}
                    </span>
                  </div>

                  {/* Primary Case Overview */}
                  <div
                    className={
                      study.laptopImage && study.phoneImage
                        ? 'flex flex-col gap-6 p-6 md:p-8'
                        : 'grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 md:p-8 items-center'
                    }
                  >
                    <div className={study.laptopImage && study.phoneImage ? 'w-full' : 'lg:col-span-5'}>
                      {study.laptopImage && study.phoneImage ? (
                        <DeviceShowcase
                          laptopImage={study.laptopImage}
                          phoneImage={study.phoneImage}
                          laptopImageLight={study.laptopImageLight}
                          phoneImageLight={study.phoneImageLight}
                          title={study.title}
                          liveUrl={study.liveUrl}
                          isDark={isDark}
                        />
                      ) : (
                        <ResilientImage
                          src={study.image}
                          alt={study.imageAlt}
                          className="w-full aspect-video object-cover rounded"
                          fallbackLabel={study.title}
                          fallbackIcon="monitoring"
                        />
                      )}
                    </div>

                    <div
                      className={
                        study.laptopImage && study.phoneImage
                          ? 'flex flex-col gap-4'
                          : 'lg:col-span-7 flex flex-col gap-4'
                      }
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                          {study.categoryLabel}
                        </span>
                        <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                          {study.scaleBadge}
                        </span>
                      </div>

                      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-white">
                        {study.title}
                      </h2>

                      <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                        {study.fullSummary}
                      </p>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface">
                        {study.stack.map((tech, techIdx) => (
                          <span key={tech} className="inline-flex items-center gap-3">
                            <span>{tech}</span>
                            {techIdx < study.stack.length - 1 && (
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

                      <div className="pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant/75 flex flex-wrap items-center justify-between gap-4">
                        <span className="font-label text-label-lg text-light-primary dark:text-dark-primary tabular-nums">
                          {study.workMetric}
                        </span>
                        <div className="flex flex-wrap items-center gap-5">
                          {study.liveUrl && (
                            <a
                              href={study.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-brand-navy dark:bg-light-secondary-container text-white dark:text-light-on-secondary-container font-label text-label-md hover:bg-light-primary dark:hover:opacity-90 transition-colors duration-state-change whitespace-nowrap"
                            >
                              <span>Visit Live Site</span>
                              <MaterialIcon name="open_in_new" className="text-body-lg" />
                            </a>
                          )}

                          <button
                            type="button"
                            onClick={() => onToggleExpand(study.id)}
                            aria-expanded={isExpanded}
                            className="inline-flex items-center gap-1.5 font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change whitespace-nowrap cursor-pointer"
                          >
                            <MaterialIcon
                              name={isExpanded ? 'expand_less' : 'timeline'}
                              className="text-title-md text-light-primary dark:text-dark-primary"
                            />
                            <span>
                              {isExpanded ? 'Hide Technical Timeline' : 'View Technical Timeline'}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              onNavigate('contact', {
                                goal: 'quote',
                                prefillBudget: study.recommendedBudget,
                                prefillScope: `Interested in building a system similar to ${study.title} (${study.stack.join(', ')}).`,
                              })
                            }
                            className="inline-flex items-center gap-1 font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline whitespace-nowrap cursor-pointer"
                          >
                            <span>Build Similar System</span>
                            <MaterialIcon name="arrow_forward" className="text-title-md" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Expandable Sprint-by-Sprint Technical Progression Visualization */}
                  {isExpanded && (
                    <div className="border-t border-light-outline-variant dark:border-dark-outline-variant/75 bg-light-surface-container-low/80 dark:bg-dark-surface-container-lowest/80 px-6 md:px-8 py-6 md:py-7 flex flex-col gap-6">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="flex flex-col gap-0.5">
                          <h3 className="font-headline text-title-lg text-light-on-surface dark:text-white">
                            Technical Progression &amp; Delivery Milestones
                          </h3>
                          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            Select any sprint phase to inspect deliverables, architectural decisions, and verified outcomes.
                          </p>
                        </div>
                        <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums shrink-0">
                          {study.milestones.length} Phases · {study.durationLabel}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        {/* Interactive Vertical Milestone Stepper */}
                        <div className="lg:col-span-7 relative pl-6">
                          <div
                            aria-hidden="true"
                            className="absolute left-[9px] top-3 bottom-3 w-px bg-light-outline-variant dark:bg-dark-outline-variant"
                          />
                          <div className="flex flex-col gap-3">
                            {study.milestones.map((milestone, mIdx) => {
                              const isSelected = mIdx === activeMilestoneIndex;
                              const isCompletedBefore = mIdx < activeMilestoneIndex;
                              return (
                                <button
                                  key={milestone.phase}
                                  type="button"
                                  onClick={() =>
                                    setActivePhaseByCase((prev) => ({
                                      ...prev,
                                      [study.id]: mIdx,
                                    }))
                                  }
                                  aria-pressed={isSelected}
                                  className={`relative w-full text-left p-4 rounded border transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary cursor-pointer ${
                                    isSelected
                                      ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-high border-light-primary dark:border-dark-primary'
                                      : 'bg-light-surface-container-lowest/60 dark:bg-dark-surface-container/60 border-light-outline-variant/80 dark:border-dark-outline-variant/75 hover:bg-light-surface-container-lowest dark:hover:bg-dark-surface-container hover:border-light-outline dark:hover:border-dark-outline'
                                  }`}
                                >
                                  <span
                                    aria-hidden="true"
                                    className={`absolute -left-[21px] top-5 w-3 h-3 rounded-full border-2 transition-colors duration-state-change ${
                                      isSelected
                                        ? 'bg-brand-amber border-light-primary dark:border-dark-primary scale-110'
                                        : isCompletedBefore
                                          ? 'bg-light-primary dark:bg-dark-primary border-light-primary dark:border-dark-primary'
                                          : 'bg-light-surface-container-lowest dark:bg-dark-surface-container border-light-outline dark:border-dark-outline'
                                    }`}
                                  />
                                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                                    <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums">
                                      Phase {milestone.phase} · {milestone.timeframe}
                                    </span>
                                    <span className="font-mono text-body-sm text-light-secondary dark:text-dark-secondary tabular-nums">
                                      {milestone.outcome}
                                    </span>
                                  </div>
                                  <p className="font-headline text-title-md text-light-on-surface dark:text-white">
                                    {milestone.title}
                                  </p>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Selected Phase Detail & Core Architecture Panel */}
                        <div className="lg:col-span-5 flex flex-col gap-4 p-5 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant/80">
                          <div className="flex flex-col gap-1.5">
                            <span className="font-mono text-mono-sm text-light-secondary dark:text-brand-amber tabular-nums">
                              Phase {activeMilestone.phase} Deliverable · {activeMilestone.timeframe}
                            </span>
                            <h4 className="font-headline text-title-lg text-light-on-surface dark:text-white">
                              {activeMilestone.title}
                            </h4>
                            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                              {activeMilestone.deliverable}
                            </p>
                          </div>

                          <div className="pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant/75 flex items-center justify-between gap-3">
                            <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                              Milestone Outcome
                            </span>
                            <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary text-right tabular-nums">
                              {activeMilestone.outcome}
                            </span>
                          </div>

                          <div className="pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant/75 flex flex-col gap-2">
                            <span className="font-label text-label-md text-light-on-surface dark:text-white">
                              Key Architecture Decisions
                            </span>
                            <ul className="flex flex-col gap-1.5">
                              {study.architectureHighlights.map((highlight) => (
                                <li
                                  key={highlight}
                                  className="flex items-start gap-2 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
                                >
                                  <MaterialIcon
                                    name="check_circle"
                                    className="text-body-lg text-light-primary dark:text-dark-primary mt-0.5 shrink-0"
                                  />
                                  <span>{highlight}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              </ScrollReveal>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
