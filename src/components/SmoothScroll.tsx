'use client';

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

const sections = ['hero', 'about', 'projects', 'contact'];

export default function SmoothScroll() {
    const lenisRef = useRef<Lenis | null>(null);
    const currentIndexRef = useRef(0);
    const isAnimatingRef = useRef(false);

    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            wheelMultiplier: 1,
            touchMultiplier: 2,
        });

        lenisRef.current = lenis;

        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        const handleWheel = (e: WheelEvent) => {
            // Only trigger on significant scroll intent
            if (isAnimatingRef.current || Math.abs(e.deltaY) < 10) return;

            const direction = e.deltaY > 0 ? 1 : -1;
            const nextIndex = currentIndexRef.current + direction;

            if (nextIndex >= 0 && nextIndex < sections.length) {
                scrollToIndex(nextIndex);
            }
        };

        const scrollToIndex = (index: number) => {
            if (!lenisRef.current) return;

            isAnimatingRef.current = true;
            currentIndexRef.current = index;

            lenisRef.current.scrollTo(`#${sections[index]}`, {
                duration: 1.8,
                easing: (t) => 1 - Math.pow(1 - t, 4),
                onComplete: () => {
                    setTimeout(() => {
                        isAnimatingRef.current = false;
                    }, 100);
                }
            });
        };

        // Listen for external scroll requests (e.g., from Navigation)
        const handleCustomScroll = (e: any) => {
            const { sectionId } = e.detail;
            const index = sections.indexOf(sectionId);
            if (index !== -1 && index !== currentIndexRef.current) {
                scrollToIndex(index);
            }
        };

        window.addEventListener('wheel', handleWheel, { passive: false });
        window.addEventListener('portfolio-scroll-to' as any, handleCustomScroll);

        return () => {
            window.removeEventListener('wheel', handleWheel);
            window.removeEventListener('portfolio-scroll-to' as any, handleCustomScroll);
            lenis.destroy();
        };
    }, []);

    return null;
}
