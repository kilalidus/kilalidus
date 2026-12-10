import { memo, useEffect, useRef, useState } from 'react';

interface TrailPoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  radius: number;
  hue: 'blue' | 'amber';
}

interface ClickRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

type CursorMode = 'default' | 'interactive' | 'text';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], label[for], summary, .cursor-pointer';
const TEXT_INPUT_SELECTOR =
  'input:not([type="button"]):not([type="submit"]):not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable="true"]';
const DARK_SURFACE_SELECTOR = 'footer, .bg-brand-navy, .luxury-monolith, .hero-showcase-media';

export const CustomCursor = memo(function CustomCursor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const barsRef = useRef<HTMLDivElement | null>(null);

  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [pressed, setPressed] = useState(false);
  const [onDark, setOnDark] = useState(false);

  const stateRef = useRef({
    mouseX: -100,
    mouseY: -100,
    ringX: -100,
    ringY: -100,
    lastX: -100,
    lastY: -100,
    speed: 0,
    smoothedSpeed: 0,
    visible: false,
    mode: 'default' as CursorMode,
    onDark: false,
    pressed: false,
    angle: 0,
    trail: [] as TrailPoint[],
    ripples: [] as ClickRipple[],
    rafId: 0,
    active: false,
    canvasDirty: false,
    lastMoveTime: 0,
    lastTarget: null as Element | null,
  });

  useEffect(() => {
    const finePointerQuery = window.matchMedia('(pointer: fine)');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluateSupport = () => {
      const canEnable = finePointerQuery.matches && !reducedMotionQuery.matches;
      setEnabled(canEnable);
      if (!canEnable) {
        document.documentElement.classList.remove('has-custom-cursor');
      }
    };

    evaluateSupport();
    finePointerQuery.addEventListener('change', evaluateSupport);
    reducedMotionQuery.addEventListener('change', evaluateSupport);

    return () => {
      finePointerQuery.removeEventListener('change', evaluateSupport);
      reducedMotionQuery.removeEventListener('change', evaluateSupport);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const st = stateRef.current;
    let resizeTimer = 0;

    const resizeCanvas = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      st.canvasDirty = false;
    };

    const handleResize = () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resizeCanvas, 150);
    };

    resizeCanvas();
    window.addEventListener('resize', handleResize);

    const scheduleRender = () => {
      if (!st.active) {
        st.active = true;
        st.rafId = window.requestAnimationFrame(render);
      }
    };

    const render = (now: number) => {
      // Spring-follow ring
      const dx = st.mouseX - st.ringX;
      const dy = st.mouseY - st.ringY;
      st.ringX += dx * 0.2;
      st.ringY += dy * 0.2;

      // Smooth velocity for visualizer energy
      st.smoothedSpeed += (st.speed - st.smoothedSpeed) * 0.18;
      st.speed *= 0.82;
      st.angle = (st.angle + 1.4 + Math.min(st.smoothedSpeed * 0.14, 6)) % 360;

      // Update precision pointer immediately (compositor-only)
      if (pointerRef.current) {
        const scale = st.pressed ? 0.86 : st.mode === 'interactive' ? 1.08 : 1;
        pointerRef.current.style.transform = `translate3d(${st.mouseX}px, ${st.mouseY}px, 0) scale(${scale})`;
      }

      // Update reactive visualizer ring
      if (ringRef.current) {
        const speedBoost = Math.min(st.smoothedSpeed * 0.014, 0.35);
        const baseScale = st.pressed ? 0.82 : st.mode === 'interactive' ? 1.38 : 1;
        const ringScale = baseScale + speedBoost;
        ringRef.current.style.transform = `translate3d(${st.ringX}px, ${st.ringY}px, 0) translate(-50%, -50%) scale(${ringScale}) rotate(${st.angle}deg)`;
      }

      // Update mini frequency visualizer bars near cursor
      if (barsRef.current) {
        barsRef.current.style.transform = `translate3d(${st.ringX + 18}px, ${st.ringY + 14}px, 0)`;
        const children = barsRef.current.children;
        const t = now * 0.008;
        const energy = Math.min(
          1,
          st.smoothedSpeed / 22 + (st.mode === 'interactive' ? 0.45 : 0.12)
        );
        for (let i = 0; i < children.length; i++) {
          const bar = children[i] as HTMLElement;
          const wave = 0.35 + 0.65 * Math.abs(Math.sin(t + i * 1.15));
          const scaleY = Math.max(0.25, Math.min(1.35, 0.25 + wave * energy * 1.1));
          bar.style.transform = `scaleY(${scaleY.toFixed(3)})`;
        }
      }

      // Draw canvas visualizer trail & click ripples only when active or clearing final frame
      const hasCanvasEffects = st.trail.length > 0 || st.ripples.length > 0;
      if (ctx && canvas && (hasCanvasEffects || st.canvasDirty)) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        if (hasCanvasEffects) {
          st.canvasDirty = true;

          // Connected subtle spectrum filament + nodes
          if (st.trail.length > 1) {
            ctx.lineCap = 'round';
            for (let i = 1; i < st.trail.length; i++) {
              const p0 = st.trail[i - 1];
              const p1 = st.trail[i];
              const progress = p1.life / p1.maxLife;
              ctx.beginPath();
              ctx.moveTo(p0.x, p0.y);
              ctx.lineTo(p1.x, p1.y);
              ctx.strokeStyle =
                p1.hue === 'amber'
                  ? `rgba(252, 130, 12, ${(progress * 0.42).toFixed(2)})`
                  : st.onDark
                    ? `rgba(178, 197, 255, ${(progress * 0.45).toFixed(2)})`
                    : `rgba(0, 82, 204, ${(progress * 0.34).toFixed(2)})`;
              ctx.lineWidth = Math.max(1, progress * 2.4);
              ctx.stroke();
            }
          }

          // Decay & draw nodes
          for (let i = st.trail.length - 1; i >= 0; i--) {
            const p = st.trail[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vx *= 0.94;
            p.vy *= 0.94;
            p.life -= 1;

            if (p.life <= 0) {
              st.trail.splice(i, 1);
              continue;
            }

            const alpha = p.life / p.maxLife;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius * alpha, 0, Math.PI * 2);
            ctx.fillStyle =
              p.hue === 'amber'
                ? `rgba(252, 130, 12, ${(alpha * 0.72).toFixed(2)})`
                : st.onDark
                  ? `rgba(178, 197, 255, ${(alpha * 0.7).toFixed(2)})`
                  : `rgba(0, 61, 155, ${(alpha * 0.55).toFixed(2)})`;
            ctx.fill();
          }

          // Draw click shockwave ripples
          for (let i = st.ripples.length - 1; i >= 0; i--) {
            const r = st.ripples[i];
            r.radius += (r.maxRadius - r.radius) * 0.16;
            r.alpha *= 0.88;

            if (r.alpha < 0.02) {
              st.ripples.splice(i, 1);
              continue;
            }

            ctx.beginPath();
            ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(252, 130, 12, ${r.alpha.toFixed(2)})`;
            ctx.lineWidth = 1.75;
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(r.x, r.y, r.radius * 0.58, 0, Math.PI * 2);
            ctx.strokeStyle = st.onDark
              ? `rgba(178, 197, 255, ${(r.alpha * 0.75).toFixed(2)})`
              : `rgba(0, 82, 204, ${(r.alpha * 0.65).toFixed(2)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        } else {
          st.canvasDirty = false;
        }
      }

      // Settle to 0% CPU once pointer motion, spring, trail, and ripples finish (even on interactive hover after 650ms idle)
      const interactiveIdle = st.mode !== 'interactive' || now - st.lastMoveTime > 650;
      const settled =
        Math.abs(dx) < 0.15 &&
        Math.abs(dy) < 0.15 &&
        st.smoothedSpeed < 0.08 &&
        st.trail.length === 0 &&
        st.ripples.length === 0 &&
        !st.canvasDirty &&
        interactiveIdle;

      if (!settled && st.visible) {
        st.rafId = window.requestAnimationFrame(render);
      } else {
        st.active = false;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;

      const x = e.clientX;
      const y = e.clientY;
      st.lastMoveTime = performance.now();

      if (!st.visible) {
        st.visible = true;
        st.ringX = x;
        st.ringY = y;
        st.lastX = x;
        st.lastY = y;
        setVisible(true);
        document.documentElement.classList.add('has-custom-cursor');
      }

      const dist = Math.hypot(x - st.lastX, y - st.lastY);
      st.speed = Math.min(48, dist);
      st.mouseX = x;
      st.mouseY = y;

      // Spawn visualizer particles along motion path
      if (dist > 4) {
        const isInteractive = st.mode === 'interactive';
        st.trail.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6,
          life: 18,
          maxLife: 18,
          radius: isInteractive ? 2.8 : 2.1,
          hue: isInteractive || dist > 22 ? 'amber' : 'blue',
        });
        if (st.trail.length > 20) {
          st.trail.shift();
        }
      }

      st.lastX = x;
      st.lastY = y;

      // Detect hover context only when the hovered DOM element changes
      const target = e.target as Element | null;
      if (target && target !== st.lastTarget) {
        st.lastTarget = target;
        const isText = Boolean(target.closest(TEXT_INPUT_SELECTOR));
        const isInteractive = !isText && Boolean(target.closest(INTERACTIVE_SELECTOR));
        const nextMode: CursorMode = isText
          ? 'text'
          : isInteractive
            ? 'interactive'
            : 'default';

        if (nextMode !== st.mode) {
          st.mode = nextMode;
          setMode(nextMode);
        }

        const darkSurface =
          document.documentElement.classList.contains('dark') ||
          Boolean(target.closest(DARK_SURFACE_SELECTOR));
        if (darkSurface !== st.onDark) {
          st.onDark = darkSurface;
          setOnDark(darkSurface);
        }
      }

      scheduleRender();
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      st.lastMoveTime = performance.now();
      st.pressed = true;
      setPressed(true);
      st.ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        maxRadius: 44,
        alpha: 0.9,
      });
      scheduleRender();
    };

    const handlePointerUp = () => {
      st.pressed = false;
      setPressed(false);
      scheduleRender();
    };

    const handlePointerLeave = () => {
      st.visible = false;
      st.lastTarget = null;
      setVisible(false);
      document.documentElement.classList.remove('has-custom-cursor');
    };

    const themeObserver = new MutationObserver(() => {
      st.lastTarget = null;
      const globalDark = document.documentElement.classList.contains('dark');
      if (globalDark !== st.onDark) {
        st.onDark = globalDark;
        setOnDark(globalDark);
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);

    return () => {
      themeObserver.disconnect();
      if (resizeTimer) window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
      if (st.rafId) {
        window.cancelAnimationFrame(st.rafId);
      }
      st.active = false;
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, [enabled]);

  if (!enabled) return null;

  const isText = mode === 'text';
  const isInteractive = mode === 'interactive';
  const primaryFill = onDark ? '#B2C5FF' : '#003D9B';
  const accentFill = '#FC820C';
  const strokeColor = onDark ? '#000F3A' : '#FFFFFF';

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[60] pointer-events-none transition-opacity duration-150 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Spectrum trail & click ripple visualizer canvas */}
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none" />

      {/* Rotating segmented visualizer halo */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 pointer-events-none will-change-transform transition-opacity duration-150 ${
          isText ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <svg
          width="42"
          height="42"
          viewBox="0 0 42 42"
          fill="none"
          className="overflow-visible"
        >
          <circle
            cx="21"
            cy="21"
            r="16"
            stroke={isInteractive ? accentFill : primaryFill}
            strokeWidth={isInteractive ? '1.8' : '1.3'}
            strokeDasharray={isInteractive ? '16 6 8 6' : '10 8'}
            strokeLinecap="round"
            opacity={isInteractive ? '0.92' : '0.55'}
          />
          <circle
            cx="21"
            cy="21"
            r="11"
            stroke={onDark ? '#DBE1FF' : '#0052CC'}
            strokeWidth="0.9"
            strokeDasharray="4 6"
            opacity={isInteractive ? '0.65' : '0.35'}
          />
          {isInteractive && (
            <>
              <circle cx="21" cy="5" r="2" fill={accentFill} />
              <circle cx="21" cy="37" r="1.8" fill={primaryFill} />
            </>
          )}
        </svg>
      </div>

      {/* Live velocity micro-equalizer visualizer bars */}
      <div
        ref={barsRef}
        className={`fixed top-0 left-0 pointer-events-none flex items-end gap-[2px] h-3 will-change-transform transition-opacity duration-150 ${
          isText ? 'opacity-0' : 'opacity-90'
        }`}
      >
        <span
          className={`w-[2px] h-2.5 rounded-full origin-bottom will-change-transform ${
            onDark ? 'bg-dark-primary' : 'bg-light-primary'
          }`}
        />
        <span className="w-[2px] h-3 rounded-full origin-bottom will-change-transform bg-brand-amber" />
        <span
          className={`w-[2px] h-2.5 rounded-full origin-bottom will-change-transform ${
            onDark ? 'bg-dark-primary' : 'bg-brand-blue'
          }`}
        />
        <span
          className={`w-[2px] h-2 rounded-full origin-bottom will-change-transform ${
            isInteractive ? 'bg-brand-amber' : onDark ? 'bg-dark-primary' : 'bg-light-primary'
          }`}
        />
      </div>

      {/* Precision geometric SVG cursor icon */}
      <div
        ref={pointerRef}
        className={`fixed top-0 left-0 pointer-events-none will-change-transform transition-opacity duration-100 ${
          isText ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <svg
          width="26"
          height="26"
          viewBox="0 0 26 26"
          fill="none"
          className="drop-shadow-[0_2px_6px_rgba(10,26,68,0.28)]"
          style={{ transform: 'translate(-2px, -2px)' }}
        >
          {/* Crisp engineered geometric pointer */}
          <path
            d="M3 2.5L21.5 11.2L13.6 13.7L11.1 21.6L3 2.5Z"
            fill={isInteractive ? accentFill : primaryFill}
            stroke={strokeColor}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Inner precision facet */}
          <path
            d="M5.6 5.4L12.5 12.3L10.9 17.4L5.6 5.4Z"
            fill={isInteractive ? '#311300' : onDark ? '#002B73' : '#0052CC'}
            opacity="0.35"
          />
          {/* Tip indicator dot */}
          <circle
            cx="3.2"
            cy="2.7"
            r={pressed ? '2.1' : '1.5'}
            fill={isInteractive ? primaryFill : accentFill}
          />
        </svg>
      </div>
    </div>
  );
});
