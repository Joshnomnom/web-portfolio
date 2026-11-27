'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { easeOutExpo } from '@/components/Reveal';

const KONAMI = [
    'ArrowUp',
    'ArrowUp',
    'ArrowDown',
    'ArrowDown',
    'ArrowLeft',
    'ArrowRight',
    'ArrowLeft',
    'ArrowRight',
    'b',
    'a',
];

const SUITS = ['♠', '♥', '♦', '♣'];

type Chip = {
    x: number;
    y: number;
    vx: number;
    vy: number;
    rot: number;
    vr: number;
    suit: string;
    hue: 'blush' | 'wine' | 'cream';
};

/**
 * A hidden Konami-code easter egg: ↑↑↓↓←→←→BA rains playing-card suits across
 * the screen and drops a cheeky toast. Pure fun, zero footprint until triggered.
 * Skips the confetti animation (but keeps the toast) for prefers-reduced-motion.
 */
export default function EasterEgg() {
    const [active, setActive] = useState(false);
    const progress = useRef(0);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
            const expected = KONAMI[progress.current];
            if (key === expected) {
                progress.current += 1;
                if (progress.current === KONAMI.length) {
                    progress.current = 0;
                    setActive(true);
                }
            } else {
                progress.current = key === KONAMI[0] ? 1 : 0;
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    useEffect(() => {
        if (!active) return;
        const timeout = window.setTimeout(() => setActive(false), 3800);

        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const canvas = canvasRef.current;
        if (reduced || !canvas) return () => window.clearTimeout(timeout);

        const ctx = canvas.getContext('2d');
        if (!ctx) return () => window.clearTimeout(timeout);

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const resize = () => {
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            canvas.style.width = `${window.innerWidth}px`;
            canvas.style.height = `${window.innerHeight}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        resize();
        window.addEventListener('resize', resize);

        const colors: Record<Chip['hue'], string> = {
            blush: '#fa9cc6',
            wine: '#89023e',
            cream: '#fff1f7',
        };

        const chips: Chip[] = Array.from({ length: 90 }, () => ({
            x: Math.random() * window.innerWidth,
            y: -40 - Math.random() * window.innerHeight * 0.6,
            vx: (Math.random() - 0.5) * 2.4,
            vy: 2 + Math.random() * 3.2,
            rot: Math.random() * Math.PI * 2,
            vr: (Math.random() - 0.5) * 0.2,
            suit: SUITS[Math.floor(Math.random() * SUITS.length)],
            hue: (['blush', 'wine', 'cream'] as const)[Math.floor(Math.random() * 3)],
        }));

        let raf = 0;
        const tick = () => {
            ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
            for (const c of chips) {
                c.x += c.vx;
                c.y += c.vy;
                c.rot += c.vr;
                if (c.y > window.innerHeight + 40) {
                    c.y = -40;
                    c.x = Math.random() * window.innerWidth;
                }
                ctx.save();
                ctx.translate(c.x, c.y);
                ctx.rotate(c.rot);
                ctx.font = '22px serif';
                ctx.fillStyle = colors[c.hue];
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(c.suit, 0, 0);
                ctx.restore();
            }
            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);

        return () => {
            window.clearTimeout(timeout);
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(raf);
        };
    }, [active]);

    return (
        <AnimatePresence>
            {active && (
                <>
                    <canvas
                        ref={canvasRef}
                        className="pointer-events-none fixed inset-0 z-[90]"
                        aria-hidden
                    />
                    <motion.div
                        initial={{ y: 40, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 40, opacity: 0 }}
                        transition={{ duration: 0.4, ease: easeOutExpo }}
                        role="status"
                        className="fixed inset-x-0 bottom-8 z-[91] mx-auto flex w-fit items-center gap-2.5 rounded-full border border-blush/30 bg-ink px-5 py-3 text-cream shadow-xl"
                    >
                        <Sparkles className="size-4 text-blush" />
                        <span className="eyebrow text-[10px] text-cream/90">
                            The house always wins — but you found the secret stash.
                        </span>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
