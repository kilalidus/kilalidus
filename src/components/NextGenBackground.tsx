import { memo, useEffect, useRef } from 'react';

interface GraphNode {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  radius: number;
  depth: number;
  phase: number;
  isAccent: boolean;
}

interface SignalPulse {
  fromIndex: number;
  toIndex: number;
  progress: number;
  speed: number;
  isAccent: boolean;
}

interface SpatialWave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

interface ThemeSpriteCache {
  dark: boolean;
  orbs: [HTMLCanvasElement, HTMLCanvasElement, HTMLCanvasElement];
  gridPattern: CanvasPattern | null;
}

interface NextGenBackgroundProps {
  isDark: boolean;
}

function createOrbSprite(
  innerColor: string,
  midColor: string,
  midStop: number,
  outerColor: string
): HTMLCanvasElement {
  const size = 256;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const octx = off.getContext('2d');
  if (octx) {
    const half = size * 0.5;
    const g = octx.createRadialGradient(half, half, 0, half, half, half);
    g.addColorStop(0, innerColor);
    g.addColorStop(midStop, midColor);
    g.addColorStop(1, outerColor);
    octx.fillStyle = g;
    octx.fillRect(0, 0, size, size);
  }
  return off;
}

function createGridPattern(
  ctx: CanvasRenderingContext2D,
  dark: boolean
): CanvasPattern | null {
  const spacing = 48;
  const tile = document.createElement('canvas');
  tile.width = spacing;
  tile.height = spacing;
  const tctx = tile.getContext('2d');
  if (!tctx) return null;
  tctx.fillStyle = dark ? 'rgba(178, 197, 255, 0.11)' : 'rgba(0, 61, 155, 0.075)';
  tctx.fillRect(0, 0, 1.35, 1.35);
  return ctx.createPattern(tile, 'repeat');
}

function buildThemeSprites(ctx: CanvasRenderingContext2D, dark: boolean): ThemeSpriteCache {
  const clearStop = dark ? 'rgba(0, 15, 58, 0)' : 'rgba(250, 248, 255, 0)';
  const orb1 = createOrbSprite(
    dark ? 'rgba(0, 82, 204, 0.28)' : 'rgba(0, 82, 204, 0.13)',
    dark ? 'rgba(12, 86, 208, 0.12)' : 'rgba(178, 197, 255, 0.08)',
    0.5,
    clearStop
  );
  const orb2 = createOrbSprite(
    dark ? 'rgba(25, 40, 82, 0.55)' : 'rgba(0, 61, 155, 0.10)',
    dark ? 'rgba(0, 61, 155, 0.16)' : 'rgba(208, 217, 255, 0.12)',
    0.55,
    clearStop
  );
  const orb3 = createOrbSprite(
    dark ? 'rgba(252, 130, 12, 0.13)' : 'rgba(252, 130, 12, 0.075)',
    dark ? 'rgba(252, 130, 12, 0.03)' : 'rgba(252, 130, 12, 0.02)',
    0.55,
    clearStop
  );
  return {
    dark,
    orbs: [orb1, orb2, orb3],
    gridPattern: createGridPattern(ctx, dark),
  };
}

