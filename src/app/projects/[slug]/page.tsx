'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Github, ExternalLink, CheckCircle2, Globe } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const projectData = {
    beluga: {
        id: '01',
        name: "Beluga",
        title: "Beluga - Social Media App",
        description: "Beluga is a social media application built with React Native and Firebase, allowing users to create profiles, share posts with images, follow friends, like and comment on posts.",
        features: [
            "User authentication (sign up, sign in, sign out)",
            "Profile creation and editing",
            "Post creation with text and multiple images",
            "Like and comment on posts",
            "Follow/unfollow other users",
            "Real-time updates for posts, likes, and comments",
            "Image upload and storage"
        ],
        stack: ["React Native", "Expo", "Firebase", "React Navigation", "Expo Image Picker"],
        github: "https://github.com/Joshnomnom/e.g.-Beluga-.git",
        demo: null,
        mainImage: "/images/projects/beluga/app_showscreen.png",
        mainVideo: "/images/projects/beluga/app_video.mp4"
    },
    internship: {
        id: '02',
        name: "InternShip",
        title: "InternShip - Mobile Prototype",
        description: "A meticulous translation of enterprise web interfaces into high-performance mobile prototypes, focusing on UX/UI fidelity and interaction speed.",
        features: [
            "Mobile-first responsive design",
            "Consistent enterprise-grade UI scaling",
            "High-performance list rendering",
            "Custom navigation patterns",
            "Smooth transition animations"
        ],
        stack: ["React Native", "Expo", "UI Engineering"],
        github: null,
        demo: null,
        mainImage: "/images/projects/projectPanel2.jpg",
        mainVideo: null
    },
    'lungeak-menu': {
        id: '03',
        name: "Local Eatery Menu",
        title: "Menu System - Local Eatery",
        description: "A high-performance digital menu designed for speed and clarity, specifically optimized for mobile devices to enhance the dining experience.",
        features: [
            "Multi-language support (Chinese/English)",
            "Dynamic menu categorization",
            "Interactive dish detail views",
            "Optimized image loading",
            "Zero-latency browsing experience"
        ],
        stack: ["Next.js", "React", "Tailwind CSS"],
        github: null,
        demo: "https://lungeak-menu.vercel.app",
        mainImage: "/images/projects/menu/menu.png",
        mainVideo: null
    },
    lungeakpos: {
        id: '04',
        name: "Basic POS System",
        title: "POS - Basic Point of Sale",
        description: "A lightweight, robust POS system built for small businesses to manage inventory and sales with minimal overhead and maximum efficiency.",
        features: [
            "Real-time inventory management",
            "Simplified sales dashboard",
            "Quick item addition/removal",
            "Firebase integration for data persistence",
            "Checkout interface"
        ],
        stack: ["Next.js", "TypeScript", "Tailwind CSS", "Firebase", "Lucide React"],
        github: null,
        demo: "https://lungeakpos.vercel.app",
        mainImage: "/images/projects/mobilepos/mobilepos.png",
        mainVideo: null
    }
};

export default function ProjectShowcase() {
    const params = useParams();
    const slug = params.slug as string;
    const project = projectData[slug as keyof typeof projectData];

    if (!project) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#FA9CC6]">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-[#151515] mb-4">Project Not Found</h1>
                    <Link href="/" className="text-[#89023e] hover:underline flex items-center justify-center gap-2">
                        <ArrowLeft size={18} /> Back to Portfolio
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-[#FA9CC6] text-[#151515] selection:bg-[#ea638c] selection:text-white flex flex-col">
            <Header />

            <div className="flex-grow pt-40 pb-24 px-12 md:px-24">
                <div className="max-w-6xl mx-auto">
                    {/* Compact Hero - Similar to Home but "Smaller" */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col md:flex-row gap-8 md:gap-24 mb-24"
                    >
                        <div className="md:w-1/3">
                            <span className="text-sm font-medium text-[#151515]/20 block mb-2">{project.id}</span>
                            <div className="flex flex-wrap gap-2 mb-8">
                                {project.stack.map((tech) => (
                                    <span key={tech} className="text-[10px] uppercase tracking-widest text-[#89023e] font-bold border border-[#89023e]/20 px-3 py-1 rounded-full">
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <div className="flex gap-4 mb-8">
                                {project.github && (
                                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="p-3 bg-[#151515]/5 hover:bg-[#89023e] hover:text-white rounded-full transition-all duration-300">
                                        <Github size={20} />
                                    </a>
                                )}
                                {project.demo && (
                                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="p-3 bg-[#151515]/5 hover:bg-[#89023e] hover:text-white rounded-full transition-all duration-300">
                                        <Globe size={20} />
                                    </a>
                                )}
                            </div>
                        </div>

                        <div className="md:w-2/3">
                            <h1 className="text-6xl md:text-8xl font-medium tracking-tighter leading-none mb-8">
                                {project.name}
                            </h1>
                            <p className="text-xl md:text-2xl text-[#151515]/60 max-w-2xl leading-relaxed font-serif mb-12">
                                {project.description}
                            </p>
                        </div>
                    </motion.div>

                    {/* Media & Features - More Compact Grid */}
                    <div className="grid lg:grid-cols-2 gap-16 items-start">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="space-y-8"
                        >
                            {project.mainImage && (
                                <div className="rounded-3xl overflow-hidden shadow-2xl bg-white/30 backdrop-blur-sm p-4">
                                    <img
                                        src={project.mainImage}
                                        alt={project.name}
                                        className="w-full h-auto object-cover rounded-2xl"
                                    />
                                </div>
                            )}

                            {project.mainVideo && (
                                <div className="rounded-3xl overflow-hidden shadow-2xl bg-[#151515]/5 p-4">
                                    <video
                                        src={project.mainVideo}
                                        autoPlay
                                        loop
                                        muted
                                        playsInline
                                        className="w-full h-auto object-cover rounded-2xl"
                                    />
                                </div>
                            )}
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-xs uppercase tracking-[0.4em] text-[#89023e] font-bold mb-12">Key Features</h2>
                            <div className="grid gap-4">
                                {project.features.map((feature, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 10 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5, delay: i * 0.1 }}
                                        viewport={{ once: true }}
                                        className="flex items-start gap-4 p-6 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-2xl transition-all duration-300 border border-transparent hover:border-[#89023e]/10 group"
                                    >
                                        <div className="mt-1 text-[#89023e] group-hover:scale-110 transition-transform">
                                            <CheckCircle2 size={18} />
                                        </div>
                                        <p className="text-lg font-medium text-[#151515]/80">{feature}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
