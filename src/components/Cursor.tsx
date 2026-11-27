'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

type State = { visible: boolean; hover: boolean; dark: boolean; label: string | null };

/**
 * A ring that trails the mouse. It grows over links, and over anything with
 * a `data-cursor="Text"` attribute it becomes a labelled badge.
 * Mouse only: never appears on touch screens.
 */
export default function Cursor() {
    const x = useMotionValue(-100);
    const y = useMotionValue(-100);
    const sx = useSpring(x, { stiffness: 420, damping: 34, mass: 0.4 });
    const sy = useSpring(y, { stiffness: 420, damping: 34, mass: 0.4 });
    const [state, setState] = useState<State>({ visible: false, hover: false, dark: false, label: null });

    useEffect(() => {
        if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

        const onMove = (e: PointerEvent) => {
            if (e.pointerType !== 'mouse') return;
            x.set(e.clientX);
            y.set(e.clientY);
            const target = e.target instanceof Element ? e.target : null;
            const next: State = {
                visible: true,
                label: target?.closest<HTMLElement>('[data-cursor]')?.dataset.cursor ?? null,
                hover: Boolean(target?.closest('a, button, [role="button"]')),
                dark: Boolean(target?.closest('[data-theme="dark"]')),
            };
            setState((prev) =>
                prev.visible === next.visible && prev.label === next.label && prev.hover === next.hover && prev.dark === next.dark
                    ? prev
                    : next,
            );
        };
        const onLeave = () => setState((prev) => ({ ...prev, visible: false }));

        window.addEventListener('pointermove', onMove, { passive: true });
        document.documentElement.addEventListener('pointerleave', onLeave);
        return () => {
            window.removeEventListener('pointermove', onMove);
            document.documentElement.removeEventListener('pointerleave', onLeave);
        };
    }, [x, y]);

    const size = state.label ? 96 : state.hover ? 56 : 28;
    const color = state.dark ? '#fa9cc6' : '#89023e';

    return (
        <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[120]" style={{ x: sx, y: sy }}>
            <motion.div
                className="grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border"
                animate={{
                    width: size,
                    height: size,
                    opacity: state.visible ? 1 : 0,
                    borderColor: color,
                    backgroundColor: state.label ? color : state.hover ? `${color}22` : `${color}00`,
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 26 }}
            >
                {state.label && (
                    <span className="eyebrow text-[10px]" style={{ color: state.dark ? '#151515' : '#fff1f7' }}>
                        {state.label}
                    </span>
                )}
            </motion.div>
        </motion.div>
    );
}
