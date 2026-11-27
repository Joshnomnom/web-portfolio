'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from 'framer-motion';
import { profile } from '@/data/site';

/** Opening curtain: counts to 100, then lifts away. Plays on a full page load only. */
export default function Preloader({ onDone }: { onDone: (ready: boolean) => void }) {
    const [visible, setVisible] = useState(true);
    const count = useMotionValue(0);
    const label = useTransform(count, (v) => Math.round(v).toString().padStart(3, '0'));
    const bar = useTransform(count, (v) => v / 100);

    useEffect(() => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const controls = animate(count, 100, {
            duration: reduce ? 0 : 1.5,
            ease: [0.65, 0, 0.35, 1],
            onComplete: () => {
                setVisible(false);
                onDone(true);
            },
        });
        return () => controls.stop();
    }, [count, onDone]);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    className="js-curtain fixed inset-0 z-[150] flex flex-col justify-between bg-wine p-6 text-blush md:p-12"
                    exit={{ y: '-100%' }}
                    transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
                >
                    <p className="eyebrow text-blush/70">{profile.role}</p>

                    <p className="display overflow-hidden pb-[0.2em] text-[clamp(2.75rem,9vw,8rem)] font-medium leading-none">
                        {profile.name.split(' ').map((word, i) => (
                            <motion.span
                                key={word}
                                className={i === 1 ? 'inline-block italic' : 'mr-[0.25em] inline-block'}
                                initial={{ y: '110%' }}
                                animate={{ y: 0 }}
                                transition={{ duration: 0.9, delay: 0.1 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                            >
                                {word}
                            </motion.span>
                        ))}
                    </p>

                    <div>
                        <div className="flex items-end justify-between">
                            <span className="eyebrow text-blush/70">Loading portfolio</span>
                            <motion.span className="display text-6xl font-medium tabular-nums md:text-8xl">
                                {label}
                            </motion.span>
                        </div>
                        <div className="mt-4 h-px bg-blush/20">
                            <motion.div className="h-px origin-left bg-blush" style={{ scaleX: bar }} />
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
