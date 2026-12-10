import { memo, useEffect, useRef } from 'react';

interface ScrollProgressBarProps {
  routeKey: string;
}

export const ScrollProgressBar = memo(function ScrollProgressBar({
  routeKey,
}: ScrollProgressBarProps) {
  const fillRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = reducedMotionQuery.matches;

    let current = 0;
    let target = 0;
    let rafId = 0;

    const getScrollRatio = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight);
      if (maxScroll <= 0) return 0;
      return Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const applyVisuals = (value: number) => {
      const clamped = Math.min(1, Math.max(0, value));
      if (fillRef.current) {
        fillRef.current.style.transform = `scaleX(${clamped.toFixed(4)})`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${(clamped * 100).toFixed(2)}vw, 0, 0)`;
        glowRef.current.style.opacity = clamped > 0.005 ? '1' : '0';
      }
      if (trackRef.current) {
        trackRef.current.style.opacity = clamped > 0.002 ? '1' : '0';
      }
    };

    const tick = () => {
      const diff = target - current;
      if (reducedMotion || Math.abs(diff) < 0.0005) {
        current = target;
        applyVisuals(current);
        rafId = 0;
        return;
      }

      current += diff * 0.22;
      applyVisuals(current);
      rafId = window.requestAnimationFrame(tick);
    };

    const updateTarget = () => {
      target = getScrollRatio();
      if (reducedMotion) {
        current = target;
        applyVisuals(current);
        return;
      }
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleMotionChange = () => {
      reducedMotion = reducedMotionQuery.matches;
      updateTarget();
    };

    // Reset immediately when route changes
    current = getScrollRatio();
    target = current;
    applyVisuals(current);

    window.addEventListener('scroll', updateTarget, { passive: true });
    window.addEventListener('resize', updateTarget, { passive: true });
    reducedMotionQuery.addEventListener('change', handleMotionChange);

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => updateTarget())
        : null;
    resizeObserver?.observe(document.documentElement);

    return () => {
      window.removeEventListener('scroll', updateTarget);
      window.removeEventListener('resize', updateTarget);
      reducedMotionQuery.removeEventListener('change', handleMotionChange);
      resizeObserver?.disconnect();
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [routeKey]);

  return (
    <div
      ref={trackRef}
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[3px] pointer-events-none bg-light-surface-container/60 dark:bg-dark-surface-container/70 transition-opacity duration-150 opacity-0"
    >
      <div
        ref={fillRef}
        className="h-full w-full origin-left will-change-transform bg-gradient-to-r from-light-primary via-brand-blue to-brand-amber dark:from-dark-primary dark:via-brand-blue dark:to-brand-amber"
        style={{ transform: 'scaleX(0)' }}
      />
      <div
        ref={glowRef}
        className="fixed top-0 left-0 -ml-3 h-[3px] w-6 rounded-full bg-brand-amber/90 blur-[2px] will-change-transform transition-opacity duration-150 opacity-0"
        style={{ transform: 'translate3d(0, 0, 0)' }}
      />
    </div>
  );
});
