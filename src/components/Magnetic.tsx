'use client';

import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { cn } from '@/utils/cn';

/** Pulls its child toward the mouse while hovered, then springs back. */
export default function Magnetic({
    children,
    className,
    strength = 0.35,
}: {
    children: React.ReactNode;
    className?: string;
    strength?: number;
}) {
    const ref = useRef<HTMLSpanElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const spring = { stiffness: 220, damping: 14, mass: 0.3 };
    const sx = useSpring(x, spring);
    const sy = useSpring(y, spring);

    return (
        <motion.span
            ref={ref}
            className={cn('inline-block', className)}
            style={{ x: sx, y: sy }}
            onPointerMove={(e) => {
                if (e.pointerType !== 'mouse' || !ref.current) return;
                const rect = ref.current.getBoundingClientRect();
                x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
                y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
            }}
            onPointerLeave={() => {
                x.set(0);
                y.set(0);
            }}
        >
            {children}
        </motion.span>
    );
}
