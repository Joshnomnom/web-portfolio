'use client';

import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
    return (
        <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">

            {/* Background Decor */}
            <div className="absolute top-1/4 -right-10 w-96 h-96 bg-coffee-200/30 rounded-full blur-3xl -z-10 animate-pulse" />
            <div className="absolute bottom-1/4 -left-10 w-72 h-72 bg-coffee-300/20 rounded-full blur-3xl -z-10" />

            <div className="container mx-auto px-6 text-center z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-coffee-100 text-coffee-800 text-sm font-medium mb-6 border border-coffee-200">
                        Available for hire
                    </span>
                </motion.div>

                <motion.h1
                    className="text-5xl md:text-7xl font-bold text-coffee-900 mb-6 leading-tight"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    I build mobile Apps
                    <br />
                    <span className="text-coffee-400">with passion.</span>
                </motion.h1>

                <motion.p
                    className="text-lg md:text-xl text-coffee-800 max-w-2xl mx-auto mb-10 text-balance"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    Hi, I am <strong>Jakkapat Kaiya</strong>. A Mobile Developer specializing in React Native and Firebase, creating seamless digital experiences.
                </motion.p>

                <motion.div
                    className="flex justify-center gap-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                >
                    <a
                        href="#projects"
                        className="px-8 py-3 bg-coffee-900 text-white rounded-full font-medium hover:bg-coffee-800 transition-all hover:scale-105 shadow-lg shadow-coffee-900/20"
                    >
                        View Projects
                    </a>
                    <a
                        href="#contact"
                        className="px-8 py-3 bg-white text-coffee-900 border border-coffee-200 rounded-full font-medium hover:bg-coffee-50 transition-all hover:scale-105"
                    >
                        Contact Me
                    </a>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-coffee-400"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            >
                <ArrowDown size={24} />
            </motion.div>
        </section>
    );
}
