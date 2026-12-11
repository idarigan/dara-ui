import React, { useEffect, useRef, useCallback } from "react";
import {
  backgroundLayerStyle,
  backgroundCanvasStyle,
} from "../shared/backgroundLayer";

export interface ParticlesProps {
  /**
   * Number of particles
   * @default 60
   */
  count?: number;
  /**
   * Particle colors - one color string or an array of colors
   * Replaces the theme colors when provided
   * @default theme tokens (primary, secondary, accent, text)
   */
  colors?: string | string[];
  /**
   * Opacity of the whole layer (0-1)
   * @default 0.5
   */
  opacity?: number;
  /**
   * Blur of the whole layer in pixels
   * @default 0
   */
  blur?: number;
  /**
   * Opacity range per particle [min, max]
   * @default [0.15, 0.5]
   */
  opacityRange?: [number, number];
  /**
   * Size range [min, max] in pixels
   * @default [0.5, 2.5]
   */
  sizeRange?: [number, number];
  /**
   * Speed range [min, max]
   * @default [0.1, 0.4]
   */
  speedRange?: [number, number];
  /**
   * Particles are pushed away by the mouse pointer
   * @default true
   */
  interactive?: boolean;
  /**
   * Pointer influence radius in pixels
   * @default 140
   */
  interactionRadius?: number;
  /**
   * Pointer push strength multiplier
   * @default 1
   */
  interactionStrength?: number;
  /**
   * Additional className
   */
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  dx: number;
  dy: number;
  vx: number;
  vy: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  colorIndex: number;
}

// ============================================
// CONSTANTS
// ============================================

const DEFAULT_COLORS = [
  "var(--color-primary)",
  "var(--color-secondary)",
  "var(--color-accent)",
  "var(--color-text-primary)",
];
const DEFAULT_OPACITY: [number, number] = [0.15, 0.5];
const DEFAULT_SIZE: [number, number] = [0.5, 2.5];
const DEFAULT_SPEED: [number, number] = [0.1, 0.4];
const LEVELS = 4;
const FPS = 30;

// ============================================
// HELPERS
// ============================================

const normalizeColors = (colors?: string | string[]): string[] => {
  const list = (Array.isArray(colors) ? colors : colors ? [colors] : []).filter(
    Boolean,
  );
  return list.length > 0 ? list : DEFAULT_COLORS;
};

// Resolve CSS custom properties to concrete color strings
const resolveToken = (value: string): string => {
  const trimmed = value.trim();
  if (!trimmed.startsWith("var(")) return trimmed;
  const [name, fallback] = trimmed.slice(4, -1).split(/,(.+)/);
  const resolved = getComputedStyle(document.documentElement)
    .getPropertyValue(name.trim())
    .trim();
  return resolved || (fallback ? resolveToken(fallback) : "#ffffff");
};

/**
 * Dara UI Particles - Animated starfield/particle background
 *
 * Features:
 * - Configurable particle count, colors, sizes, and speeds
 * - Theme-aware default colors that follow the active theme tokens
 * - One color or many, passed as a string or an array
 * - Layer opacity and blur control
 * - Particles drawn in a few batches, one fill per color and opacity level
 * - Frame rate cap with time-based motion
 * - Optional mouse interaction with a single cheap distance check per particle
 * - Pauses while the tab is hidden and respects reduced motion
 * - Particles are created once (and on width change / count change only)
 * - Sized by its own fixed box, so it can never stretch the page
 * - Safe under frequent parent re-renders (e.g. controlled Range)
 */
