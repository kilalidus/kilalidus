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
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [visible, setVisible] = useState(reducedMotion);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => {
      setReducedMotion(query.matches);
      if (query.matches) setVisible(true);
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(true);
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

    // Immediately reveal if already within viewport on initial paint
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
      const raf = window.requestAnimationFrame(() => {
        setVisible(true);
      });
      return () => window.cancelAnimationFrame(raf);
    }

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -36px 0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate, reducedMotion]);

  const transitionStyle = reducedMotion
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
      };

  return (
    <div
      ref={ref}
      style={transitionStyle}
      className={`will-change-[opacity,transform,filter] ${className}`}
    >
      {children}
    </div>
  );
}
