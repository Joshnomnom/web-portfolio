'use client';

import { motion } from 'framer-motion';
import type { Skill } from '@/data/site';

/** Ten segments that fill one by one when scrolled into view. */
export default function SkillMeter({ skill }: { skill: Skill }) {
    return (
        <div className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2.5 py-4">
            <span className="text-lg font-medium">{skill.name}</span>
            <span className="font-mono text-xs text-ink/60">
                {skill.rating}
                <span className="text-ink/35">/10</span>
            </span>
            <motion.div
                role="img"
                aria-label={`${skill.name}: ${skill.rating} out of 10`}
                className="col-span-2 grid grid-cols-10 gap-1"
                initial="off"
                whileInView="on"
                viewport={{ once: true, margin: '0px 0px -8% 0px' }}
                transition={{ staggerChildren: 0.05, delayChildren: 0.15 }}
            >
                {Array.from({ length: 10 }, (_, i) => (
                    <span key={i} className="relative h-1.5 overflow-hidden rounded-full bg-ink/10">
                        {i < skill.rating && (
                            <motion.span
                                className="absolute inset-0 origin-left rounded-full bg-wine"
                                variants={{ off: { scaleX: 0 }, on: { scaleX: 1 } }}
                                transition={{ duration: 0.4, ease: 'easeOut' }}
                            />
                        )}
                    </span>
                ))}
            </motion.div>
        </div>
    );
}
