'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/** Giant outlined name that slides sideways as the footer scrolls into view. */
export default function Wordmark({ text }: { text: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
    const x = useTransform(scrollYProgress, [0, 1], ['14%', '0%']);

    return (
        <div ref={ref} aria-hidden className="overflow-hidden border-t border-cream/10 pt-6">
            <motion.p
                style={{ x }}
                className="display text-outline whitespace-nowrap text-[clamp(3rem,12.5vw,13rem)] pb-[0.2em] font-semibold italic leading-[1.05]"
            >
                {text}
            </motion.p>
        </div>
    );
}