export const Particles: React.FC<ParticlesProps> = React.memo(
  ({
    count = 60,
    colors,
    opacity = 0.5,
    blur = 0,
    opacityRange = DEFAULT_OPACITY,
    sizeRange = DEFAULT_SIZE,
    speedRange = DEFAULT_SPEED,
    interactive = true,
    interactionRadius = 140,
    interactionStrength = 1,
    className = "",
  }) => {
    const wrapperRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particlesRef = useRef<Particle[]>([]);
    const groupsRef = useRef<Particle[][]>([]);
    const paletteRef = useRef<string[]>([]);
    const animationIdRef = useRef<number>(0);
    const pointerRef = useRef({ x: -9999, y: -9999, active: false });

    const colorList = normalizeColors(colors);
    const colorKey = colorList.join("|");

    // Keep latest config in refs so resize can use them without effect churn
    const configRef = useRef({
      count,
      colorList,
      opacityRange,
      sizeRange,
      speedRange,
      interactive,
      interactionRadius,
      interactionStrength,
    });
    configRef.current = {
      count,
      colorList,
      opacityRange,
      sizeRange,
      speedRange,
      interactive,
      interactionRadius,
      interactionStrength,
    };

    const resizeCanvas = useCallback(() => {
      const wrapper = wrapperRef.current;
      const canvas = canvasRef.current;
      if (!wrapper || !canvas) return false;

      const width = Math.max(1, wrapper.clientWidth);
      const height = Math.max(1, wrapper.clientHeight);
      const widthChanged = canvas.width !== width;

      canvas.width = width;
      canvas.height = height;

      return widthChanged;
    }, []);

    const refreshPalette = useCallback(() => {
      paletteRef.current = configRef.current.colorList.map(resolveToken);
    }, []);

    const createParticles = useCallback(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const { count, opacityRange, sizeRange, speedRange } = configRef.current;
      const paletteSize = Math.max(1, paletteRef.current.length);
      const span = Math.max(1e-6, opacityRange[1] - opacityRange[0]);

      const particles: Particle[] = [];
      const groups: Particle[][] = Array.from(
        { length: paletteSize * LEVELS },
        () => [],
      );

      for (let i = 0; i < count; i++) {
        const particle: Particle = {
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          dx: 0,
          dy: 0,
          vx: 0,
          vy: 0,
          size: Math.random() * (sizeRange[1] - sizeRange[0]) + sizeRange[0],
          speedY:
            Math.random() * (speedRange[1] - speedRange[0]) + speedRange[0],
          speedX: (Math.random() - 0.5) * 0.2,
          opacity:
            Math.random() * (opacityRange[1] - opacityRange[0]) +
            opacityRange[0],
          colorIndex: Math.floor(Math.random() * paletteSize),
        };
        const level = Math.min(
          LEVELS - 1,
          Math.floor(((particle.opacity - opacityRange[0]) / span) * LEVELS),
        );

        particles.push(particle);
        groups[particle.colorIndex * LEVELS + level].push(particle);
      }

      particlesRef.current = particles;
      groupsRef.current = groups;
    }, []);

    // Mount once: start loop, handle resize and pointer
    useEffect(() => {
      const wrapper = wrapperRef.current;
      const canvas = canvasRef.current;
      if (!wrapper || !canvas) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      resizeCanvas();
      refreshPalette();
      createParticles();

      const observer = new MutationObserver(refreshPalette);
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"],
      });

      const draw = (dt: number) => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const { interactive, interactionRadius, interactionStrength } =
          configRef.current;
        const pointer = pointerRef.current;
        const usePointer = interactive && pointer.active && !reduceMotion;
        const radius = interactionRadius;
        const radiusSq = radius * radius;
        const palette = paletteRef.current;
        const k = dt * 60;
        const decay = Math.pow(0.9, k);
        const settle = Math.pow(0.97, k);
        const { opacityRange } = configRef.current;
        const span = opacityRange[1] - opacityRange[0];

        particlesRef.current.forEach((particle) => {
          if (!reduceMotion) {
            particle.y += particle.speedY * k;
            particle.x += particle.speedX * k;
          }

          if (particle.y > canvas.height + 10) {
            particle.y = -10;
            particle.x = Math.random() * canvas.width;
            particle.dx = particle.dy = particle.vx = particle.vy = 0;
          }
          if (particle.x < -10) particle.x = canvas.width + 10;
          if (particle.x > canvas.width + 10) particle.x = -10;

          if (usePointer) {
            const diffX = particle.x + particle.dx - pointer.x;
            const diffY = particle.y + particle.dy - pointer.y;
            const distSq = diffX * diffX + diffY * diffY;

            if (distSq < radiusSq && distSq > 0.01) {
              const dist = Math.sqrt(distSq);
              const falloff = 1 - dist / radius;
              const force = falloff * falloff * 2.2 * interactionStrength * k;
              particle.vx += (diffX / dist) * force;
              particle.vy += (diffY / dist) * force;
            }
          }

          if (particle.vx !== 0 || particle.vy !== 0 || particle.dx !== 0) {
            particle.vx *= decay;
            particle.vy *= decay;
            particle.dx = (particle.dx + particle.vx) * settle;
            particle.dy = (particle.dy + particle.vy) * settle;

            if (
              Math.abs(particle.vx) < 0.001 &&
              Math.abs(particle.vy) < 0.001 &&
              Math.abs(particle.dx) < 0.01 &&
              Math.abs(particle.dy) < 0.01
            ) {
              particle.vx = particle.vy = particle.dx = particle.dy = 0;
            }
          }
        });

        groupsRef.current.forEach((group, key) => {
          if (group.length === 0) return;

          const level = key % LEVELS;
          const colorIndex = Math.floor(key / LEVELS);

          ctx.globalAlpha = opacityRange[0] + ((level + 0.5) / LEVELS) * span;
          ctx.fillStyle = palette[colorIndex % palette.length] || "#fff";
          ctx.beginPath();

          group.forEach((particle) => {
            const size = particle.size * 2;
            ctx.rect(
              particle.x + particle.dx - particle.size,
              particle.y + particle.dy - particle.size,
              size,
              size,
            );
          });

          ctx.fill();
        });

        ctx.globalAlpha = 1;
      };

      let lastDraw = 0;

      const animate = (now: number) => {
        animationIdRef.current = requestAnimationFrame(animate);

        if (document.hidden) {
          lastDraw = 0;
          return;
        }

        if (lastDraw && now - lastDraw < 1000 / FPS - 2) return;

        const dt = lastDraw
          ? Math.min(0.1, Math.max(0, (now - lastDraw) / 1000))
          : 1 / FPS;
        lastDraw = now;

        draw(dt);
      };

      if (reduceMotion) {
        draw(0);
      } else {
        animationIdRef.current = requestAnimationFrame(animate);
      }

      const onPointerMove = (e: PointerEvent) => {
        pointerRef.current.x = e.clientX;
        pointerRef.current.y = e.clientY;
        pointerRef.current.active = true;
      };
      const onPointerLeave = () => {
        pointerRef.current.active = false;
      };
      const onPointerUp = (e: PointerEvent) => {
        if (e.pointerType === "touch") pointerRef.current.active = false;
      };

      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerup", onPointerUp, { passive: true });
      document.documentElement.addEventListener("pointerleave", onPointerLeave);

      const resizeObserver = new ResizeObserver(() => {
        if (resizeCanvas()) createParticles();
        if (reduceMotion) draw(0);
      });
      resizeObserver.observe(wrapper);

      return () => {
        cancelAnimationFrame(animationIdRef.current);
        resizeObserver.disconnect();
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
        document.documentElement.removeEventListener(
          "pointerleave",
          onPointerLeave,
        );
        observer.disconnect();
      };
    }, [count, colorKey, resizeCanvas, refreshPalette, createParticles]);

    return (
      <div
        ref={wrapperRef}
        aria-hidden="true"
        className={className}
        style={{
          ...backgroundLayerStyle,
          zIndex: 0,
          opacity: Math.min(1, Math.max(0, opacity)),
          filter: blur > 0 ? `blur(${blur}px)` : undefined,
        }}
      >
        <canvas ref={canvasRef} style={backgroundCanvasStyle} />
      </div>
    );
  },
);

Particles.displayName = "Particles";
export default Particles;
