import { ReactNode, useEffect, useRef, useState } from 'react';

export type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'scale' | 'fade';

interface ScrollRevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  distance?: number;
  className?: string;
  immediate?: boolean;
}

// Shared single IntersectionObserver across all ScrollReveal instances to minimize overhead
let sharedObserver: IntersectionObserver | null = null;
const revealCallbacks = new WeakMap<Element, () => void>();

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (let i = 0; i < entries.length; i++) {
          const entry = entries[i];
          if (entry.isIntersecting) {
            const cb = revealCallbacks.get(entry.target);
            if (cb) {
              revealCallbacks.delete(entry.target);
              sharedObserver?.unobserve(entry.target);
              cb();
            }
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -36px 0px',
      }
    );
  }
  return sharedObserver;
}

// Shared reduced-motion subscription across all instances
let reducedMotionMql: MediaQueryList | null = null;
const reducedMotionListeners = new Set<(matches: boolean) => void>();

function getReducedMotionMatches(): boolean {
  if (typeof window === 'undefined') return false;
  if (!reducedMotionMql) {
    reducedMotionMql = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionMql.addEventListener('change', (e) => {
      reducedMotionListeners.forEach((fn) => fn(e.matches));
    });
  }
  return reducedMotionMql.matches;
}

function getHiddenTransform(direction: RevealDirection, distance: number): string {
  switch (direction) {
    case 'up':
      return `translate3d(0, ${distance}px, 0) scale(0.985)`;
    case 'down':
      return `translate3d(0, -${distance}px, 0) scale(0.985)`;
    case 'left':
      return `translate3d(${distance}px, 0, 0) scale(0.985)`;
    case 'right':
      return `translate3d(-${distance}px, 0, 0) scale(0.985)`;
    case 'scale':
      return 'translate3d(0, 18px, 0) scale(0.955)';
    case 'fade':
    default:
      return 'translate3d(0, 0, 0) scale(1)';
  }
}

export function ScrollReveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 1050,
  distance = 32,
  className = '',
  immediate = false,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState(getReducedMotionMatches);
  const [visible, setVisible] = useState(reducedMotion);
  // Once the reveal transition settles, release GPU compositing layers (will-change/filter)
  const [settled, setSettled] = useState(reducedMotion);

  useEffect(() => {
    const onChange = (matches: boolean) => {
      setReducedMotion(matches);
      if (matches) {
        setVisible(true);
        setSettled(true);
      }
    };
    reducedMotionListeners.add(onChange);
    return () => {
      reducedMotionListeners.delete(onChange);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(true);
      setSettled(true);
      return;
    }

    if (immediate) {
      const raf = window.requestAnimationFrame(() => {
        setVisible(true);
      });
      return () => window.cancelAnimationFrame(raf);
    }

    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
      const raf = window.requestAnimationFrame(() => {
        setVisible(true);
      });
      return () => window.cancelAnimationFrame(raf);
    }

    const observer = getSharedObserver();
    if (!observer) {
      setVisible(true);
      setSettled(true);
      return;
    }

    revealCallbacks.set(el, () => setVisible(true));
    observer.observe(el);
    return () => {
      revealCallbacks.delete(el);
      observer.unobserve(el);
    };
  }, [immediate, reducedMotion]);

  useEffect(() => {
    if (!visible || settled || reducedMotion) return;
    const timer = window.setTimeout(() => {
      setSettled(true);
    }, delay + duration + 80);
    return () => window.clearTimeout(timer);
  }, [visible, settled, reducedMotion, delay, duration]);

  const transitionStyle =
    reducedMotion || settled
      ? undefined
      : {
          opacity: visible ? 1 : 0,
          transform: visible
            ? 'translate3d(0, 0, 0) scale(1)'
            : getHiddenTransform(direction, distance),
          filter: visible ? 'blur(0px)' : 'blur(4px)',
          transitionProperty: 'opacity, transform, filter',
          transitionDuration: `${duration}ms`,
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          transitionDelay: `${delay}ms`,
          willChange: 'opacity, transform, filter',
        };

  return (
    <div ref={ref} style={transitionStyle} className={className}>
      {children}
    </div>
  );
}
