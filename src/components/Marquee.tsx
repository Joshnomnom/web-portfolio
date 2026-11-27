'use client';

import { useRef } from 'react';
import {
    motion,
    useAnimationFrame,
    useMotionValue,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
    useVelocity,
    wrap,
} from 'framer-motion';
import { marqueeStack, services } from '@/data/site';
import { cn } from '@/utils/cn';

/** One endless ribbon. It speeds up, leans and reverses with the scroll. */
function Ribbon({ items, speed, className }: { items: string[]; speed: number; className?: string }) {
    const reduce = useReducedMotion();
    const baseX = useMotionValue(0);
    const { scrollY } = useScroll();
    const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
    const boost = useTransform(velocity, [0, 1000], [0, 5], { clamp: false });
    const skewX = useTransform(velocity, [-2500, 2500], [12, -12]);
    const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);
    const direction = useRef(1);

    useAnimationFrame((_, delta) => {
        if (reduce) return;
        const b = boost.get();
        if (b < 0) direction.current = -1;
        else if (b > 0) direction.current = 1;
        const step = direction.current * speed * (delta / 1000);
        baseX.set(baseX.get() + step + Math.abs(step) * b);
    });

    return (
        <div className={cn('overflow-hidden py-4 md:py-6', className)}>
            <motion.div className="flex w-max" style={{ x, skewX }}>
                {/* Four copies so the loop never shows a gap */}
                {[0, 1, 2, 3].map((copy) => (
                    <ul key={copy} aria-hidden={copy > 0 || undefined} className="flex shrink-0 items-center">
                        {items.map((item) => (
                            <li key={item} className="flex items-center">
                                <span className="display px-6 text-4xl italic md:px-10 md:text-6xl">{item}</span>
                                <span aria-hidden className="text-2xl opacity-60 md:text-3xl">
                                    ✦
                                </span>
                            </li>
                        ))}
                    </ul>
                ))}
            </motion.div>
        </div>
    );
}

/** Two crossing ribbons under the hero. */
export default function Marquee() {
    return (
        <section aria-label="Tools and focus" className="relative overflow-x-clip py-10 md:py-14">
            <Ribbon items={marqueeStack} speed={-1.6} className="-mx-6 -rotate-2 bg-ink text-blush" />
            <Ribbon
                items={services.map((s) => s.title)}
                speed={1.6}
                className="-mx-6 -mt-8 rotate-2 bg-wine text-cream md:-mt-12"
            />
        </section>
    );
}
