'use client';

import { motion } from 'framer-motion';

export default function Panels() {
    const panels = [
        { id: 1, title: 'PROJECTS', image: '/images/projects/projectPanel1.jpg' },
        { id: 2, title: 'SKILLS', image: '/images/projects/projectPanel2.jpg' },
        { id: 3, title: 'INFO', image: '/images/projects/projectPanel3.jpg' },
    ];

    return (
        <section id="panels" className="py-20 bg-[#212121] overflow-hidden border-t border-[#ea638c]/10">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row gap-0 justify-center items-stretch h-[480px]">
                    {panels.map((panel, i) => (
                        <motion.div
                            key={panel.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            whileHover={{ flex: 1.25 }}
                            className={`relative flex-1 group cursor-pointer overflow-hidden transition-all duration-700
                                trapezoid-clip
                                bg-[#1a1a1a] border-[#ea638c]/20 hover:border-[#ea638c] border-[1px]`}
                        >
                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10" />

                            {/* Hover Color Glow */}
                            <motion.div
                                className="absolute inset-0 bg-[#ea638c]/5 opacity-0 group-hover:opacity-100 transition-opacity z-20"
                            />

                            <div className="absolute inset-0 flex flex-col justify-end p-8 z-30">

                                <div className="overflow-hidden opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-8 group-hover:translate-y-0">
                                    <h3 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase group-hover:text-[#ea638c] transition-colors duration-300 game-ui-text">
                                        {panel.title}
                                    </h3>
                                    <div className="w-12 h-1 bg-[#ea638c] mt-4 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
                                </div>
                            </div>

                            {/* Background Image */}
                            <div
                                className="absolute inset-0 z-0 opacity-40 group-hover:opacity-60 transition-all duration-700 grayscale group-hover:grayscale-0 bg-cover bg-center"
                                style={{ backgroundImage: `url(${panel.image})` }}
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
