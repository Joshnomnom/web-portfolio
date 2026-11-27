'use client';

import { motion } from 'framer-motion';
import { useIntroReady } from '@/components/Providers';

/** Big headings: every letter rises out of a mask, one after another. */
export default function SplitText({ text, delay = 0.1 }: { text: string; delay?: number }) {
    const ready = useIntroReady();
    let index = 0;

    return (
        <span aria-label={text} role="text">
            {text.split(' ').map((word, w) => (
                <span key={w} aria-hidden>
                    <span className="-mb-[0.18em] inline-block overflow-hidden whitespace-nowrap pb-[0.18em] align-bottom">
                        {Array.from(word).map((char, c) => (
                            <motion.span
                                key={c}
                                className="inline-block"
                                initial={{ y: '115%' }}
                                animate={{ y: ready ? 0 : '115%' }}
                                transition={{ duration: 0.9, delay: delay + index++ * 0.035, ease: [0.16, 1, 0.3, 1] }}
                            >
                                {char}
                            </motion.span>
                        ))}
                    </span>{' '}
                </span>
            ))}
        </span>
    );
}
