'use client';

import { motion } from 'framer-motion';

/** Runs on every navigation: a wine curtain lifts and the new page rises in. */
export default function Template({ children }: { children: React.ReactNode }) {
    return (
        <>
            <motion.div
                aria-hidden
                className="js-curtain pointer-events-none fixed inset-0 z-[90] origin-top bg-wine"
                initial={{ scaleY: 1 }}
                animate={{ scaleY: 0 }}
                transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
            />
            <motion.div
                initial={{ opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
                {children}
            </motion.div>
        </>
    );
}
