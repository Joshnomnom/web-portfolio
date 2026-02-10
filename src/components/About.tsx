'use client';

import { motion } from 'framer-motion';

export default function About() {
    return (
        <section className="pt-32 pb-48 px-12 md:px-24">
            <div className="max-w-5xl mx-auto">
                <div className="flex flex-col md:flex-row gap-20 items-start">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }}
                        viewport={{ once: true }}
                        className="w-full md:w-2/3"
                    >
                        <span className="text-xs uppercase tracking-[0.3em] text-[#151515]/30 mb-12 block font-medium">
                            Introduction / 01
                        </span>
                        <h2 className="text-4xl md:text-6xl lg:text-7xl font-medium leading-[1.1] text-[#151515] tracking-tight">
                            Crafting mobile experiences with <span className="text-[#89023e] italic">passion</span> and precision.
                        </h2>
                        <p className="mt-12 text-xl md:text-2xl text-[#151515]/60 max-w-2xl leading-relaxed font-serif">
                            A junior mobile developer who is passionate about building mobile applications that merge functional excellence with aesthetic delight.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.3 }}
                        viewport={{ once: true }}
                        className="w-full md:w-1/3 pt-12 md:pt-32"
                    >
                        <div className="space-y-12">
                            <div>
                                <h3 className="text-xs uppercase tracking-[0.2em] text-[#151515]/40 mb-6 italic border-b border-[#151515]/10 pb-2">
                                    Academic Path
                                </h3>
                                <div className="space-y-4">
                                    <p className="text-xl font-medium text-[#151515]">Kasetsart University</p>
                                    <p className="text-[#151515]/60 text-sm leading-relaxed">
                                        Bachelor’s Degree of Science <br />
                                        Computer Science <br />
                                        <span className="text-[#89023e] font-bold mt-2 block">GPA 3.49</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
