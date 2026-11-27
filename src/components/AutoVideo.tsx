'use client';

import { useEffect, useRef } from 'react';

/**
 * Muted looping clip that only plays while it is on screen, and waits for a
 * tap instead when the visitor prefers reduced motion.
 */
export default function AutoVideo({ src, label, poster }: { src: string; label: string; poster?: string }) {
    const ref = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const video = ref.current;
        if (!video) return;

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            video.controls = true;
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) video.play().catch(() => {});
                else video.pause();
            },
            { threshold: 0.35 },
        );
        observer.observe(video);
        return () => observer.disconnect();
    }, []);

    return (
        <video
            ref={ref}
            src={src}
            poster={poster}
            aria-label={label}
            loop
            muted
            playsInline
            preload="metadata"
            className="h-auto w-full rounded-2xl"
        />
    );
}
