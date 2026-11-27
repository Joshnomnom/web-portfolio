'use client';

import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';

/** Wipes its content in from the bottom while it settles from a slight zoom. */
export default function ImageReveal({ children, className }: { children: React.ReactNode; className?: string }) {
    return (
        <motion.div
            className={cn('overflow-hidden rounded-[2rem]', className)}
            initial={{ clipPath: 'inset(100% 0% 0% 0% round 2rem)' }}
            whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 2rem)' }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
        >
            <motion.div
                initial={{ scale: 1.25 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            >
                {children}
            </motion.div>
        </motion.div>
    );
}
