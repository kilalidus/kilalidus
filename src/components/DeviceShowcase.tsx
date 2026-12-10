import { memo, useEffect, useRef, useState } from 'react';
import { MaterialIcon } from './MaterialIcon';

interface DeviceShowcaseProps {
  laptopImage: string;
  phoneImage: string;
  laptopImageLight?: string;
  phoneImageLight?: string;
  title: string;
  liveUrl?: string;
  isDark?: boolean;
}

interface ScaledLiveIframeProps {
  src: string;
  title: string;
  virtualWidth: number;
}

function ScaledLiveIframe({ src, title, virtualWidth }: ScaledLiveIframeProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let rafId = 0;
    const update = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const nextW = el.clientWidth;
        const nextH = el.clientHeight;
        setSize((prev) =>
          prev.width === nextW && prev.height === nextH ? prev : { width: nextW, height: nextH }
        );
      });
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  const scale = size.width > 0 ? size.width / virtualWidth : 0.5;
  const virtualHeight = size.height > 0 && scale > 0 ? size.height / scale : 900;

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full overflow-hidden"
      style={{ contain: 'layout paint' }}
    >
      {!loaded && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-light-surface-container-low/95 dark:bg-dark-surface-container-lowest/95 text-light-on-surface-variant dark:text-dark-on-surface-variant font-mono text-[11px]">
          <MaterialIcon
            name="language"
            className="text-title-lg text-light-primary dark:text-dark-primary animate-pulse"
          />
          <span>Loading live app…</span>
        </div>
      )}
      {size.width > 0 && (
        <iframe
          src={src}
          title={title}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className="border-0 block bg-white dark:bg-[#040915]"
          style={{
            width: `${virtualWidth}px`,
            height: `${Math.ceil(virtualHeight)}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        />
      )}
    </div>
  );
}

export const DeviceShowcase = memo(function DeviceShowcase({
  laptopImage,
  phoneImage,
  laptopImageLight,
  phoneImageLight,
  title,
  liveUrl,
  isDark = true,
}: DeviceShowcaseProps) {
  const [mode, setMode] = useState<'preview' | 'live'>('preview');
  const displayDomain = liveUrl
    ? liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : undefined;

  const hasDualThemeImages = Boolean(laptopImageLight || phoneImageLight);
  const activeLaptopSrc = !isDark && laptopImageLight ? laptopImageLight : laptopImage;
  const activePhoneSrc = !isDark && phoneImageLight ? phoneImageLight : phoneImage;

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-light-outline-variant/80 dark:border-dark-outline-variant/80 bg-gradient-to-br from-[#EEF2FF] via-[#F8FAFF] to-[#E5EEFA] dark:from-[#06112E] dark:via-[#0B1C48] dark:to-[#05152C] transition-colors duration-300 p-4 sm:p-6 lg:p-8 flex flex-col gap-5">
      {/* Soft architectural ambient studio glow (radial gradients avoid heavy blur-3xl GPU passes) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-20 w-96 h-96 rounded-full opacity-90 dark:opacity-100"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(0, 82, 204, 0.28) 0%, rgba(0, 82, 204, 0.08) 45%, transparent 72%)'
            : 'radial-gradient(circle, rgba(0, 82, 204, 0.13) 0%, rgba(0, 82, 204, 0.04) 45%, transparent 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-2 w-96 h-96 rounded-full"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(16, 185, 129, 0.19) 0%, rgba(16, 185, 129, 0.05) 46%, transparent 72%)'
            : 'radial-gradient(circle, rgba(16, 185, 129, 0.14) 0%, rgba(16, 185, 129, 0.04) 46%, transparent 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[26rem] h-64 rounded-full"
        style={{
          background:
            'radial-gradient(ellipse, rgba(252, 130, 12, 0.10) 0%, rgba(252, 130, 12, 0.03) 48%, transparent 74%)',
        }}
      />

      {/* Top Studio Control Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
        {liveUrl && displayDomain ? (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/85 dark:bg-black/45 backdrop-blur-md border border-light-outline-variant/80 dark:border-white/15 font-mono text-mono-sm text-brand-navy dark:text-white/90 hover:border-light-primary dark:hover:border-dark-primary transition-colors"
          >
            <MaterialIcon
              name="public"
              className="text-body-lg text-light-primary dark:text-dark-primary"
            />
            <span>{displayDomain}</span>
            <MaterialIcon name="open_in_new" className="text-body-md opacity-70" />
          </a>
        ) : (
          <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Desktop &amp; Mobile Preview
          </span>
        )}

        {liveUrl && (
          <div
            role="group"
            aria-label="Display mode"
            className="inline-flex items-center p-1 rounded-lg bg-white/80 dark:bg-black/40 backdrop-blur-md border border-light-outline-variant/80 dark:border-white/15"
          >
            <button
              type="button"
              aria-pressed={mode === 'preview'}
              onClick={() => setMode('preview')}
              className={
                mode === 'preview'
                  ? 'inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-brand-navy dark:bg-dark-primary text-white dark:text-dark-on-primary font-label text-label-md transition-colors whitespace-nowrap cursor-pointer'
                  : 'inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-brand-navy dark:hover:text-white font-label text-label-md transition-colors whitespace-nowrap cursor-pointer'
              }
            >
              <MaterialIcon name="image" className="text-body-lg" />
              <span>Image</span>
            </button>
            <button
              type="button"
              aria-pressed={mode === 'live'}
              onClick={() => setMode('live')}
              className={
                mode === 'live'
                  ? 'inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-brand-navy dark:bg-light-secondary-container text-white dark:text-light-on-secondary-container font-label text-label-md transition-colors whitespace-nowrap cursor-pointer'
                  : 'inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-brand-navy dark:hover:text-white font-label text-label-md transition-colors whitespace-nowrap cursor-pointer'
              }
            >
              <MaterialIcon name="touch_app" className="text-body-lg" />
              <span>Live Interactive</span>
            </button>
          </div>
        )}
      </div>

      {/* Full-Width Responsive Laptop + Unobstructed Side-by-Side Phone Grid */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_196px] lg:grid-cols-[minmax(0,1fr)_228px] xl:grid-cols-[minmax(0,1fr)_248px] gap-6 lg:gap-8 items-end w-full">
        {/* Full-Width Laptop Hardware Frame */}
        <div className="w-full min-w-0">
          {/* Laptop Lid / Bezel */}
          <div className="relative rounded-t-[12px] sm:rounded-t-[16px] bg-[#1A2236] dark:bg-[#0B101D] p-[6px] sm:p-[9px] ring-1 ring-brand-navy/15 dark:ring-white/18 shadow-[0_24px_48px_-16px_rgba(8,25,67,0.34)] dark:shadow-[0_28px_56px_-14px_rgba(0,0,0,0.82)] transition-all duration-300">
            {/* Webcam Notch */}
            <div
              aria-hidden="true"
              className="absolute top-[2px] sm:top-[3px] left-1/2 -translate-x-1/2 z-20 w-12 sm:w-14 h-[4px] sm:h-[5px] rounded-b bg-[#27324D] dark:bg-[#141B2E] flex items-center justify-center"
            >
              <span className="w-1 h-1 rounded-full bg-[#4B5E86] dark:bg-[#2E3C5E]" />
            </div>

            {/* Laptop Screen Viewport (Full 16:10 Width) */}
            <div className="relative w-full aspect-[16/10] overflow-hidden rounded-[5px] sm:rounded-[7px] bg-[#EDF2F8] dark:bg-[#040915]">
              {mode === 'live' && liveUrl ? (
                <ScaledLiveIframe
                  src={liveUrl}
                  title={`${title} live desktop interactive view`}
                  virtualWidth={1440}
                />
              ) : (
                <>
                  <img
                    src={activeLaptopSrc}
                    alt={`${title} desktop screenshot on laptop`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.08]"
                  />
                </>
              )}
            </div>
          </div>

          {/* Brushed Aluminum Laptop Base */}
          <div
            aria-hidden="true"
            className="relative mx-[-1.5%] h-[10px] sm:h-[13px] rounded-b-[12px] bg-gradient-to-b from-[#DDE4F0] via-[#BCC7DC] to-[#8C9AB6] dark:from-[#94A3C4] dark:via-[#647496] dark:to-[#3B4866] shadow-[0_14px_24px_-6px_rgba(8,25,67,0.28)] dark:shadow-[0_16px_28px_-6px_rgba(0,0,0,0.85)] transition-all duration-300"
          >
            <div className="mx-auto w-16 sm:w-20 h-[3.5px] rounded-b-full bg-[#9AA7C2] dark:bg-[#33415F]" />
          </div>
        </div>

        {/* Unobstructed Side-by-Side Smartphone Hardware Frame */}
        <div className="w-full max-w-[230px] md:max-w-none mx-auto md:mx-0">
          <div className="relative rounded-[22px] sm:rounded-[26px] bg-[#1A2236] dark:bg-[#0B101D] p-[5px] sm:p-[6px] ring-1 ring-brand-navy/20 dark:ring-white/25 shadow-[0_22px_42px_-10px_rgba(8,25,67,0.42)] dark:shadow-[0_26px_48px_-8px_rgba(0,0,0,0.9)] transition-all duration-300">
            {/* Dynamic Island */}
            <div
              aria-hidden="true"
              className="absolute top-[9px] sm:top-[10px] left-1/2 -translate-x-1/2 z-20 w-12 sm:w-14 h-[6px] rounded-full bg-[#0F172A] dark:bg-[#050811] pointer-events-none"
            />

            {/* Phone Screen Viewport (9:18.5) */}
            <div className="relative w-full aspect-[9/18.5] overflow-hidden rounded-[17px] sm:rounded-[20px] bg-[#EDF2F8] dark:bg-[#040915]">
              {mode === 'live' && liveUrl ? (
                <ScaledLiveIframe
                  src={liveUrl}
                  title={`${title} live mobile interactive view`}
                  virtualWidth={390}
                />
              ) : (
                <>
                  <img
                    src={activePhoneSrc}
                    alt={`${title} mobile screenshot on smartphone`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.08]"
                  />
                </>
              )}
            </div>

            {/* Subtle bottom indicator strip */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[9px] left-1/2 -translate-x-1/2 w-12 h-[3px] rounded-full bg-brand-navy/35 dark:bg-white/45"
            />
          </div>
        </div>
      </div>

      {/* Subtle Mode Hint Footer */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pt-1 font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
        <span className="inline-flex items-center gap-1.5">
          <MaterialIcon
            name={mode === 'live' ? 'swap_vert' : 'touch_app'}
            className="text-body-md text-light-primary dark:text-dark-primary"
          />
          <span>
            {mode === 'live'
              ? 'Live embedded app — scroll & click directly inside either device'
              : hasDualThemeImages
                ? 'Synced with Light & Dark theme · Click Live Interactive to scroll & explore'
                : 'Click Live Interactive to scroll & explore directly inside either device'}
          </span>
        </span>
        <span className="hidden sm:inline opacity-80">1440px Desktop · 390px Mobile</span>
      </div>
    </div>
  );
});
