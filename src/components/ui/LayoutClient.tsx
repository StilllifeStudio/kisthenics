"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import SmoothScroll from "@/components/ui/SmoothScroll";
import Navbar from "@/components/ui/Navbar";
import Preloader from "@/components/ui/Preloader";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export default function LayoutClient({ children }: { children: React.ReactNode }) {
    const cursorRef = useRef<HTMLDivElement>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (loading) return; // Wait for loader to finish

        // Scroll progress bar
        gsap.to('.scroll-progress', {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
                trigger: document.body,
                start: 'top top',
                end: 'bottom bottom',
                scrub: true
            }
        });

        // Custom cursor
        const moveCursor = (e: MouseEvent) => {
            gsap.to(cursorRef.current, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.1,
                ease: "power2.out"
            });
        };

        const handleHoverStart = () => cursorRef.current?.classList.add('active');
        const handleHoverEnd = () => cursorRef.current?.classList.remove('active');

        window.addEventListener('mousemove', moveCursor);

        // Initial attach
        const interactiveElements = document.querySelectorAll('a, button, .video-cell');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', handleHoverStart);
            el.addEventListener('mouseleave', handleHoverEnd);
        });

        // Mutation observer for dynamic content
        const observer = new MutationObserver(() => {
            const currentElements = document.querySelectorAll('a, button, .video-cell');
            currentElements.forEach(el => {
                el.removeEventListener('mouseenter', handleHoverStart);
                el.removeEventListener('mouseleave', handleHoverEnd);
                el.addEventListener('mouseenter', handleHoverStart);
                el.addEventListener('mouseleave', handleHoverEnd);
            });
        });

        observer.observe(document.body, { childList: true, subtree: true });

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            observer.disconnect();
        };
    }, [loading]);

    return (
        <>
            <Preloader onComplete={() => setLoading(false)} />
            <div className={`transition-opacity duration-1000 ${loading ? "opacity-0 invisible" : "opacity-100 visible"}`}>
                <div className="scroll-progress" />
                <div ref={cursorRef} className="cursor-dot hidden md:block" />
                <Navbar />
                <SmoothScroll>{children}</SmoothScroll>
            </div>
        </>
    );
}
