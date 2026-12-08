import { MouseEvent, useState } from 'react';
import { BRAND_ASSETS } from '../data/kilalidusData';
import { ResilientImage } from './ResilientImage';

export function LuxuryHeroShowcase() {
  const [motion, setMotion] = useState({
    rx: 0,
    ry: 0,
    gx: 45,
    gy: 45,
    shiftX: 0,
    shiftY: 0,
    active: false,
  });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 5;
    const rx = (0.5 - py) * 4;
    setMotion({
      rx,
      ry,
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
      shiftX: (px - 0.5) * 38,
      shiftY: (py - 0.5) * 30,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setMotion({
      rx: 0,
      ry: 0,
      gx: 45,
      gy: 45,
      shiftX: 0,
      shiftY: 0,
      active: false,
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative h-full w-full"
      style={{ perspective: '1200px' }}
    >
      {/* Movable & autonomously drifting blurred color-harmony aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 sm:-inset-10 rounded-[36px] will-change-transform"
        style={{
          transform: `translate3d(${motion.shiftX.toFixed(1)}px, ${motion.shiftY.toFixed(1)}px, 0)`,
          transition: motion.active
            ? 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)'
            : 'transform 900ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Left-edge soft cobalt & periwinkle cloud that melts the boundary smoothly */}
        <div
          className="animate-aura-drift-1 absolute -left-8 top-4 h-[78%] w-[62%] rounded-full blur-3xl opacity-75 dark:opacity-65"
          style={{
            background:
              'radial-gradient(circle, rgba(0, 82, 204, 0.36) 0%, rgba(178, 197, 255, 0.32) 48%, transparent 76%)',
          }}
        />
        {/* Warm twilight amber & rose-gold cloud drifting smoothly across the edge */}
        <div
          className="animate-aura-drift-2 absolute -bottom-6 left-1/4 h-[68%] w-[62%] rounded-full blur-3xl opacity-70 dark:opacity-55"
          style={{
            background:
              'radial-gradient(circle, rgba(252, 130, 12, 0.30) 0%, rgba(255, 183, 134, 0.22) 45%, transparent 74%)',
          }}
        />
        {/* Deep sapphire atmospheric counter-glow */}
        <div
          className="animate-aura-drift-1 absolute -right-4 -top-6 h-[64%] w-[56%] rounded-full blur-3xl opacity-65 dark:opacity-70"
          style={{
            background:
              'radial-gradient(circle, rgba(12, 86, 208, 0.30) 0%, rgba(10, 26, 68, 0.22) 52%, transparent 76%)',
          }}
        />
      </div>

      {/* Smooth liquid-glass rotating chromatic perimeter instead of a hard opaque border */}
      <div
        className="relative h-full rounded-[22px] p-[2px] overflow-hidden will-change-transform shadow-[0_28px_72px_-26px_rgba(0,61,155,0.35),-18px_10px_54px_-20px_rgba(252,130,12,0.18)] dark:shadow-[0_30px_80px_-24px_rgba(0,11,47,0.85),-16px_8px_56px_-20px_rgba(0,82,204,0.32)]"
        style={{
          transform: `rotateX(${motion.rx.toFixed(2)}deg) rotateY(${motion.ry.toFixed(2)}deg)`,
          transition: motion.active
            ? 'transform 160ms cubic-bezier(0.16, 1, 0.3, 1)'
            : 'transform 600ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Slowly orbiting blurred multi-tone border spectrum */}
        <div
          aria-hidden="true"
          className="animate-aura-spin pointer-events-none absolute -inset-[55%] blur-md opacity-90"
          style={{
            background:
              'conic-gradient(from 0deg, rgba(178,197,255,0.75), rgba(0,82,204,0.65), rgba(252,130,12,0.72), rgba(255,216,184,0.65), rgba(0,61,155,0.55), rgba(178,197,255,0.75))',
          }}
        />

        {/* Soft translucent frosted glass lip wrapping the studio visual */}
        <div className="relative h-full rounded-[20px] p-1.5 bg-white/35 dark:bg-dark-surface-container/45 backdrop-blur-xl">
          <div className="hero-showcase-media relative h-full min-h-[280px] sm:min-h-[360px] lg:min-h-[430px] rounded-[15px] overflow-hidden">
            <ResilientImage
              src={BRAND_ASSETS.heroWorkspace}
              alt="Kilalidus luxury architectural software engineering studio at twilight"
              className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-[1.035]"
              fallbackLabel="Kilalidus Architectural Engineering Studio"
              fallbackIcon="terminal"
              variant="dark"
            />

            {/* Soft atmospheric left-edge color feathering so the frame blends organically into the page */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-24 sm:w-28 bg-gradient-to-r from-[#B2C5FF]/28 via-[#0052CC]/10 to-transparent dark:from-[#000F3A]/45 dark:via-[#0052CC]/14 dark:to-transparent"
            />

            {/* Interactive pointer-tracking blurred chromatic sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: motion.active ? 0.65 : 0.28,
                background: `radial-gradient(circle at ${motion.gx}% ${motion.gy}%, rgba(255, 255, 255, 0.22) 0%, rgba(178, 197, 255, 0.14) 24%, rgba(252, 130, 12, 0.10) 44%, transparent 68%)`,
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
}
