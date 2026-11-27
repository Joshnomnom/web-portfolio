'use client';

import { useEffect, useRef } from 'react';

type Dot = { x: number; y: number; vx: number; vy: number };

/**
 * A quiet grid of dots that lean away from the cursor and drift back.
 * Canvas-only (no library), skipped entirely for touch or reduced motion.
 */
export default function ParticleField({ className }: { className?: string }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const parent = canvas.parentElement;
        if (!parent) return;

        const spacing = 34;
        let dots: Dot[] = [];
        let width = 0;
        let height = 0;
        let dpr = Math.min(window.devicePixelRatio || 1, 2);
        const pointer = { x: -9999, y: -9999, active: false };
        let frame = 0;

        const layout = () => {
            const rect = parent.getBoundingClientRect();
            width = rect.width;
            height = rect.height;
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const cols = Math.ceil(width / spacing) + 1;
            const rows = Math.ceil(height / spacing) + 1;
            dots = [];
            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    dots.push({ x: c * spacing, y: r * spacing, vx: c * spacing, vy: r * spacing });
                }
            }
        };

        const onMove = (e: PointerEvent) => {
            const rect = parent.getBoundingClientRect();
            pointer.x = e.clientX - rect.left;
            pointer.y = e.clientY - rect.top;
            pointer.active = true;
        };
        const onLeave = () => {
            pointer.active = false;
        };

        const radius = 120;
        const strength = 26;

        const tick = () => {
            ctx.clearRect(0, 0, width, height);
            ctx.fillStyle = 'rgba(137, 2, 62, 0.28)';

            for (const dot of dots) {
                let targetX = dot.x;
                let targetY = dot.y;
                if (pointer.active) {
                    const dx = dot.x - pointer.x;
                    const dy = dot.y - pointer.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < radius && dist > 0.001) {
                        const push = ((radius - dist) / radius) * strength;
                        targetX = dot.x + (dx / dist) * push;
                        targetY = dot.y + (dy / dist) * push;
                    }
                }
                dot.vx += (targetX - dot.vx) * 0.12;
                dot.vy += (targetY - dot.vy) * 0.12;

                ctx.beginPath();
                ctx.arc(dot.vx, dot.vy, 1.6, 0, Math.PI * 2);
                ctx.fill();
            }

            frame = requestAnimationFrame(tick);
        };

        layout();
        frame = requestAnimationFrame(tick);

        const resizeObserver = new ResizeObserver(layout);
        resizeObserver.observe(parent);
        parent.addEventListener('pointermove', onMove);
        parent.addEventListener('pointerleave', onLeave);

        return () => {
            cancelAnimationFrame(frame);
            resizeObserver.disconnect();
            parent.removeEventListener('pointermove', onMove);
            parent.removeEventListener('pointerleave', onLeave);
        };
    }, []);

    return <canvas ref={canvasRef} aria-hidden className={className} />;
}
