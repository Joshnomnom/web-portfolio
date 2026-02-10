'use client';

import { motion } from 'framer-motion';

export default function Hero() {
    return (
        <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#212121]">

            {/* Giant Background Text */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden select-none">
                <motion.h1
                    initial={{ scale: 1.1, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="text-[20vw] md:text-[22vw] font-black leading-none text-[#ea638c] opacity-80 tracking-[-0.08em] uppercase"
                    style={{ fontStyle: 'italic', fontFamily: 'var(--font-rajdhani)' }}
                >
                    JAKKAPAT
                </motion.h1>
            </div>

            {/* Character/Art Overlay Container (Slot for future use) */}
            <div className="absolute inset-0 z-10 flex items-end justify-center pointer-events-none">
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="relative w-full h-full max-w-6xl"
                >
                    {/* Placeholder for character art */}
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[80%] flex items-end justify-center">
                        {/* 
                            This is where the user can place their character images 
                            similar to the Azuki reference.
                        */}
                    </div>
                </motion.div>
            </div>

            {/* Content Foreground */}
            <div className="container mx-auto px-6 z-20 flex flex-col items-center justify-center text-center">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 1.2 }}
                    className="mt-[30vh]"
                >
                    <p className="text-[#ea638c] tracking-[0.5em] text-xs md:text-sm font-bold bg-[#212121]/80 px-6 py-3 backdrop-blur-md uppercase border border-[#ea638c]/20">
                        Portfolio / 2026 / Mobile Developer
                    </p>
                </motion.div>
            </div>

            {/* Decorative Lines */}
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-[#ea638c]/5 -translate-y-1/2 z-0" />
            <div className="absolute top-0 left-[10%] w-[1px] h-full bg-[#ea638c]/5 z-0" />
            <div className="absolute top-0 right-[10%] w-[1px] h-full bg-[#ea638c]/5 z-0" />

        </section>
    );
}
