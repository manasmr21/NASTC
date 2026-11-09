"use client";

import React, { useEffect, useRef } from "react";

interface CellSimulationProps {
  id: string;
  count?: number;
  fixed?: boolean;
  className?: string;
  interactive?: boolean;
  direction?: "diagonal-up" | "diagonal-down" | "horizontal";
  scaleMultiplier?: number;
}

interface CellInstance {
  u: SVGElement;
  d: number;
  s: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  vr: number;
  ph: number;
  ox: number;
  oy: number;
}

interface CellAsset {
  src: string;
  w: number;
  h: number;
}

const CELL_ASSETS: CellAsset[] = [
  // Realistic 3D Cell Renders with ~60% Sickle cell dominance and biological diversity
  { src: "/images/cells/sickle-cell-1.png", w: 66, h: 68 },
  { src: "/images/cells/sickle-cell-2.png", w: 62, h: 64 },
  { src: "/images/cells/erythrocyte-1.png", w: 58, h: 54 },
  { src: "/images/cells/sickle-cell-1.png", w: 66, h: 68 },
  { src: "/images/cells/sickle-cell-2.png", w: 62, h: 64 },
  { src: "/images/cells/erythrocyte-2.png", w: 52, h: 46 },
  { src: "/images/cells/sickle-cell-1.png", w: 66, h: 68 },
  { src: "/images/cells/thalassemia-cell.png", w: 52, h: 49 },
  { src: "/images/cells/sickle-cell-2.png", w: 62, h: 64 },
  { src: "/images/cells/leukocyte-neutrophil.png", w: 56, h: 54 },
  { src: "/images/cells/sickle-cell-1.png", w: 66, h: 68 },
  { src: "/images/cells/sickle-cell-2.png", w: 62, h: 64 },
  { src: "/images/cells/erythrocyte-3.png", w: 46, h: 50 },
  { src: "/images/cells/sickle-cell-1.png", w: 66, h: 68 },
  { src: "/images/cells/leukocyte-lymphocyte.png", w: 50, h: 50 },
  { src: "/images/cells/sickle-cell-2.png", w: 62, h: 64 },
  { src: "/images/cells/platelet-cluster.png", w: 48, h: 37 },
  { src: "/images/cells/sickle-cell-1.png", w: 66, h: 68 },
  { src: "/images/cells/platelet-3.png", w: 28, h: 21 },
];

