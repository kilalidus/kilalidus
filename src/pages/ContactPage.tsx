import { FormEvent, useEffect, useState } from 'react';
import { BUDGET_OPTIONS, ContactGoal, NavigationContext } from '../data/kilalidusData';
import { MaterialIcon } from '../components/MaterialIcon';
import { ScrollReveal } from '../components/ScrollReveal';

interface ContactPageProps {
  initialContext?: NavigationContext;
}

export function ContactPage({ initialContext }: ContactPageProps) {
  const [goal, setGoal] = useState<ContactGoal>(initialContext?.goal ?? 'quote');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [budget, setBudget] = useState(initialContext?.prefillBudget ?? BUDGET_OPTIONS[0]);
  const [scope, setScope] = useState(initialContext?.prefillScope ?? '');
  const [preferredWindow, setPreferredWindow] = useState('Morning (09:00 – 12:00 EST / EU Afternoon)');
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (initialContext?.goal) {
      setGoal(initialContext.goal);
    }
    if (initialContext?.prefillBudget) {
      setBudget(initialContext.prefillBudget);
    }
    if (initialContext?.prefillScope) {
      setScope(initialContext.prefillScope);
    }
  }, [initialContext]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedScope = scope.trim();

    if (!trimmedName || !trimmedEmail || !trimmedScope) {
      setErrorMessage('Please fill in your full name, work email, and project scope.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid work email address.');
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrorMessage(null);
    setFullName('');
    setEmail('');
    setCompany('');
    setScope('');
  };

  const inputBaseClass =
    'w-full px-3.5 py-2.5 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline focus:border-light-primary dark:focus:border-dark-primary focus:ring-2 focus:ring-light-primary/20 dark:focus:ring-dark-primary/25 focus:outline-none';

  return (
    <div className="py-12 md:py-section-md">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-10">
        <div className="flex flex-col gap-3 max-w-2xl">
          <ScrollReveal direction="up" delay={40} duration={950} distance={20} immediate>
            <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary">
              Start a Project
            </span>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={140} duration={1100} distance={26} immediate>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-white text-balance">
              Book a call or request a project quote.
            </h1>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={240} duration={1100} distance={22} immediate>
            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              Tell us what you are building. We respond within one business day with technical questions, timeline options, and next steps.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Project Intake Form */}
          <ScrollReveal
            direction="up"
            delay={200}
            duration={1150}
            distance={32}
            immediate
            className="lg:col-span-7"
          >
            <div className="luxury-card luxury-hairline-top p-6 md:p-8 rounded-lg">
              <form id="contact-form" onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
                {/* Goal Toggle */}
                <div className="flex flex-col gap-2">
                  <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                    How would you like to start?
                  </span>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      aria-pressed={goal === 'quote'}
                      onClick={() => {
                        setGoal('quote');
                        setSubmitted(false);
                      }}
                      className={
                        goal === 'quote'
                          ? 'px-4 py-2 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md transition-colors duration-state-change whitespace-nowrap cursor-pointer'
                          : 'px-4 py-2 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-md hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors duration-state-change whitespace-nowrap cursor-pointer'
                      }
                    >
                      <span>Request a Project Quote</span>
                    </button>
                    <button
                      type="button"
                      aria-pressed={goal === 'call'}
                      onClick={() => {
                        setGoal('call');
                        setSubmitted(false);
                      }}
                      className={
                        goal === 'call'
                          ? 'px-4 py-2 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md transition-colors duration-state-change whitespace-nowrap cursor-pointer'
                          : 'px-4 py-2 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-md hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors duration-state-change whitespace-nowrap cursor-pointer'
                      }
                    >
                      <span>Book a 30-Min Discovery Call</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Name */}
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                      Full name
                    </span>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Ada Lovelace"
                      className={inputBaseClass}
                    />
                  </label>

                  {/* Email */}
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                      Work email
                    </span>
                    <div className="relative flex items-center">
                      <MaterialIcon
                        name="mail"
                        className="text-title-md text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-3.5 pointer-events-none"
                      />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        inputMode="email"
                        className={`${inputBaseClass} pl-10`}
                      />
                    </div>
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                      Company or project name
                    </span>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Acme Corp"
                      className={inputBaseClass}
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                      Estimated budget
                    </span>
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className={inputBaseClass}
                    >
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                {goal === 'call' && (
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                      Preferred discovery call window
                    </span>
                    <select
                      value={preferredWindow}
                      onChange={(e) => setPreferredWindow(e.target.value)}
                      className={inputBaseClass}
                    >
                      <option value="Morning (09:00 – 12:00 EST / EU Afternoon)">
                        Morning (09:00 – 12:00 EST / EU Afternoon)
                      </option>
                      <option value="Afternoon (13:00 – 17:00 EST / US West Morning)">
                        Afternoon (13:00 – 17:00 EST / US West Morning)
                      </option>
                      <option value="Flexible — Send direct calendar slots">
                        Flexible — Send direct calendar slots
                      </option>
                    </select>
                  </label>
                )}

                {/* Project Brief */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                    Project scope &amp; timeline
                  </span>
                  <textarea
                    rows={4}
                    required
                    value={scope}
                    onChange={(e) => setScope(e.target.value)}
                    placeholder="Describe your product goals, key features, or existing tech stack..."
                    className={inputBaseClass}
                  />
                </label>

                {errorMessage && (
                  <div
                    role="alert"
                    className="p-3.5 rounded bg-light-error-container dark:bg-dark-error-container border border-light-error dark:border-dark-error text-light-on-error-container dark:text-dark-on-error-container flex items-center gap-2.5"
                  >
                    <MaterialIcon
                      name="error"
                      className="text-title-lg text-light-error dark:text-dark-error shrink-0"
                    />
                    <span className="font-body text-body-md">{errorMessage}</span>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-brand-navy dark:bg-light-secondary-container text-white dark:text-light-on-secondary-container font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary dark:hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary focus-visible:ring-offset-2 dark:focus-visible:ring-offset-dark-surface whitespace-nowrap cursor-pointer"
                  >
                    <span>{goal === 'call' ? 'Request Discovery Call' : 'Send Project Brief'}</span>
                    <MaterialIcon name="send" className="text-title-md" />
                  </button>
                  <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    NDA available on request
                  </span>
                </div>

                {submitted && (
                  <div
                    id="form-success"
                    role="status"
                    className="p-4 rounded bg-light-surface-container dark:bg-dark-surface-container-high border border-light-primary dark:border-dark-primary text-light-on-surface dark:text-dark-on-surface flex flex-col gap-2"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <MaterialIcon
                          name="check_circle"
                          className="text-title-lg text-light-primary dark:text-dark-primary shrink-0"
                        />
                        <span className="font-body text-body-md font-medium">
                          Thanks, {fullName.trim()}—your{' '}
                          {goal === 'call' ? 'discovery call request' : 'brief'} has been received.
                          Kilalidus will reply to {email.trim()} within one business day.
                        </span>
                      </div>
                    </div>
                    <div className="pl-8 flex flex-wrap items-center justify-between gap-2 text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      <span>
                        Budget: {budget}
                        {goal === 'call' ? ` · Window: ${preferredWindow}` : ''}
                      </span>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="font-label text-label-md text-light-primary dark:text-dark-primary hover:underline cursor-pointer"
                      >
                        Send another inquiry
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </ScrollReveal>

          {/* Direct Info Sidebar */}
          <aside className="lg:col-span-5 flex flex-col gap-6">
            <ScrollReveal direction="left" delay={260} duration={1150} distance={30} immediate>
              <div className="p-6 rounded-lg bg-light-surface-container-low/85 dark:bg-dark-surface-container-low/85 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant/80 flex flex-col gap-4">
                <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-white">
                  Direct Channels
                </h2>
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <MaterialIcon
                      name="mail"
                      className="text-title-lg text-light-primary dark:text-dark-primary"
                    />
                    <a
                      href="mailto:hello@kilalidus.dev"
                      className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary hover:underline"
                    >
                      hello@kilalidus.dev
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <MaterialIcon
                      name="schedule"
                      className="text-title-lg text-light-primary dark:text-dark-primary"
                    />
                    <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Response SLA: Under 24 hours
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MaterialIcon
                      name="public"
                      className="text-title-lg text-light-primary dark:text-dark-primary"
                    />
                    <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Working with clients globally (US / EU / Remote)
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={380} duration={1150} distance={30}>
              <div className="luxury-card p-6 rounded-lg flex flex-col gap-3">
                <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-white">
                  What happens next
                </h2>
                <ul className="flex flex-col gap-3">
                  <li className="flex items-start gap-2.5">
                    <MaterialIcon
                      name="looks_one"
                      className="text-title-md text-light-primary dark:text-dark-primary mt-0.5 shrink-0"
                    />
                    <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      We review your brief and prepare architecture questions.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <MaterialIcon
                      name="looks_two"
                      className="text-title-md text-light-primary dark:text-dark-primary mt-0.5 shrink-0"
                    />
                    <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      30-minute technical alignment call on scope and stack.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <MaterialIcon
                      name="looks_3"
                      className="text-title-md text-light-primary dark:text-dark-primary mt-0.5 shrink-0"
                    />
                    <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Clear milestone proposal with fixed timeline and pricing.
                    </span>
                  </li>
                </ul>
              </div>
            </ScrollReveal>
          </aside>
        </div>
      </div>
    </div>
  );
}
