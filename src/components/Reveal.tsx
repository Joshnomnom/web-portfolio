'use client';

import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';

type Props = {
    children: React.ReactNode;
    className?: string;
    delay?: number;
    /** Distance in px the element travels up while fading in */
    y?: number;
};

export const easeOutExpo = [0.16, 1, 0.3, 1] as const;

/** Fades and lifts its children into place the first time they scroll into view. */
export default function Reveal({ children, className, delay = 0, y = 28 }: Props) {
    return (
        <motion.div
            className={cn(className)}
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 0.9, delay, ease: easeOutExpo }}
        >
            {children}
        </motion.div>
    );
}
