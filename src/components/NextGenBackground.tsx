import { useEffect, useRef } from 'react';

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

interface NextGenBackgroundProps {
  isDark: boolean;
}

export function NextGenBackground({ isDark }: NextGenBackgroundProps) {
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
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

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
    let paused = document.hidden;

    const buildNodes = () => {
      const area = width * height;
      const count = Math.max(34, Math.min(76, Math.floor(area / 21000)));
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
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildNodes();
      if (reducedMotion) {
        drawFrame(0);
      }
    };

    const drawAmbientOrbs = (t: number, dark: boolean) => {
      const clearStop = dark ? 'rgba(0, 15, 58, 0)' : 'rgba(250, 248, 255, 0)';

      // Soft cobalt luminous field (top-right drifting)
      const orb1X = width * (0.78 + Math.sin(t * 0.00028) * 0.08);
      const orb1Y = height * (0.2 + Math.cos(t * 0.00022) * 0.07);
      const r1 = Math.max(width, height) * 0.46;
      const g1 = ctx.createRadialGradient(orb1X, orb1Y, 0, orb1X, orb1Y, r1);
      g1.addColorStop(0, dark ? 'rgba(0, 82, 204, 0.28)' : 'rgba(0, 82, 204, 0.13)');
      g1.addColorStop(0.5, dark ? 'rgba(12, 86, 208, 0.12)' : 'rgba(178, 197, 255, 0.08)');
      g1.addColorStop(1, clearStop);
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      // Secondary deep-periwinkle field (bottom-left drifting)
      const orb2X = width * (0.18 + Math.cos(t * 0.00025) * 0.09);
      const orb2Y = height * (0.76 + Math.sin(t * 0.00031) * 0.08);
      const r2 = Math.max(width, height) * 0.44;
      const g2 = ctx.createRadialGradient(orb2X, orb2Y, 0, orb2X, orb2Y, r2);
      g2.addColorStop(0, dark ? 'rgba(25, 40, 82, 0.55)' : 'rgba(0, 61, 155, 0.10)');
      g2.addColorStop(0.55, dark ? 'rgba(0, 61, 155, 0.16)' : 'rgba(208, 217, 255, 0.12)');
      g2.addColorStop(1, clearStop);
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // Subtle warm amber spark field (center-right)
      const orb3X = width * (0.58 + Math.sin(t * 0.00019 + 1.4) * 0.14);
      const orb3Y = height * (0.52 + Math.cos(t * 0.00024 + 0.8) * 0.12);
      const r3 = Math.max(width, height) * 0.28;
      const g3 = ctx.createRadialGradient(orb3X, orb3Y, 0, orb3X, orb3Y, r3);
      g3.addColorStop(0, dark ? 'rgba(252, 130, 12, 0.13)' : 'rgba(252, 130, 12, 0.075)');
      g3.addColorStop(0.55, dark ? 'rgba(252, 130, 12, 0.03)' : 'rgba(252, 130, 12, 0.02)');
      g3.addColorStop(1, clearStop);
      ctx.fillStyle = g3;
      ctx.fillRect(0, 0, width, height);
    };

    const drawPerspectiveGrid = (t: number, dark: boolean) => {
      const spacing = 48;
      const offsetY = -(scrollOffset * 0.15) % spacing;
      const offsetX = Math.sin(t * 0.0002) * 8;

      ctx.fillStyle = dark ? 'rgba(178, 197, 255, 0.11)' : 'rgba(0, 61, 155, 0.075)';
      for (let x = ((offsetX % spacing) + spacing) % spacing; x < width; x += spacing) {
        for (let y = ((offsetY % spacing) + spacing) % spacing; y < height; y += spacing) {
          ctx.fillRect(x, y, 1.35, 1.35);
        }
      }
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

      const step = 28;
      for (const ribbon of ribbons) {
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

    const drawTopologyGraph = (t: number, dark: boolean) => {
      const linkDist = Math.min(185, Math.max(130, width * 0.125));
      const linkDistSq = linkDist * linkDist;
      const pointerRadius = 210;
      const pointerRadiusSq = pointerRadius * pointerRadius;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!reducedMotion) {
          n.baseX += n.vx;
          n.baseY += n.vy;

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

          n.x += (targetX - n.x) * 0.12;
          n.y += (targetY - n.y) * 0.12;
        }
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
              const pDistSq = (midX - pointer.x) ** 2 + (midY - pointer.y) ** 2;
              if (pDistSq < pointerRadiusSq) {
                boost = (1 - Math.sqrt(pDistSq) / pointerRadius) * 0.28;
              }
            }

            const alpha = Math.min(dark ? 0.5 : 0.42, ratio * (dark ? 0.22 : 0.17) + boost);
            const useAmber = (a.isAccent || b.isAccent) && boost > 0.08;

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = useAmber
              ? `rgba(252, 130, 12, ${alpha.toFixed(3)})`
              : dark
                ? `rgba(178, 197, 255, ${alpha.toFixed(3)})`
                : `rgba(0, 82, 204, ${alpha.toFixed(3)})`;
            ctx.lineWidth = boost > 0.05 ? 1.15 : 0.8;
            ctx.stroke();

            if (!reducedMotion && pulses.length < 18 && Math.random() < 0.00055) {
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

      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.progress += p.speed;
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
          ? `rgba(252, 130, 12, ${(glowAlpha * 0.92).toFixed(3)})`
          : dark
            ? `rgba(178, 197, 255, ${(glowAlpha * 0.92).toFixed(3)})`
            : `rgba(0, 82, 204, ${(glowAlpha * 0.82).toFixed(3)})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(px, py, 6.5, 0, Math.PI * 2);
        ctx.fillStyle = p.isAccent
          ? `rgba(252, 130, 12, ${(glowAlpha * 0.24).toFixed(3)})`
          : dark
            ? `rgba(178, 197, 255, ${(glowAlpha * 0.22).toFixed(3)})`
            : `rgba(0, 82, 204, ${(glowAlpha * 0.16).toFixed(3)})`;
        ctx.fill();
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const pulse = 0.72 + 0.28 * Math.sin(t * 0.0022 + n.phase);
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = n.isAccent
          ? `rgba(252, 130, 12, ${((dark ? 0.75 : 0.55) * pulse).toFixed(3)})`
          : dark
            ? `rgba(178, 197, 255, ${(0.56 * pulse).toFixed(3)})`
            : `rgba(0, 61, 155, ${(0.38 * pulse).toFixed(3)})`;
        ctx.fill();

        if (n.depth > 1.05) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.radius * 2.4, 0, Math.PI * 2);
          ctx.strokeStyle = n.isAccent
            ? `rgba(252, 130, 12, ${((dark ? 0.28 : 0.18) * pulse).toFixed(3)})`
            : dark
              ? `rgba(178, 197, 255, ${(0.22 * pulse).toFixed(3)})`
              : `rgba(0, 82, 204, ${(0.15 * pulse).toFixed(3)})`;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }
    };

    const drawSpatialWaves = (dark: boolean) => {
      for (let i = waves.length - 1; i >= 0; i--) {
        const w = waves[i];
        w.radius += (w.maxRadius - w.radius) * 0.055;
        w.alpha *= 0.945;

        if (w.alpha < 0.01) {
          waves.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
        ctx.strokeStyle = dark
          ? `rgba(178, 197, 255, ${(w.alpha * 0.36).toFixed(3)})`
          : `rgba(0, 82, 204, ${(w.alpha * 0.32).toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }
    };

    const drawFrame = (t: number) => {
      const dark = darkRef.current;
      ctx.clearRect(0, 0, width, height);

      pointer.x += (pointer.targetX - pointer.x) * 0.08;
      pointer.y += (pointer.targetY - pointer.y) * 0.08;

      drawAmbientOrbs(t, dark);
      drawPerspectiveGrid(t, dark);
      drawHarmonicWaves(t, dark);
      drawTopologyGraph(t, dark);
      drawSpatialWaves(dark);
    };

    const animate = (t: number) => {
      if (paused || reducedMotion) return;
      drawFrame(t);
      rafId = window.requestAnimationFrame(animate);
    };

    const startLoop = () => {
      if (reducedMotion) {
        drawFrame(0);
        return;
      }
      if (!paused && !rafId) {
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

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);
    reducedMotionQuery.addEventListener('change', handleReducedMotionChange);

    return () => {
      stopLoop();
      window.removeEventListener('resize', resize);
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
}
