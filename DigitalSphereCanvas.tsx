import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface SphereNode {
  x: number;
  y: number;
  z: number;
  hue: string;
  size: number;
}

export const DigitalSphereCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const nodeCount = 130;
    const nodes: SphereNode[] = [];
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    const colors = ['#38BDF8', '#2563EB', '#8B5CF6', '#E2E8F0'];

    for (let i = 0; i < nodeCount; i += 1) {
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      nodes.push({
        x: Math.cos(theta) * Math.sin(phi),
        y: Math.sin(theta) * Math.sin(phi),
        z: Math.cos(phi),
        hue: colors[i % colors.length],
        size: i % 7 === 0 ? 2.8 : 1.7,
      });
    }

    let pointerX = 0;
    let pointerY = 0;
    let rotY = 0.4;
    let rotX = 0.25;
    let rafId = 0;
    let isVisible = true;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const handlePointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.65;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.65;
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const renderFrame = () => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      if (!width || !height) {
        if (!prefersReducedMotion) rafId = requestAnimationFrame(renderFrame);
        return;
      }

      if (!isVisible && !prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      if (!prefersReducedMotion) {
        rotY += 0.0045 + pointerX * 0.004;
        rotX += (pointerY * 0.45 - (rotX - 0.22)) * 0.03;
      }

      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.34;

      // Ambient inner core halo
      const coreGlow = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius * 1.35);
      coreGlow.addColorStop(0, 'rgba(56, 189, 248, 0.24)');
      coreGlow.addColorStop(0.45, 'rgba(37, 99, 235, 0.12)');
      coreGlow.addColorStop(0.75, 'rgba(139, 92, 246, 0.07)');
      coreGlow.addColorStop(1, 'rgba(5, 8, 22, 0)');
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.35, 0, Math.PI * 2);
      ctx.fill();

      // Subtle tilted orbital rings
      const drawOrbit = (tiltX: number, tiltZ: number, scale: number, strokeStyle: string) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(tiltZ);
        ctx.scale(1, Math.cos(tiltX));
        ctx.beginPath();
        ctx.arc(0, 0, radius * scale, 0, Math.PI * 2);
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = 1.1;
        ctx.stroke();
        ctx.restore();
      };

      drawOrbit(1.08, 0.42 + rotY * 0.25, 1.24, 'rgba(56, 189, 248, 0.26)');
      drawOrbit(1.22, -0.58 - rotY * 0.18, 1.38, 'rgba(139, 92, 246, 0.22)');

      // Project 3D Fibonacci points
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const projected = nodes.map((n) => {
        const x1 = n.x * cosY - n.z * sinY;
        const z1 = n.z * cosY + n.x * sinY;
        const y2 = n.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + n.y * sinX;
        const depth = (z2 + 1.5) / 2.5;
        const perspective = 320 / (320 - z2 * radius * 0.45);
        return {
          px: cx + x1 * radius * perspective,
          py: cy + y2 * radius * perspective,
          z: z2,
          depth,
          hue: n.hue,
          size: n.size * perspective,
        };
      });

      projected.sort((a, b) => a.z - b.z);

      // Connect nearby front-facing vertices for geodesic lattice feel
      ctx.lineWidth = 0.7;
      for (let i = 0; i < projected.length; i += 1) {
        const a = projected[i];
        if (a.z < -0.25) continue;
        for (let j = i + 1; j < projected.length; j += 1) {
          const b = projected[j];
          if (b.z < -0.25) continue;
          const dx = a.px - b.px;
          const dy = a.py - b.py;
          const distSq = dx * dx + dy * dy;
          const threshold = radius * 0.46;
          if (distSq < threshold * threshold) {
            const alpha = (1 - Math.sqrt(distSq) / threshold) * 0.24 * ((a.depth + b.depth) / 2);
            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
            ctx.stroke();
          }
        }
      }

      // Draw glowing vertices
      for (const p of projected) {
        const alpha = Math.max(0.18, Math.min(0.98, p.depth));
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.hue;
        ctx.beginPath();
        ctx.arc(p.px, p.py, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handlePointerMove);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive 3D digital agency wireframe globe"
      role="img"
      className="h-full w-full block"
    />
  );
};