export const NextGenBackground = memo(function NextGenBackground({
  isDark,
}: NextGenBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const darkRef = useRef(isDark);

  useEffect(() => {
    darkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = reducedMotionQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    // Cap ambient background DPR at 1.25 to save ~61% VRAM & pixel fill cost with crisp visuals
    let dpr = Math.min(window.devicePixelRatio || 1, 1.25);

    const pointer = {
      x: width * 0.5,
      y: height * 0.35,
      targetX: width * 0.5,
      targetY: height * 0.35,
      active: false,
    };

    let scrollOffset = window.scrollY;
    let nodes: GraphNode[] = [];
    let pulses: SignalPulse[] = [];
    let waves: SpatialWave[] = [];
    let rafId = 0;
    let resizeTimer = 0;
    let paused = document.hidden;
    let lastDrawTime = 0;
    let sprites = buildThemeSprites(ctx, darkRef.current);

    // Pre-allocated edge batch buckets to avoid per-frame allocations & minimize draw calls
    const edgeBuckets: [number[], number[], number[], number[], number[]] = [[], [], [], [], []];

    const isLowCoreDevice =
      typeof navigator !== 'undefined' &&
      typeof navigator.hardwareConcurrency === 'number' &&
      navigator.hardwareConcurrency <= 4;

    const buildNodes = () => {
      const area = width * height;
      const densityDivisor = isLowCoreDevice ? 40000 : 32000;
      const maxCount = isLowCoreDevice ? 36 : 48;
      const count = Math.max(22, Math.min(maxCount, Math.floor(area / densityDivisor)));
      nodes = Array.from({ length: count }, (_, idx) => {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const depth = 0.45 + Math.random() * 0.85;
        return {
          x,
          y,
          baseX: x,
          baseY: y,
          vx: (Math.random() - 0.5) * 0.32 * depth,
          vy: (Math.random() - 0.5) * 0.28 * depth,
          radius: 1.5 + depth * 1.4,
          depth,
          phase: Math.random() * Math.PI * 2,
          isAccent: idx % 7 === 0,
        };
      });
      pulses = [];
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildNodes();
      if (reducedMotion) {
        drawFrame(0, 1);
      }
    };

    const handleResize = () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 150);
    };

    const drawAmbientOrbs = (t: number) => {
      const maxDim = Math.max(width, height);
      const [orb1, orb2, orb3] = sprites.orbs;

      const orb1X = width * (0.78 + Math.sin(t * 0.00028) * 0.08);
      const orb1Y = height * (0.2 + Math.cos(t * 0.00022) * 0.07);
      const r1 = maxDim * 0.46;
      ctx.drawImage(orb1, orb1X - r1, orb1Y - r1, r1 * 2, r1 * 2);

      const orb2X = width * (0.18 + Math.cos(t * 0.00025) * 0.09);
      const orb2Y = height * (0.76 + Math.sin(t * 0.00031) * 0.08);
      const r2 = maxDim * 0.44;
      ctx.drawImage(orb2, orb2X - r2, orb2Y - r2, r2 * 2, r2 * 2);

      const orb3X = width * (0.58 + Math.sin(t * 0.00019 + 1.4) * 0.14);
      const orb3Y = height * (0.52 + Math.cos(t * 0.00024 + 0.8) * 0.12);
      const r3 = maxDim * 0.28;
      ctx.drawImage(orb3, orb3X - r3, orb3Y - r3, r3 * 2, r3 * 2);
    };

    const drawPerspectiveGrid = (t: number) => {
      if (!sprites.gridPattern) return;
      const spacing = 48;
      const offsetY = ((-(scrollOffset * 0.15) % spacing) + spacing) % spacing;
      const offsetX = ((Math.sin(t * 0.0002) * 8) % spacing + spacing) % spacing;

      ctx.save();
      ctx.translate(offsetX - spacing, offsetY - spacing);
      ctx.fillStyle = sprites.gridPattern;
      ctx.fillRect(0, 0, width + spacing * 2, height + spacing * 2);
      ctx.restore();
    };

    const drawHarmonicWaves = (t: number, dark: boolean) => {
      const ribbons = [
        {
          baseY: height * 0.28,
          amp: 30,
          freq: 0.0024,
          speed: 0.00055,
          color: dark ? 'rgba(178, 197, 255, 0.20)' : 'rgba(0, 82, 204, 0.14)',
          width: 1.5,
        },
        {
          baseY: height * 0.34,
          amp: 24,
          freq: 0.0031,
          speed: -0.00042,
          color: dark ? 'rgba(0, 82, 204, 0.22)' : 'rgba(0, 61, 155, 0.09)',
          width: 1.1,
        },
        {
          baseY: height * 0.66,
          amp: 34,
          freq: 0.0021,
          speed: 0.00048,
          color: dark ? 'rgba(252, 130, 12, 0.19)' : 'rgba(252, 130, 12, 0.12)',
          width: 1.35,
        },
        {
          baseY: height * 0.72,
          amp: 22,
          freq: 0.0029,
          speed: -0.00038,
          color: dark ? 'rgba(178, 197, 255, 0.13)' : 'rgba(0, 82, 204, 0.08)',
          width: 1.0,
        },
      ];

      const step = 36;
      for (let r = 0; r < ribbons.length; r++) {
        const ribbon = ribbons[r];
        ctx.beginPath();
        for (let x = -step; x <= width + step; x += step) {
          const wave1 = Math.sin(x * ribbon.freq + t * ribbon.speed) * ribbon.amp;
          const wave2 =
            Math.cos(x * ribbon.freq * 1.8 - t * ribbon.speed * 0.7) * (ribbon.amp * 0.42);
          let pointerBend = 0;
          if (pointer.active) {
            const dx = x - pointer.x;
            const dy = ribbon.baseY - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 48000) {
              const force = 1 - Math.sqrt(distSq) / 219;
              pointerBend = (pointer.y - ribbon.baseY) * force * 0.28;
            }
          }
          const y = ribbon.baseY + wave1 + wave2 + pointerBend;
          if (x === -step) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.strokeStyle = ribbon.color;
        ctx.lineWidth = ribbon.width;
        ctx.stroke();
      }
    };

    const drawTopologyGraph = (t: number, dark: boolean, dtScale: number) => {
      const linkDist = Math.min(185, Math.max(130, width * 0.125));
      const linkDistSq = linkDist * linkDist;
      const pointerRadius = 210;
      const pointerRadiusSq = pointerRadius * pointerRadius;
      const ease = Math.min(0.35, 0.12 * dtScale);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!reducedMotion) {
          n.baseX += n.vx * dtScale;
          n.baseY += n.vy * dtScale;

          if (n.baseX < -24) n.baseX = width + 24;
          if (n.baseX > width + 24) n.baseX = -24;
          if (n.baseY < -24) n.baseY = height + 24;
          if (n.baseY > height + 24) n.baseY = -24;

          const floatX = Math.sin(t * 0.0008 + n.phase) * 6 * n.depth;
          const floatY = Math.cos(t * 0.0007 + n.phase) * 6 * n.depth;
          let targetX = n.baseX + floatX;
          let targetY = n.baseY + floatY;

          if (pointer.active) {
            const dx = pointer.x - targetX;
            const dy = pointer.y - targetY;
            const dSq = dx * dx + dy * dy;
            if (dSq < pointerRadiusSq && dSq > 1) {
              const d = Math.sqrt(dSq);
              const pull = (1 - d / pointerRadius) * 20 * n.depth;
              targetX += (dx / d) * pull;
              targetY += (dy / d) * pull;
            }
          }

          n.x += (targetX - n.x) * ease;
          n.y += (targetY - n.y) * ease;
        }
      }

      // Clear pre-allocated edge buckets
      for (let b = 0; b < edgeBuckets.length; b++) {
        edgeBuckets[b].length = 0;
      }

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < linkDistSq) {
            const ratio = 1 - Math.sqrt(distSq) / linkDist;
            let boost = 0;
            if (pointer.active) {
              const midX = (a.x + b.x) * 0.5;
              const midY = (a.y + b.y) * 0.5;
              const pdx = midX - pointer.x;
              const pdy = midY - pointer.y;
              const pDistSq = pdx * pdx + pdy * pdy;
              if (pDistSq < pointerRadiusSq) {
                boost = (1 - Math.sqrt(pDistSq) / pointerRadius) * 0.28;
              }
            }

            const alpha = Math.min(dark ? 0.5 : 0.42, ratio * (dark ? 0.22 : 0.17) + boost);
            const useAmber = (a.isAccent || b.isAccent) && boost > 0.08;

            const bucketIdx = useAmber
              ? 4
              : alpha < 0.09
                ? 0
                : alpha < 0.16
                  ? 1
                  : alpha < 0.26
                    ? 2
                    : 3;
            edgeBuckets[bucketIdx].push(a.x, a.y, b.x, b.y);

            if (!reducedMotion && pulses.length < 14 && Math.random() < 0.00085 * dtScale) {
              pulses.push({
                fromIndex: i,
                toIndex: j,
                progress: 0,
                speed: 0.012 + Math.random() * 0.014,
                isAccent: a.isAccent || b.isAccent || Math.random() < 0.35,
              });
            }
          }
        }
      }

      // Draw all edges in 5 batched stroke calls instead of 150+ individual strokes
      const bucketStyles = dark
        ? [
            'rgba(178, 197, 255, 0.065)',
            'rgba(178, 197, 255, 0.125)',
            'rgba(178, 197, 255, 0.21)',
            'rgba(178, 197, 255, 0.36)',
            'rgba(252, 130, 12, 0.36)',
          ]
        : [
            'rgba(0, 82, 204, 0.055)',
            'rgba(0, 82, 204, 0.11)',
            'rgba(0, 82, 204, 0.19)',
            'rgba(0, 82, 204, 0.32)',
            'rgba(252, 130, 12, 0.34)',
          ];

      for (let b = 0; b < edgeBuckets.length; b++) {
        const coords = edgeBuckets[b];
        if (coords.length === 0) continue;
        ctx.beginPath();
        for (let k = 0; k < coords.length; k += 4) {
          ctx.moveTo(coords[k], coords[k + 1]);
          ctx.lineTo(coords[k + 2], coords[k + 3]);
        }
        ctx.strokeStyle = bucketStyles[b];
        ctx.lineWidth = b >= 3 ? 1.15 : 0.8;
        ctx.stroke();
      }

      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.progress += p.speed * dtScale;
        const a = nodes[p.fromIndex];
        const b = nodes[p.toIndex];
        if (!a || !b || p.progress >= 1) {
          pulses.splice(i, 1);
          continue;
        }

        const dx = b.x - a.x;
        const dy = b.y - a.y;
        if (dx * dx + dy * dy > linkDistSq * 1.4) {
          pulses.splice(i, 1);
          continue;
        }

        const px = a.x + dx * p.progress;
        const py = a.y + dy * p.progress;
        const glowAlpha = Math.sin(p.progress * Math.PI);

        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = p.isAccent
          ? `rgba(252, 130, 12, ${(glowAlpha * 0.92).toFixed(2)})`
          : dark
            ? `rgba(178, 197, 255, ${(glowAlpha * 0.92).toFixed(2)})`
            : `rgba(0, 82, 204, ${(glowAlpha * 0.82).toFixed(2)})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(px, py, 6.5, 0, Math.PI * 2);
        ctx.fillStyle = p.isAccent
          ? `rgba(252, 130, 12, ${(glowAlpha * 0.24).toFixed(2)})`
          : dark
            ? `rgba(178, 197, 255, ${(glowAlpha * 0.22).toFixed(2)})`
            : `rgba(0, 82, 204, ${(glowAlpha * 0.16).toFixed(2)})`;
        ctx.fill();
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const pulse = 0.72 + 0.28 * Math.sin(t * 0.0022 + n.phase);
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = n.isAccent
          ? `rgba(252, 130, 12, ${((dark ? 0.75 : 0.55) * pulse).toFixed(2)})`
          : dark
            ? `rgba(178, 197, 255, ${(0.56 * pulse).toFixed(2)})`
            : `rgba(0, 61, 155, ${(0.38 * pulse).toFixed(2)})`;
        ctx.fill();

        if (n.depth > 1.05) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.radius * 2.4, 0, Math.PI * 2);
          ctx.strokeStyle = n.isAccent
            ? `rgba(252, 130, 12, ${((dark ? 0.28 : 0.18) * pulse).toFixed(2)})`
            : dark
              ? `rgba(178, 197, 255, ${(0.22 * pulse).toFixed(2)})`
              : `rgba(0, 82, 204, ${(0.15 * pulse).toFixed(2)})`;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }
    };

    const drawSpatialWaves = (dark: boolean, dtScale: number) => {
      const decay = Math.pow(0.945, dtScale);
      const grow = Math.min(0.25, 0.055 * dtScale);
      for (let i = waves.length - 1; i >= 0; i--) {
        const w = waves[i];
        w.radius += (w.maxRadius - w.radius) * grow;
        w.alpha *= decay;

        if (w.alpha < 0.01) {
          waves.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
        ctx.strokeStyle = dark
          ? `rgba(178, 197, 255, ${(w.alpha * 0.36).toFixed(2)})`
          : `rgba(0, 82, 204, ${(w.alpha * 0.32).toFixed(2)})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }
    };

    const drawFrame = (t: number, dtScale: number) => {
      const dark = darkRef.current;
      if (sprites.dark !== dark) {
        sprites = buildThemeSprites(ctx, dark);
      }

      ctx.clearRect(0, 0, width, height);

      const pointerEase = Math.min(0.28, 0.08 * dtScale);
      pointer.x += (pointer.targetX - pointer.x) * pointerEase;
      pointer.y += (pointer.targetY - pointer.y) * pointerEase;

      drawAmbientOrbs(t);
      drawPerspectiveGrid(t);
      drawHarmonicWaves(t, dark);
      drawTopologyGraph(t, dark, dtScale);
      drawSpatialWaves(dark, dtScale);
    };

    // Pace ambient background at ~30 FPS (smooth, low power) with delta-time normalized motion
    const FRAME_INTERVAL = 1000 / 30;

    const animate = (t: number) => {
      if (paused || reducedMotion) return;
      const elapsed = lastDrawTime ? t - lastDrawTime : FRAME_INTERVAL;
      if (elapsed >= FRAME_INTERVAL - 2) {
        const dtScale = Math.min(3, Math.max(0.5, elapsed / 16.667));
        lastDrawTime = t;
        drawFrame(t, dtScale);
      }
      rafId = window.requestAnimationFrame(animate);
    };

    const startLoop = () => {
      if (reducedMotion) {
        drawFrame(0, 1);
        return;
      }
      if (!paused && !rafId) {
        lastDrawTime = 0;
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (reducedMotion) return;
      waves.push({
        x: e.clientX,
        y: e.clientY,
        radius: 12,
        maxRadius: 220,
        alpha: 0.75,
      });
      if (waves.length > 5) {
        waves.shift();
      }
    };

    const handleScroll = () => {
      scrollOffset = window.scrollY;
    };

    const handleVisibility = () => {
      paused = document.hidden;
      if (paused) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const handleReducedMotionChange = () => {
      reducedMotion = reducedMotionQuery.matches;
      stopLoop();
      startLoop();
    };

    resize();
    startLoop();

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);
    reducedMotionQuery.addEventListener('change', handleReducedMotionChange);

    return () => {
      stopLoop();
      if (resizeTimer) window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('visibilitychange', handleVisibility);
      reducedMotionQuery.removeEventListener('change', handleReducedMotionChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-light-surface dark:bg-dark-surface transition-colors duration-300"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
});
