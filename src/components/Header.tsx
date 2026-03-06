'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Header() {
    return (
        <motion.header
            className="fixed top-0 left-0 right-0 z-50 bg-[#FA9CC6] py-1 px-12 md:px-24"
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="flex justify-between items-center w-full max-w-[2000px] mx-auto border-b border-[#151515]/10 pb-4 pt-4">
                <Link href="/" className="flex flex-col group cursor-pointer">
                    <span className="font-semibold text-lg md:text-xl text-[#151515] tracking-tighter leading-none group-hover:text-[#89023e] transition-colors">
                        Jakkapat Kaiya
                    </span>
                    <span className="text-[9px] uppercase tracking-[0.4em] text-[#89023e] font-bold mt-1.5">
                        Mobile Developer
                    </span>
                </Link>

                <div className="flex items-center gap-8">
                    <div className="text-right hidden md:block">
                        <span className="text-[10px] uppercase tracking-[0.2em] text-[#151515]/40 font-medium">
                            Based in Bangkok, TH
                        </span>
                    </div>

                    <Link href="/profile" className="relative group">
                        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#151515]/10 group-hover:border-[#89023e] transition-all duration-300">
                            <img
                                src="/images/hero/me2.png"
                                alt="Profile"
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                        </div>
                        <motion.div
                            className="absolute -bottom-1 -right-1 w-4 h-4 bg-[#89023e] rounded-full border-2 border-[#FA9CC6]"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.5 }}
                        />
                    </Link>
                </div>
            </div>
        </motion.header>
    );
}