export const CellSimulation: React.FC<CellSimulationProps> = ({
  id,
  count = 38,
  fixed = false,
  className = "",
  interactive = true,
  direction = "diagonal-up",
  scaleMultiplier = 0.82,
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const NS = "http://www.w3.org/2000/svg";
    const XLINK_NS = "http://www.w3.org/1999/xlink";
    let width = Math.max(window.innerWidth || 1200, 1);
    let height = Math.max(window.innerHeight || 800, 1);
    const cells: CellInstance[] = [];
    let isVisible = true;
    let rect = { left: 0, top: 0 };

    // Mouse coordinates
    let mouseX = -999;
    let mouseY = -999;

    const handlePointerMove = (e: PointerEvent) => {
      if (!interactive) return;
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handlePointerLeave = () => {
      mouseX = -999;
      mouseY = -999;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("touchend", handlePointerLeave, { passive: true });
    window.addEventListener("touchcancel", handlePointerLeave, { passive: true });

    const updateSize = () => {
      const r = svg.getBoundingClientRect();
      width = Math.max(r.width || window.innerWidth || 1, 1);
      height = Math.max(r.height || window.innerHeight || 1, 1);
      svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    };

    updateSize();
    window.addEventListener("resize", updateSize);

    let resizeObserver: ResizeObserver | null = null;
    if ("ResizeObserver" in window) {
      resizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const { width: w, height: h } = entry.contentRect;
          if (w > 0 && h > 0) {
            width = w;
            height = h;
            svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
          }
        }
      });
      resizeObserver.observe(svg);
    }

    // Number of cells scaled for smaller screens
    const numCells = width < 640 ? Math.ceil(count * 0.75) : count;

    // Clear previous children in case of remount
    while (svg.firstChild) {
      svg.removeChild(svg.firstChild);
    }

    for (let i = 0; i < numCells; i++) {
      const depth = 0.35 + Math.random() * 0.65;
      const asset = CELL_ASSETS[i % CELL_ASSETS.length];
      const img = document.createElementNS(NS, "image") as SVGImageElement;
      img.setAttribute("href", asset.src);
      img.setAttributeNS(XLINK_NS, "xlink:href", asset.src);
      img.setAttribute("width", `${asset.w}`);
      img.setAttribute("height", `${asset.h}`);
      img.setAttribute("x", `${(-asset.w / 2).toFixed(1)}`);
      img.setAttribute("y", `${(-asset.h / 2).toFixed(1)}`);
      // Vivid biological cellular opacity with high-depth 3D appearance
      const opacityVal = 0.72 + depth * 0.28;
      img.style.opacity = `${opacityVal.toFixed(2)}`;
      svg.appendChild(img);

      // Diagonal angle calculation:
      // "diagonal-up": -36 deg (drifting upwards and rightwards across screen)
      // "diagonal-down": +36 deg (drifting downwards and rightwards)
      // "horizontal": 0 deg
      const baseAngle =
        direction === "diagonal-down"
          ? 0.62
          : direction === "horizontal"
          ? 0
          : -0.62;
      const angleVariation = (Math.random() - 0.5) * 0.22;
      const cellAngle = baseAngle + angleVariation;
      // Dynamic, elevated bloodstream flow velocity per request
      const speed = 1.35 + depth * 1.35;

      const vx = Math.cos(cellAngle) * speed;
      const vy = Math.sin(cellAngle) * speed;

      // Prominently sized cells showcasing the authentic 3D morphology & surface details
      const baseScale = 0.55 + depth * 0.55;
      const finalScale = baseScale * scaleMultiplier;

      // Stratified distribution along the flow channel to lessen empty spaces between cells
      const stepDist = width / numCells;
      const initX = (i * stepDist + (Math.random() - 0.5) * stepDist * 1.2 + width) % width;
      const initY = ((i / numCells) * height + (Math.random() - 0.5) * (height / 2) + height) % height;

      cells.push({
        u: img,
        d: depth,
        s: finalScale,
        x: initX,
        y: initY,
        vx,
        vy,
        r: Math.random() * 360,
        vr: (Math.random() - 0.5) * 0.75,
        ph: Math.random() * Math.PI * 2,
        ox: 0,
        oy: 0,
      });
    }

    const draw = (time: number, scrollY: number) => {
      if (!fixed) {
        rect = svg.getBoundingClientRect();
      }

      const m = Math.max(120, Math.round(110 * scaleMultiplier));
      const spanX = width + 2 * m;
      const spanY = height + 2 * m;

      // Mouse coordinates relative to this simulation SVG
      const px = mouseX - (fixed ? 0 : rect.left);
      const py = mouseY - (fixed ? 0 : rect.top);

      // Verify mouse is active and within interaction proximity of this SVG
      const mouseActive =
        interactive &&
        mouseX > -500 &&
        mouseY > -500 &&
        px >= -80 &&
        px <= width + 80 &&
        py >= -80 &&
        py <= height + 80;

      const interactRadius = 180;

      for (let i = 0; i < cells.length; i++) {
        const c = cells[i];
        const y =
          c.y +
          Math.sin(time * 0.0009 + c.ph) * 16 * c.d -
          (fixed ? scrollY * c.d * 0.35 : 0);

        const dx = (((c.x % spanX) + spanX) % spanX) - m;
        const dy = (((y % spanY) + spanY) % spanY) - m;

        let targetOx = 0;
        let targetOy = 0;

        if (mouseActive) {
          // Measure distance to the cell's ACTUAL current visual position to prevent oscillation feedback
          const curX = dx + c.ox;
          const curY = dy + c.oy;
          const ex = curX - px;
          const ey = curY - py;
          const dist = Math.hypot(ex, ey);

          if (dist < interactRadius && dist > 0.01) {
            // Smooth cosine repulsion curve: 1 at center, gently tapering to 0 at perimeter
            const factor = Math.cos((dist / interactRadius) * (Math.PI / 2));
            const pushDist = factor * 85 * c.d;
            targetOx = (ex / dist) * pushDist;
            targetOy = (ey / dist) * pushDist;
          }
        }

        // Smooth continuous easing towards target displacement
        c.ox += (targetOx - c.ox) * 0.09;
        c.oy += (targetOy - c.oy) * 0.09;

        const posX = (dx + c.ox).toFixed(1);
        const posY = (dy + c.oy).toFixed(1);
        const rotation = (c.r % 360).toFixed(1);
        const scale = c.s.toFixed(2);

        c.u.setAttribute(
          "transform",
          `translate(${posX} ${posY}) rotate(${rotation}) scale(${scale})`
        );
      }
    };

    const step = (dt: number) => {
      for (let i = 0; i < cells.length; i++) {
        const c = cells[i];
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        c.r += c.vr * dt;
      }
    };

    let animationFrameId: number;
    let lastTime = performance.now();

    const loop = (time: number) => {
      const dt = Math.min((time - lastTime) / 16.7, 3);
      lastTime = time;

      if (!document.hidden && isVisible) {
        step(dt);
        draw(time, window.scrollY);
      }
      animationFrameId = requestAnimationFrame(loop);
    };

    // IntersectionObserver to pause when offscreen (if not fixed)
    let observer: IntersectionObserver | null = null;
    if (!fixed && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.05 }
      );
      observer.observe(svg);
    }

    if (prefersReducedMotion) {
      draw(0, 0);
    } else {
      animationFrameId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", updateSize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("touchend", handlePointerLeave);
      window.removeEventListener("touchcancel", handlePointerLeave);
      if (observer) observer.disconnect();
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, [count, fixed, interactive, direction, scaleMultiplier]);

  return (
    <svg
      id={id}
      ref={svgRef}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  );
};
