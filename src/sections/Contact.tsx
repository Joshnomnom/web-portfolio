'use client';

import { motion } from 'framer-motion';
import { Mail, MapPin, Github, Linkedin, ArrowRight } from 'lucide-react';

export default function Contact() {
    return (
        <section id="contact" className="min-h-screen flex flex-col justify-center py-20 bg-white relative overflow-hidden snap-start">
            <div className="absolute top-0 right-0 w-64 h-64 bg-coffee-100 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 opacity-50" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl mx-auto bg-coffee-900 rounded-3xl p-8 md:p-16 text-center text-white shadow-2xl overflow-hidden relative">

                    <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">Let's Work Together</h2>
                        <p className="text-coffee-100 text-lg mb-10 max-w-2xl mx-auto">
                            I'm currently available for freelance work or full-time opportunities. If you have a project that needs some creative touch, I'd love to hear about it.
                        </p>

                        <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-12">
                            <a
                                href="mailto:gogo01helo@gmail.com"
                                className="flex items-center gap-3 px-6 py-3 bg-white text-coffee-900 rounded-full font-bold hover:bg-coffee-100 transition-colors"
                            >
                                <Mail size={20} />
                                <span>gogo01helo@gmail.com</span>
                            </a>

                            <div className="flex gap-4">
                                <a
                                    href="https://github.com/Joshnomnom"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 px-6 py-3 bg-coffee-800 rounded-full font-bold hover:bg-coffee-700 transition-colors text-white"
                                >
                                    <Github size={20} />
                                    <span>Joshnomnom</span>
                                </a>
                                {/* LinkedIn placeholder if added later (commented out for now as user provided no link) */}
                                {/* <a href="#" className="p-3 bg-coffee-800 rounded-full hover:bg-coffee-700 transition-colors text-white"><Linkedin size={24} /></a> */}
                            </div>
                        </div>

                        <div className="flex items-center justify-center gap-2 text-coffee-300 opacity-80">
                            <MapPin size={16} />
                            <span>Bangkok, Thailand</span>
                        </div>
                    </motion.div>
                </div>

                <div className="text-center mt-12 text-coffee-400 text-sm">
                    © {new Date().getFullYear()} Jakkapat Kaiya. Built with Next.js & Coffee.
                </div>
            </div>
        </section>
    );
}
