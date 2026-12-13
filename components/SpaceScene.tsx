"use client";

import React, { useEffect, useRef } from "react";

export type SectionId = "hero" | "experience" | "skills" | "projects" | "contact";

export default function SpaceScene({ activeSection }: { activeSection: SectionId }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<SectionId>(activeSection);

  useEffect(() => {
    sectionRef.current = activeSection;
  }, [activeSection]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const spacing = 34;
    let cols = Math.ceil(width / spacing) + 1;
    let rows = Math.ceil(height / spacing) + 1;

    interface Dot {
      bx: number;
      by: number;
      x: number;
      y: number;
      vx: number;
      vy: number;
    }

    let dots: Dot[] = [];
    const initDots = () => {
      dots = [];
      cols = Math.ceil(width / spacing) + 1;
      rows = Math.ceil(height / spacing) + 1;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * spacing;
          const y = r * spacing;
          dots.push({ bx: x, by: y, x, y, vx: 0, vy: 0 });
        }
      }
    };
    initDots();

    const mouse = { x: -9999, y: -9999 };
    const ripples: { x: number; y: number; radius: number; alpha: number }[] = [];

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const onClick = (e: MouseEvent) => {
      ripples.push({ x: e.clientX, y: e.clientY, radius: 10, alpha: 0.9 });
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("click", onClick);

    const accentMap: Record<SectionId, { r: number; g: number; b: number }> = {
      hero: { r: 79, g: 70, b: 229 },
      experience: { r: 2, g: 132, b: 199 },
      skills: { r: 245, g: 158, b: 11 },
      projects: { r: 244, g: 63, b: 94 },
      contact: { r: 16, g: 185, b: 129 },
    };



    let animId: number;
    const render = () => {
      animId = requestAnimationFrame(render);
      ctx.clearRect(0, 0, width, height);

      // Soft ambient gradient wash
      const { r, g, b } = accentMap[sectionRef.current];

      const grad = ctx.createRadialGradient(
        mouse.x > 0 ? mouse.x : width * 0.5,
        mouse.y > 0 ? mouse.y : height * 0.4,
        20,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.75
      );
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.14)`);
      grad.addColorStop(1, "rgba(248, 250, 252, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Update click shockwaves
      for (let i = ripples.length - 1; i >= 0; i--) {
        ripples[i].radius += 14;
        ripples[i].alpha *= 0.94;
        if (ripples[i].alpha < 0.02) ripples.splice(i, 1);
      }

      // Physics update for each grid dot
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const dx = d.x - mouse.x;
        const dy = d.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        const maxDist = 150;

        if (dist < maxDist && dist > 0.1) {
          const force = (1 - dist / maxDist) * 14;
          d.vx += (dx / dist) * force * 0.25;
          d.vy += (dy / dist) * force * 0.25;
        }

        for (let k = 0; k < ripples.length; k++) {
          const rp = ripples[k];
          const rdx = d.x - rp.x;
          const rdy = d.y - rp.y;
          const rdist = Math.hypot(rdx, rdy);
          if (Math.abs(rdist - rp.radius) < 35 && rdist > 0.1) {
            d.vx += (rdx / rdist) * 3.5 * rp.alpha;
            d.vy += (rdy / rdist) * 3.5 * rp.alpha;
          }
        }

        // Spring back to origin
        d.vx += (d.bx - d.x) * 0.08;
        d.vy += (d.by - d.y) * 0.08;
        d.vx *= 0.82;
        d.vy *= 0.82;
        d.x += d.vx;
        d.y += d.vy;

        const disp = Math.hypot(d.x - d.bx, d.y - d.by);
        const activeRatio = Math.min(1, disp / 18);

        ctx.beginPath();
        ctx.arc(d.x, d.y, 1.6 + activeRatio * 2.4, 0, Math.PI * 2);
        ctx.fillStyle =
          activeRatio > 0.1
            ? `rgba(${r}, ${g}, ${b}, ${0.35 + activeRatio * 0.65})`
            : "rgba(148, 163, 184, 0.38)";
        ctx.fill();
      }
    };
    render();

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initDots();
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("click", onClick);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 w-screen h-screen z-0 pointer-events-none" />;
}
