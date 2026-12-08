import { FormEvent, useEffect, useRef, useState } from 'react';
import { ContactGoal, NavigationContext, PageId } from '../data/kilalidusData';
import { MaterialIcon } from './MaterialIcon';

interface QuickContactFabProps {
  onNavigate: (page: PageId, context?: NavigationContext) => void;
}

export function QuickContactFab({ onNavigate }: QuickContactFabProps) {
  const [open, setOpen] = useState(false);
  const [goal, setGoal] = useState<ContactGoal>('quote');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 60);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      triggerRef.current?.focus();
    };
  }, [open]);

  const handleClose = () => {
    setOpen(false);
    setError(null);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please enter your name, work email, and a brief note.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid work email address.');
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setError(null);
    setName('');
    setEmail('');
    setMessage('');
  };

  const handleOpenFullPage = () => {
    setOpen(false);
    onNavigate('contact', {
      goal,
      prefillScope: message.trim() || undefined,
    });
  };

  const inputClass =
    'w-full px-3.5 py-2.5 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline focus:border-light-primary dark:focus:border-dark-primary focus:ring-2 focus:ring-light-primary/20 dark:focus:ring-dark-primary/25 focus:outline-none';

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-5 right-5 md:bottom-7 md:right-7 z-40">
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-label="Open quick contact modal"
          className="group relative inline-flex items-center justify-center gap-2.5 h-12 w-12 sm:w-auto sm:px-5 rounded-full bg-brand-navy dark:bg-light-secondary-container text-white dark:text-light-on-secondary-container font-label text-label-lg border border-white/15 dark:border-brand-amber/40 shadow-[0_14px_34px_-10px_rgba(10,26,68,0.65)] dark:shadow-[0_14px_34px_-10px_rgba(252,130,12,0.42)] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-light-primary dark:hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary focus-visible:ring-offset-2 dark:focus-visible:ring-offset-dark-surface whitespace-nowrap cursor-pointer"
        >
          <MaterialIcon
            name="chat_bubble"
            className="text-title-lg text-brand-amber dark:text-light-on-secondary-container transition-transform duration-200 group-hover:scale-110"
          />
          <span className="hidden sm:inline">Quick Contact</span>
        </button>
      </div>

      {/* Quick Contact Modal */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-contact-title"
        >
          {/* Frosted Obsidian Backdrop */}
          <div
            onClick={handleClose}
            className="fixed inset-0 bg-[#06112E]/65 dark:bg-[#000820]/75 backdrop-blur-sm transition-opacity"
          />

          {/* Modal Card */}
          <div className="relative z-10 w-full max-w-lg rounded-xl luxury-hairline-top bg-light-surface-container-lowest/95 dark:bg-dark-surface-container/95 backdrop-blur-xl border border-light-outline-variant dark:border-dark-outline-variant/80 shadow-[0_32px_80px_-24px_rgba(6,17,46,0.55)] overflow-hidden">
            {/* Modal Header */}
            <div className="px-6 pt-6 pb-4 border-b border-light-outline-variant/80 dark:border-dark-outline-variant/75 flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                  Direct Senior Engineering · &lt;24h Reply
                </span>
                <h2
                  id="quick-contact-title"
                  className="font-headline text-headline-md text-brand-navy dark:text-white"
                >
                  Start a Quick Conversation
                </h2>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close quick contact modal"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-brand-navy dark:hover:text-white hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer shrink-0"
              >
                <MaterialIcon name="close" className="text-title-lg" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {submitted ? (
                <div className="flex flex-col gap-5 py-2">
                  <div className="p-4 rounded-lg bg-light-surface-container dark:bg-dark-surface-container-high border border-light-primary dark:border-dark-primary flex items-start gap-3">
                    <MaterialIcon
                      name="check_circle"
                      className="text-headline-md text-light-primary dark:text-dark-primary shrink-0"
                    />
                    <div className="flex flex-col gap-1">
                      <p className="font-headline text-title-md text-brand-navy dark:text-white">
                        Inquiry received, {name.trim()}.
                      </p>
                      <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        Kilalidus will follow up at{' '}
                        <span className="font-mono text-mono-sm text-light-on-surface dark:text-white">
                          {email.trim()}
                        </span>{' '}
                        within one business day.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="font-label text-label-md text-light-primary dark:text-dark-primary hover:underline cursor-pointer"
                    >
                      Send another message
                    </button>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="inline-flex items-center justify-center px-5 py-2.5 rounded bg-brand-navy dark:bg-light-secondary-container text-white dark:text-light-on-secondary-container font-label text-label-lg hover:bg-light-primary dark:hover:opacity-90 transition-colors cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                  {/* Segmented Goal Switcher */}
                  <div
                    className="grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-lowest border border-light-outline-variant/75 dark:border-dark-outline-variant/75"
                    role="group"
                    aria-label="Choose inquiry type"
                  >
                    <button
                      type="button"
                      aria-pressed={goal === 'quote'}
                      onClick={() => setGoal('quote')}
                      className={
                        goal === 'quote'
                          ? 'px-3 py-2 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-brand-navy dark:text-white font-label text-label-md shadow-xs transition-colors whitespace-nowrap cursor-pointer'
                          : 'px-3 py-2 rounded-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-brand-navy dark:hover:text-white font-label text-label-md transition-colors whitespace-nowrap cursor-pointer'
                      }
                    >
                      Project Quote
                    </button>
                    <button
                      type="button"
                      aria-pressed={goal === 'call'}
                      onClick={() => setGoal('call')}
                      className={
                        goal === 'call'
                          ? 'px-3 py-2 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-brand-navy dark:text-white font-label text-label-md shadow-xs transition-colors whitespace-nowrap cursor-pointer'
                          : 'px-3 py-2 rounded-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-brand-navy dark:hover:text-white font-label text-label-md transition-colors whitespace-nowrap cursor-pointer'
                      }
                    >
                      30-Min Discovery Call
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                        Full name
                      </span>
                      <input
                        ref={nameInputRef}
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ada Lovelace"
                        className={inputClass}
                      />
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                        Work email
                      </span>
                      <input
                        type="email"
                        required
                        inputMode="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className={inputClass}
                      />
                    </label>
                  </div>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                      How can Kilalidus help?
                    </span>
                    <textarea
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your goals, stack, or target launch window..."
                      className={inputClass}
                    />
                  </label>

                  {error && (
                    <div
                      role="alert"
                      className="p-3 rounded bg-light-error-container dark:bg-dark-error-container border border-light-error dark:border-dark-error text-light-on-error-container dark:text-dark-on-error-container flex items-center gap-2"
                    >
                      <MaterialIcon
                        name="error"
                        className="text-title-md text-light-error dark:text-dark-error shrink-0"
                      />
                      <span className="font-body text-body-sm">{error}</span>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-brand-navy dark:bg-light-secondary-container text-white dark:text-light-on-secondary-container font-label text-label-lg hover:bg-light-primary dark:hover:opacity-90 transition-colors duration-state-change whitespace-nowrap cursor-pointer"
                    >
                      <span>{goal === 'call' ? 'Request Call' : 'Send Message'}</span>
                      <MaterialIcon name="send" className="text-title-md" />
                    </button>

                    <button
                      type="button"
                      onClick={handleOpenFullPage}
                      className="inline-flex items-center gap-1 font-label text-label-md text-light-primary dark:text-dark-primary hover:underline whitespace-nowrap cursor-pointer"
                    >
                      <span>Full Project Brief</span>
                      <MaterialIcon name="arrow_forward" className="text-body-lg" />
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Quiet Direct Channel Footer */}
            <div className="px-6 py-3.5 bg-light-surface-container-low/80 dark:bg-dark-surface-container-lowest/80 border-t border-light-outline-variant/75 dark:border-dark-outline-variant/75 flex flex-wrap items-center justify-between gap-2 text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <a
                href="mailto:hello@kilalidus.dev"
                className="font-mono text-mono-sm text-light-primary dark:text-dark-primary hover:underline"
              >
                hello@kilalidus.dev
              </a>
              <span>NDA available on request</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
