'use client';

import { motion } from 'framer-motion';

export default function Header() {
    return (
        <motion.header
            className="fixed top-0 left-0 right-0 z-50 bg-[#FA9CC6] py-1 px-12 md:px-24"
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="flex justify-between items-start w-full max-w-[2000px] mx-auto border-b border-[#151515]/10 pb-4 pt-4">
                <div className="flex flex-col">
                    <span className="font-semibold text-lg md:text-xl text-[#151515] tracking-tighter leading-none">
                        Jakkapat Kaiya
                    </span>
                    <span className="text-[9px] uppercase tracking-[0.4em] text-[#89023e] font-bold mt-1.5">
                        Mobile Developer
                    </span>
                </div>

                <div className="text-right">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#151515]/40 font-medium">
                        Based in Bangkok, TH
                    </span>
                </div>
            </div>
        </motion.header>
    );
}
