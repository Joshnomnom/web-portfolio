'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Github, ExternalLink, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

const projectData = {
    beluga: {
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
        name: "Basic POS System",
        title: "POS - Basic Point of Sale",
        description: "A lightweight, robust POS system built for small businesses to manage inventory and sales with minimal overhead and maximum efficiency.",
        features: [
            "Real-time inventory management",
            "Simplified sales dashboard",
            "Quick item addition/removal",
            "Firebase integration for data persistence",
            "Mobile-first checkout interface"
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
        <main className="min-h-screen bg-[#FA9CC6] text-[#151515] selection:bg-[#ea638c] selection:text-white pb-24">
            {/* Header / Navigation */}
            <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 border-b border-[#151515]/5 bg-[#FA9CC6]/80 backdrop-blur-md">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <Link href="/" className="flex items-center gap-2 text-[#151515] hover:text-[#89023e] transition-colors group">
                        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                        <span className="font-medium">Back to Works</span>
                    </Link>
                    <div className="flex gap-4">
                        {project.github && (
                            <a href={project.github} target="_blank" rel="noopener noreferrer" className="p-2 hover:bg-[#151515]/5 rounded-full transition-colors">
                                <Github size={24} />
                            </a>
                        )}
                        {project.demo && (
                            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="p-2 hover:bg-[#151515]/5 rounded-full transition-colors">
                                <ExternalLink size={24} />
                            </a>
                        )}
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="pt-32 pb-20 px-6 overflow-hidden">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="mb-6">
                            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-none">
                                {project.name}
                            </h1>
                        </div>
                        <p className="text-xl md:text-2xl text-[#151515]/70 font-serif leading-relaxed mb-8 max-w-xl">
                            {project.description}
                        </p>

                        <div className="flex flex-wrap gap-2 mb-10">
                            {project.stack.map((tech) => (
                                <span key={tech} className="px-4 py-1.5 bg-[#151515] text-[#FA9CC6] text-sm font-bold rounded-full uppercase tracking-wider">
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.2, delay: 0.2 }}
                        className="relative"
                    >
                        {/* More subtle background glow */}
                        {/* <div className="absolute inset-0 bg-white/20 blur-[120px] rounded-full scale-110" /> */}

                        <div className="relative mx-auto max-w-md">
                            {project.mainImage && (
                                <div className="mask-gradient-bottom">
                                    <img
                                        src={project.mainImage}
                                        alt={project.name}
                                        className="w-full h-auto object-cover rounded-3xl"
                                    />
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-20 px-6 bg-white/30 backdrop-blur-sm border-y border-[#151515]/5">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">
                            Key Features
                            <div className="h-[1px] flex-grow bg-[#151515]/10" />
                        </h2>

                        <div className="grid md:grid-cols-2 gap-8">
                            {project.features.map((feature, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: i * 0.1 }}
                                    viewport={{ once: true }}
                                    className="flex items-start gap-3 p-6 bg-white/50 rounded-2xl hover:bg-white/80 transition-colors cursor-default border border-transparent hover:border-[#89023e]/20"
                                >
                                    <div className="mt-1 text-[#89023e]">
                                        <CheckCircle2 size={20} />
                                    </div>
                                    <p className="text-lg font-medium text-[#151515]/80">{feature}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Showcase Section */}
            {project.mainVideo && (
                <section className="py-32 px-6 relative overflow-hidden bg-white/10">
                    <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-2 gap-20 items-center">
                        <motion.div
                            className="text-left"
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                        >
                            <span className="text-[#89023e] font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Interactive Prototype</span>
                            <h2 className="text-4xl md:text-6xl font-bold mb-8">Experience the Workflow</h2>
                            <p className="text-xl text-[#151515]/70 font-serif leading-relaxed">
                                Watch the core interaction loop in action, from user authentication to real-time content engagement. This video showcases the seamless transitions and intuitive UI design of the Beluga application.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1 }}
                            viewport={{ once: true }}
                            className="relative max-w-sm mx-auto lg:mr-0"
                        >
                            <div className="rounded-3xl overflow-hidden shadow-xl">
                                <video
                                    src={project.mainVideo}
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    className="w-full h-auto object-cover"
                                />
                            </div>
                        </motion.div>
                    </div>
                </section>
            )}
        </main>
    );
}
