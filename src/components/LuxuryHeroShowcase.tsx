import { memo, MouseEvent, useEffect, useRef, useState } from 'react';
import { BRAND_ASSETS } from '../data/kilalidusData';
import { ResilientImage } from './ResilientImage';

export const LuxuryHeroShowcase = memo(function LuxuryHeroShowcase() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const auraRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef(0);
  const pendingCoordsRef = useRef<{ px: number; py: number } | null>(null);
  const [inView, setInView] = useState(true);

  // Pause decorative aura animations whenever hero scrolls out of viewport
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin: '120px 0px 120px 0px', threshold: 0.01 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const applyPendingMotion = () => {
    rafRef.current = 0;
    const coords = pendingCoordsRef.current;
    if (!coords) return;
    pendingCoordsRef.current = null;

    const { px, py } = coords;
    const ry = (px - 0.5) * 5;
    const rx = (0.5 - py) * 4;
    const gx = Math.round(px * 100);
    const gy = Math.round(py * 100);
    const shiftX = (px - 0.5) * 38;
    const shiftY = (py - 0.5) * 30;

    if (auraRef.current) {
      auraRef.current.style.transition = 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)';
      auraRef.current.style.transform = `translate3d(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px, 0)`;
    }
    if (frameRef.current) {
      frameRef.current.style.transition = 'transform 160ms cubic-bezier(0.16, 1, 0.3, 1)';
      frameRef.current.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    }
    if (sheenRef.current) {
      sheenRef.current.style.opacity = '0.65';
      sheenRef.current.style.background = `radial-gradient(circle at ${gx}% ${gy}%, rgba(255, 255, 255, 0.22) 0%, rgba(178, 197, 255, 0.14) 24%, rgba(252, 130, 12, 0.10) 44%, transparent 68%)`;
    }
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    pendingCoordsRef.current = {
      px: (e.clientX - rect.left) / rect.width,
      py: (e.clientY - rect.top) / rect.height,
    };
    if (!rafRef.current) {
      rafRef.current = window.requestAnimationFrame(applyPendingMotion);
    }
  };

  const handleMouseLeave = () => {
    pendingCoordsRef.current = null;
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (auraRef.current) {
      auraRef.current.style.transition = 'transform 900ms cubic-bezier(0.16, 1, 0.3, 1)';
      auraRef.current.style.transform = 'translate3d(0px, 0px, 0)';
    }
    if (frameRef.current) {
      frameRef.current.style.transition = 'transform 600ms cubic-bezier(0.16, 1, 0.3, 1)';
      frameRef.current.style.transform = 'rotateX(0deg) rotateY(0deg)';
    }
    if (sheenRef.current) {
      sheenRef.current.style.opacity = '0.28';
      sheenRef.current.style.background =
        'radial-gradient(circle at 45% 45%, rgba(255, 255, 255, 0.22) 0%, rgba(178, 197, 255, 0.14) 24%, rgba(252, 130, 12, 0.10) 44%, transparent 68%)';
    }
  };

  return (
    <div
      ref={rootRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative h-full w-full ${inView ? '' : 'pause-offscreen-anims'}`}
      style={{ perspective: '1200px' }}
    >
      {/* Movable & autonomously drifting color-harmony aura (radial gradients replace expensive blur-3xl) */}
      <div
        ref={auraRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 sm:-inset-10 rounded-[36px] will-change-transform"
        style={{
          transform: 'translate3d(0px, 0px, 0)',
          transition: 'transform 900ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Left-edge soft cobalt & periwinkle cloud */}
        <div
          className="animate-aura-drift-1 absolute -left-14 -top-2 h-[92%] w-[76%] rounded-full opacity-75 dark:opacity-65"
          style={{
            background:
              'radial-gradient(circle, rgba(0, 82, 204, 0.32) 0%, rgba(178, 197, 255, 0.24) 36%, rgba(0, 82, 204, 0.06) 58%, transparent 74%)',
          }}
        />
        {/* Warm twilight amber & rose-gold cloud */}
        <div
          className="animate-aura-drift-2 absolute -bottom-12 left-1/5 h-[84%] w-[76%] rounded-full opacity-70 dark:opacity-55"
          style={{
            background:
              'radial-gradient(circle, rgba(252, 130, 12, 0.26) 0%, rgba(255, 183, 134, 0.16) 36%, rgba(252, 130, 12, 0.04) 58%, transparent 72%)',
          }}
        />
        {/* Deep sapphire atmospheric counter-glow */}
        <div
          className="animate-aura-drift-1 absolute -right-10 -top-12 h-[80%] w-[70%] rounded-full opacity-65 dark:opacity-70"
          style={{
            background:
              'radial-gradient(circle, rgba(12, 86, 208, 0.28) 0%, rgba(10, 26, 68, 0.16) 40%, rgba(12, 86, 208, 0.04) 60%, transparent 74%)',
          }}
        />
      </div>

      {/* Smooth liquid-glass rotating chromatic perimeter */}
      <div
        ref={frameRef}
        className="relative h-full rounded-[22px] p-[2px] overflow-hidden will-change-transform shadow-[0_28px_72px_-26px_rgba(0,61,155,0.35),-18px_10px_54px_-20px_rgba(252,130,12,0.18)] dark:shadow-[0_30px_80px_-24px_rgba(0,11,47,0.85),-16px_8px_56px_-20px_rgba(0,82,204,0.32)]"
        style={{
          transform: 'rotateX(0deg) rotateY(0deg)',
          transition: 'transform 600ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Slowly orbiting multi-tone border spectrum */}
        <div
          aria-hidden="true"
          className="animate-aura-spin pointer-events-none absolute -inset-[55%] opacity-90"
          style={{
            background:
              'conic-gradient(from 0deg, rgba(178,197,255,0.75), rgba(0,82,204,0.65), rgba(252,130,12,0.72), rgba(255,216,184,0.65), rgba(0,61,155,0.55), rgba(178,197,255,0.75))',
          }}
        />

        {/* Soft translucent frosted glass lip wrapping the studio visual */}
        <div className="relative h-full rounded-[20px] p-1.5 bg-white/35 dark:bg-dark-surface-container/45 backdrop-blur-md">
          <div className="hero-showcase-media relative h-full min-h-[280px] sm:min-h-[360px] lg:min-h-[430px] rounded-[15px] overflow-hidden">
            <ResilientImage
              src={BRAND_ASSETS.heroWorkspace}
              alt="Kilalidus luxury architectural software engineering studio at twilight"
              className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-[1.035]"
              fallbackLabel="Kilalidus Architectural Engineering Studio"
              fallbackIcon="terminal"
              variant="dark"
              eager
            />

            {/* Soft atmospheric left-edge color feathering so the frame blends organically into the page */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-24 sm:w-28 bg-gradient-to-r from-[#B2C5FF]/28 via-[#0052CC]/10 to-transparent dark:from-[#000F3A]/45 dark:via-[#0052CC]/14 dark:to-transparent"
            />

            {/* Interactive pointer-tracking chromatic sheen */}
            <div
              ref={sheenRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: 0.28,
                background:
                  'radial-gradient(circle at 45% 45%, rgba(255, 255, 255, 0.22) 0%, rgba(178, 197, 255, 0.14) 24%, rgba(252, 130, 12, 0.10) 44%, transparent 68%)',
              }}
            />

            {/* Measured contrast scrim for crisp luxury caption legibility */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06112E]/88 via-[#06112E]/18 to-transparent"
            />

            {/* Quiet editorial studio caption bar */}
            <div className="absolute inset-x-0 bottom-0 px-5 sm:px-6 py-4 sm:py-5 flex flex-wrap items-end justify-between gap-3">
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-mono-sm text-brand-amber/95 tracking-wide">
                  Kilalidus Engineering Atelier
                </span>
                <span className="font-headline text-title-md text-white">
                  Bespoke Full-Stack Systems &amp; Cloud Architecture
                </span>
              </div>
              <div className="flex items-center gap-3 font-mono text-mono-sm text-dark-primary tabular-nums">
                <span>99.98% Uptime</span>
                <span aria-hidden="true" className="text-white/35">
                  ·
                </span>
                <span>42ms p95</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});
