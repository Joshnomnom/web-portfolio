'use client';

import { useRef } from 'react';
import { motion, type MotionValue, useScroll, useTransform } from 'framer-motion';

function Word({ children, range, progress, accent }: { children: string; range: [number, number]; progress: MotionValue<number>; accent: boolean }) {
    const opacity = useTransform(progress, range, [0.18, 1]);
    return (
        <motion.span style={{ opacity }} className={accent ? 'italic text-wine' : undefined}>
            {children}{' '}
        </motion.span>
    );
}

/** A paragraph that inks itself in word by word as you scroll. Wrap a word in *stars* to accent it. */
export default function ScrollWords({ text, className }: { text: string; className?: string }) {
    const ref = useRef<HTMLParagraphElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.5'] });
    const words = text.split(' ');

    return (
        <p ref={ref} className={className}>
            {words.map((word, i) => {
                const accent = word.startsWith('*');
                return (
                    <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} accent={accent}>
                        {word.replaceAll('*', '')}
                    </Word>
                );
            })}
        </p>
    );
}
