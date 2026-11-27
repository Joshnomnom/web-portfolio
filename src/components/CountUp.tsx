'use client';

import { useEffect, useRef } from 'react';
import { animate, useInView } from 'framer-motion';

/** Counts from zero to `value` the first time it scrolls into view. */
export default function CountUp({ value, decimals = 0, pad = 0 }: { value: number; decimals?: number; pad?: number }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
    const format = (v: number) => v.toFixed(decimals).padStart(pad, '0');

    useEffect(() => {
        if (!inView || !ref.current) return;
        const node = ref.current;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const controls = animate(0, value, {
            duration: reduce ? 0 : 1.6,
            ease: [0.16, 1, 0.3, 1],
            onUpdate: (v) => {
                node.textContent = v.toFixed(decimals).padStart(pad, '0');
            },
        });
        return () => controls.stop();
    }, [inView, value, decimals, pad]);

    return (
        <span ref={ref} className="tabular-nums">
            {format(value)}
        </span>
    );
}
