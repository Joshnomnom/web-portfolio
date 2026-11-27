'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { skills } from '@/data/site';

const styles = [
    'bg-blush text-ink',
    'bg-rose text-ink',
    'bg-cream text-ink',
    'bg-wine text-cream',
    'border border-blush/50 text-blush',
];

/** Every skill as a pill you can pick up and throw around. */
export default function SkillPlayground() {
    const area = useRef<HTMLDivElement>(null);
    const all = skills.flatMap((group) => group.items);

    return (
        <div
            ref={area}
            data-theme="dark"
            className="relative overflow-hidden rounded-[2rem] bg-ink p-6 text-blush md:rounded-[2.75rem] md:p-12"
        >
            <div className="mb-10 flex items-start justify-between gap-6 md:mb-14">
                <h3 className="display text-4xl font-medium leading-none md:text-6xl">
                    The <em className="text-rose">toolbox</em>
                </h3>
                <p className="eyebrow pt-2 text-right text-blush/60">
                    {all.length} tools
                    <br />
                    drag them around
                </p>
            </div>

            <ul className="flex flex-wrap gap-x-3 gap-y-5 md:gap-x-4 md:gap-y-7">
                {all.map((skill, i) => (
                    <motion.li
                        key={skill.name}
                        drag
                        dragConstraints={area}
                        dragElastic={0.2}
                        dragTransition={{ bounceStiffness: 300, bounceDamping: 18 }}
                        whileDrag={{ scale: 1.12, rotate: 0, zIndex: 10 }}
                        whileHover={{ scale: 1.06 }}
                        initial={{ opacity: 0, y: -80, rotate: 0 }}
                        whileInView={{ opacity: 1, y: 0, rotate: ((i * 37) % 17) - 8 }}
                        viewport={{ once: true, margin: '0px 0px -15% 0px' }}
                        transition={{ type: 'spring', stiffness: 180, damping: 13, delay: i * 0.045 }}
                        data-cursor="Drag"
                        className={`flex cursor-grab touch-none select-none items-center gap-3 rounded-full px-5 py-3 text-lg font-semibold active:cursor-grabbing md:px-7 md:py-4 md:text-2xl ${styles[i % styles.length]}`}
                    >
                        {skill.name}
                        <span className="font-mono text-xs opacity-60">{skill.rating}/10</span>
                    </motion.li>
                ))}
            </ul>
        </div>
    );
}
